/** 畫面：讀 sim 的狀態畫出森林、車、魔法師和特效。只讀不改規則。 */
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { config as C, elementInfo } from './config';
import { matColor, materials } from './tree';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { dimming, lit, setCloak, setZones, updateSight, zoneColor } from './light';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { puff, rockGeo, style, phys, surf } from './style';
import { OcclusionPass } from './ao';
import { litterTexture } from './realtex';
import { makeTextures, groundTexture } from './textures';
import { CarView, boxGeo } from './car';
import { HUNTER, HunterView, MageView } from './mage';
import { stash } from './raid';
import { buildTown, HeistView } from './town';
import { ground, home, noise, rng, RADIUS, type Obstacle, type World } from './world';
import { dirX, dirZ, wrap, type Ev, type Mage, type Shot, type Sim } from './sim';

type Item = { x: number; y: number; z: number; ry: number; s: [number, number, number]; c?: number; /** 屬於哪個掩體，掩體毀掉時一起倒 */ id?: number };
const FOG = 0x16302e;
const TILT = 0.8; // 俯角，弧度：越大越接近正上方
const M4 = new T.Matrix4(), Q = new T.Quaternion(), P = new T.Vector3(), S = new T.Vector3(), E = new T.Euler(), COL = new T.Color();

/** 方塊粒子：火花、煙、水花、碎石全部共用 */
class Particles {
  clear() { this.list = []; this.mesh.count = 0; }
  mesh: T.InstancedMesh; private list: { x: number; y: number; z: number; vx: number; vy: number; vz: number; g: number; size: number; life: number; max: number; c: T.Color }[] = [];
  private real = style.real;
  constructor(private max = 900, soft?: T.Texture) { this.mesh = new T.InstancedMesh(soft ? new T.PlaneGeometry(2.3, 2.3) : new T.BoxGeometry(1, 1, 1), soft ? new T.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false }) : new T.MeshBasicMaterial(), max); this.mesh.frustumCulled = false; this.mesh.setColorAt(0, COL.set(1, 1, 1)); }
  add(x: number, y: number, z: number, color: number, o: { n?: number; speed?: number; up?: number; g?: number; size?: number; life?: number; spread?: number; vx?: number; vz?: number } = {}) {
    for (let i = 0; i < (o.n ?? 1); i++) {
      if (this.list.length >= this.max) this.list.shift(); const a = Math.random() * 6.28, s = (o.speed ?? 0) * Math.random(), sp = o.spread ?? 0, life = (o.life ?? 0.6) * (0.6 + Math.random() * 0.6);
      this.list.push({ x: x + (Math.random() - 0.5) * sp, y: y + (Math.random() - 0.5) * sp, z: z + (Math.random() - 0.5) * sp, vx: Math.cos(a) * s + (o.vx ?? 0), vy: (o.up ?? 0) * (0.4 + Math.random()), vz: Math.sin(a) * s + (o.vz ?? 0), g: o.g ?? 0, size: (o.size ?? 0.15) * (0.6 + Math.random() * 0.8), life, max: life, c: new T.Color(color).multiplyScalar(0.75 + Math.random() * 0.5) });
    }
  }
  update(dt: number, face: T.Quaternion) {
    this.list = this.list.filter(p => (p.life -= dt) > 0); let i = 0; if (this.real) Q.copy(face); else Q.identity(); // 寫實版的粒子是永遠面向鏡頭的柔邊圓點
    for (const p of this.list) { p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const s = p.size * Math.min(1, p.life / p.max * 1.6); this.mesh.setMatrixAt(i, M4.compose(P.set(p.x, p.y, p.z), Q, S.set(s, s, s))); this.mesh.setColorAt(i++, p.c); }
    this.mesh.count = i; this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}

export class View {
  renderer: T.WebGLRenderer; scene = new T.Scene(); camera = new T.PerspectiveCamera(32, 1, 0.5, 320); tex = makeTextures(); car: CarView; fx = new Particles(900, style.real ? this.tex.soft : undefined); real = style.real;
  yaw = 0; zoom = 56; shake = 0; title = true; cursor = { x: 0, y: 0 }; aimPoint = new T.Vector3();
  private sky = new T.HemisphereLight(0xa8c8d8, 0x3c4438, 1.35); private hunter!: HunterView; private marks: T.Group[] = []; private birds!: T.InstancedMesh; private flock = { t: 99, x: 0, z: 0, a: 0 };
  private sun = new T.DirectionalLight(0xdfe8e0, 2.4); private lamp = new T.SpotLight(0xffe2a8, 150, 40, 0.5, 0.7, 1.2); private lights: T.PointLight[] = []; private cells: T.Sprite[] = [];
  private mages = new Map<number, MageView>(); private shots = new Map<number, T.Object3D>(); private picks = new Map<object, T.Group>();
  private net!: T.Group; private orb!: T.Group; private arrow!: T.Group; private smoke = 0; private beams: { o: T.Object3D; t: number }[] = []; private warn: T.Mesh; private ring!: T.Group; private behind = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType }); private pixels = new T.Vector2(); private cue!: T.Group; private lane!: T.Mesh; private grip!: T.Group; private cones = new Map<number, T.Mesh>(); private cargo: T.Group[] = []; private shields = new Map<number, T.Group>(); private domes = new Map<number, T.Group>(); private rays = new Map<number, T.Group>(); private camp = new T.Group(); private gateGlow!: T.Group; private focus = new T.Vector3(0, 0, 60); private shafts: T.Mesh[] = []; private flies!: T.InstancedMesh; private fly: { x: number; z: number; y: number; s: number }[] = []; private composer!: EffectComposer; private bloom!: UnrealBloomPass;
  constructor(renderer: T.WebGLRenderer, sim: Sim) {
    const r = this.renderer = renderer; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.25;
    const sc = this.scene; sc.fog = new T.FogExp2(FOG, 0.0075); sc.background = new T.Color(FOG);
    if (this.real) { const p = new T.PMREMGenerator(r); sc.environment = p.fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.42; p.dispose(); } // 給金屬和玻璃一點可以反射的環境
    sc.add(this.sky, this.sun, this.sun.target, this.lamp, this.lamp.target, this.fx.mesh);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(style.lite ? 1024 : 2048, style.lite ? 1024 : 2048); Object.assign(this.sun.shadow.camera, { left: -46, right: 46, top: 46, bottom: -46, near: 1, far: 160 }); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.05;
    for (let i = 0; i < 3; i++) { const g = this.glow(0xff7a2a, 2.4); g.visible = false; g.material.fog = false; this.cells.push(g); sc.add(g); }
    for (let i = 0; i < (style.lite ? 3 : 5); i++) { const l = new T.PointLight(0xffffff, 0, 13, 1.6); this.lights.push(l); sc.add(l); }
    this.grow(sim);
    this.car = new CarView(this.tex, sim.world); sc.add(this.car.root); this.buildRam();
    this.warn = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0, -0.5), new T.MeshBasicMaterial({ color: elementInfo.bolt.color, transparent: true, opacity: 0.4, depthTest: false, blending: T.AdditiveBlending })); this.warn.visible = false; sc.add(this.warn);
    this.tools(); this.fireflies(); this.stalker();
    // 後製：亮的地方暈開（光暈），四周壓暗，再轉成螢幕顏色
    const rt = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: style.lite ? 2 : 4 }); if (this.real && !style.lite) rt.depthTexture = new T.DepthTexture(1, 1); this.composer = new EffectComposer(r, rt); this.composer.addPass(new RenderPass(sc, this.camera)); if (this.real && !style.lite) this.composer.addPass(this.ao = new OcclusionPass(this.camera)); this.bloom = new UnrealBloomPass(new T.Vector2(1, 1), 0.62, 0.75, 0.75); this.composer.addPass(this.bloom);
    this.composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `const float REAL=${this.real ? '1.' : '0.'};` + 'varying vec2 u;uniform sampler2D tDiffuse;void main(){vec4 c=texture2D(tDiffuse,u);vec2 d=(u-.5)*vec2(1.15,1.);c.rgb*=mix(1.,.16,smoothstep(.36,.78,length(d)));float l=dot(c.rgb,vec3(.2126,.7152,.0722));c.rgb=mix(c.rgb,vec3(l),.16*REAL);c.rgb*=mix(1.,.72+.5*smoothstep(0.,.5,l),REAL);c.rgb*=1.+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.07*REAL;gl_FragColor=c;}' })); this.composer.addPass(new OutputPass());
    this.pickTitleYaw(sim.world.obstacles, sim.car.x, sim.car.z); this.resize(); this.warm(sim);
  }
  /** 開始畫面從哪個角度看車：挑一個鏡頭前面沒有樹的方向，盡量靠近斜前方 */
  private titleYaw = 0.75;
  private pickTitleYaw(obs: Obstacle[], x: number, z: number) {
    let best = 1e9; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2 - Math.PI; let cost = Math.abs(Math.abs(a) - 0.75) * 4; for (const o of obs) for (const d of [8, 13, 18, 24]) for (const w of [-0.2, 0, 0.2]) { const gap = Math.hypot(x + dirX(a + w) * d - o.x, z + dirZ(a + w) * d - o.z), need = o.kind === 'moss' ? 9 : o.kind === 'pine' ? 4.5 : o.r + 1.5; cost += Math.max(0, need - gap); } if (cost < best) { best = cost; this.titleYaw = a; } }
  }
  /** 這張地圖的所有景物：地面、樹石、石門、領地 */
  private land = new T.Group(); private seed = ''; private heist: HeistView | null = null;
  /** 照地圖長出景物。先長新的再拆舊的，材質編譯過的程式才留得住，換圖比較快 */
  private grow(sim: Sim) {
    const old = this.land; this.land = new T.Group(); this.seed = sim.world.key; this.cover.clear(); this.rocks.clear(); this.down.clear(); this.falling = []; this.shafts = []; this.camp = new T.Group();
    for (const o of sim.cover) if (o.kind !== 'pine' && o.kind !== 'moss') this.rocks.add(o.id);
    setZones(sim.world); this.terrain(sim.world); this.nature(sim.cover, sim); this.gateway(sim.world.gate); this.homestead(); const glow = (c: number, s: number) => this.glow(c, s), lamps = buildTown(sim.world, this.tex, (g, m, l, sh) => this.instanced(g, m, l, sh), glow, this.land); this.heist = sim.heist ? new HeistView(sim.world, this.tex, glow) : null; if (this.heist) { this.heist.lamps = lamps; this.land.add(this.heist.root); } this.scene.remove(old); this.scene.add(this.land);
    old.traverse(o => { if (!(o instanceof T.Mesh)) return; o.geometry.dispose(); for (const m of [o.material].flat() as T.Material[]) { if (m.userData.own) (m as T.MeshStandardMaterial).map?.dispose(); m.dispose(); } if (o instanceof T.InstancedMesh) o.dispose(); });
  }
  /** 換一局新的：清掉上一局的角色和物件。地圖不一樣才重新長景物 */
  reset(sim: Sim) {
    const moved = sim.world.key !== this.seed; if (moved) { this.grow(sim); this.pickTitleYaw(sim.world.obstacles, sim.car.x, sim.car.z); } else setZones(sim.world);
    this.car.world = sim.world; for (const v of this.mages.values()) this.scene.remove(v.root); for (const o of this.shots.values()) this.drop(o); for (const o of this.picks.values()) this.scene.remove(o); for (const o of this.cones.values()) o.visible = false;
    for (const o of this.shields.values()) this.scene.remove(o); this.shields.clear(); for (const l of [this.domes, this.rays]) { for (const o of l.values()) this.scene.remove(o); l.clear(); } this.mages.clear(); this.shots.clear(); this.picks.clear(); this.syncCover(sim); this.flock.t = 99; this.yaw = 0; this.focus.set(sim.car.x, ground(sim.car.x, sim.car.z), sim.car.z); if (moved) this.warm(sim);
  }
  /** 開場前先演一遍：把遊戲裡會出現的東西全部擺出來、真的畫一格，再收掉。
   *  著色器第一次用到才編譯、模型第一次進畫面才上傳，都會讓遊戲突然停住，所以集中在載入時做完。 */
  private all = false; private kept = new WeakSet<object>();
  private warm(sim: Sim) {
    const { x, z } = sim.car, was = { title: this.title, touch: this.touch }, near = (i: number) => ({ x: x + (i % 5 - 2) * 3, z: z - 6 - Math.floor(i / 5) * 3 });
    const mages = C.spells && (['fire', 'water', 'stone', 'wind', 'bolt'] as const).map((el, i) => ({ ...(sim.mages.find(m => m.el === el) ?? sim.mages[0]), id: 9000 + i, el, ...near(i), state: 'alert' as const, cast: 0.6, castYaw: 0, shield: i % 2 === 0, level: 2, t: 0 })), kinds = ['fire', 'water', 'stone', 'wind', 'reflect', 'shard', 'bullet'] as const;
    const shot = (kind: Shot['kind'], i: number, perfect = false) => ({ id: 9100 + i, kind, ...near(i + 5), y: 1, vx: 0, vz: 5, r: 0.6, life: 2, age: 0.6, damage: 1, grip: 0, perfect }) as unknown as Shot;
    // 在真的這一局上面蓋一層假的狀態，不會動到原本的資料
    const stage = Object.assign(Object.create(sim) as Sim, { world: Object.assign(Object.create(sim.world) as World, { obstacles: [], pickups: [...materials, 'repair' as const, 'cell' as const].map((kind, i) => ({ ...near(i), kind, taken: false, n: 1 })) }), mages, shots: [...kinds.map((k, i) => shot(k, i)), shot('reflect', 7, true), shot('bullet', 8, true)], car: { ...sim.car, net: true, charged: 9, cells: 3, disguise: 0.5, hp: 20 }, orb: { angle: 0, turned: 1 }, gust: { id: 9103, held: 0.3 }, decoy: { x, z, yaw: 0, t: 5 }, fogs: [{ x, z, t: 5 }], carry: Object.fromEntries(materials.map(m => [m, 1])), modules: new Set([...sim.modules, 'core']), gateOpen: true, hunter: Object.assign(Object.create(sim.hunter), { state: 'hunt', x: x + 6, z: z - 12, marks: [{ x, z, t: 0.5 }], charge: 1, dread: 0.5 }) }) as Sim;
    this.title = false; mages.forEach((m, i) => { const q = m as Mage; if (i % 2) q.point = true; else q.raid = { sack: [] } as unknown as Mage['raid']; }); this.draw(stage, 1 / 60, false); /* 一半有大巫師的防護罩和光束，一半是隊長的護盾，兩種都要先演過 */ this.play([{ t: 'break', x, z, el: 'fire' }, { t: 'bolt', x, z, x2: x + 5, z2: z }, { t: 'blast', x, z, r: 3 }] as unknown as Ev[], stage);
    for (const m of mages) Object.assign(m, { state: 'stun', t: 1 }); this.draw(stage, 1 / 60, false); /* 暈住的星星 */ for (const m of mages) (m as { state: string }).state = 'patrol'; stage.car.crouch = true; // 視線扇形只有巡邏中才有
    const target = this.composer.readBuffer, r = this.renderer; this.draw(stage, 1 / 60, false); r.setRenderTarget(target); r.compile(this.scene, this.camera); r.setRenderTarget(null); // 先一次送出去編譯，瀏覽器可以同時編好幾個
    this.all = true; this.draw(stage, 1 / 60); this.all = false;
    for (const p of r.info.programs ?? []) if (!this.kept.has(p)) { this.kept.add(p); p.usedTimes++; } // 東西收掉時，編譯好的程式留著
    for (const s of this.shards) { this.scene.remove(s.o); (s.o.material as T.Material).dispose(); } this.shards = []; for (const b of this.beams) this.drop(b.o); this.beams = []; this.fx.clear(); this.shake = 0; Object.assign(this, was); this.reset(sim); this.draw(sim, 1 / 60, false);
  }
  /** 全部顯示出來，連鏡頭外的也畫。燈不能動，燈的數量一變，著色器就要全部重編 */
  // 註：半透明又要兩面都看得到的材質都加了 forceSinglePass。沒加的話 three 每格都會重新檢查一次著色器，光束有一百多道，記憶體垃圾會多好幾倍
  private reveal() { const l: [T.Object3D, boolean, boolean][] = []; this.scene.traverse(o => { if ((o as T.Light).isLight) return; l.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; }); return () => { for (const [o, v, f] of l) { o.visible = v; o.frustumCulled = f; } }; }
  /** 整套畫面丟掉，把顯示卡的記憶體還回去。手機換畫風時用 */
  dispose() {
    this.scene.traverse(o => { const m = o as T.Mesh; if (m.geometry) m.geometry.dispose(); if (m.material) for (const q of [m.material].flat()) { if (q.userData.own) (q as T.MeshStandardMaterial).map?.dispose(); q.dispose(); } if (o instanceof T.InstancedMesh) o.dispose(); }); for (const l of this.pool.values()) for (const o of l) this.scrap(o); this.pool.clear();
    for (const t of Object.values(this.tex).flat() as (T.Texture | { a: T.Texture; b: T.Texture; leg: T.Texture })[]) for (const q of t instanceof T.Texture ? [t] : [t.a, t.b, t.leg]) { phys.get(q)?.bump?.dispose(); q.dispose(); }
    this.scene.environment?.dispose(); this.litter?.dispose(); this.sun.shadow.dispose(); this.behind.dispose(); this.ao?.dispose(); this.bloom.dispose(); this.composer.dispose();
  }
  /** 畫質：ao 是角落陰影，every 是陰影隔幾格更新一次 */
  quality(q: { ao: boolean; every: number }) { if (this.ao) this.ao.enabled = q.ao; this.every = q.every; }
  private every = 1; private ao?: OcclusionPass; touch = false; private tock = 0; private wide = 1; private high = 1;
  /** 手機直拿：lift 是畫面中心往上移幾點，讓車待在上半部；far 是鏡頭拉遠幾倍，抵銷畫面變高造成的放大。橫拿和電腦是 0 和 1 */
  lift = 0; far = 1;
  resize(scale = Math.min(devicePixelRatio, 1.5)) { const c = this.renderer.domElement, w = this.wide = c.clientWidth || innerWidth, h = this.high = c.clientHeight || innerHeight; this.renderer.setPixelRatio(scale); this.renderer.setSize(w, h, false); this.composer.setPixelRatio(scale); this.composer.setSize(w, h); this.bloom.setSize(w * scale / 2, h * scale / 2); this.camera.aspect = w / h; if (this.lift) this.camera.setViewOffset(w, h, 0, this.lift, w, h); else this.camera.clearViewOffset(); this.camera.updateProjectionMatrix(); (this.scene.fog as T.FogExp2).density = 0.0075 / this.far; }

  // ---------- 場景 ----------
  private terrain(world: World) {
    const { tex, span } = groundTexture(world);
    // 地面切成 8×8 塊，鏡頭外的整塊不畫。高度先算成一張表，坡度直接用左右前後的高度差
    const K = 8, N = 50, all = K * N, step = span / all, W = all + 3, high = new Float32Array(W * W); for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) high[j * W + i] = ground((i - 1) * step - span / 2, (j - 1) * step - span / 2);
    const mat = lit(surf(tex, { vertexColors: true, roughness: 0.95 }), { ground: true }); mat.userData.own = true;
    for (let v = 0; v < K; v++) for (let u = 0; u < K; u++) {
      const g = new T.PlaneGeometry(1, 1, N, N), { position: p, normal: n, uv } = g.attributes, tone = new Float32Array(p.count * 3);
      for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
        const q = j * (N + 1) + i, gi = u * N + i, gj = v * N + j, k = (gj + 1) * W + gi + 1, y = high[k], nx = high[k - 1] - high[k + 1], nz = high[k - W] - high[k + W], l = Math.hypot(nx, step * 2, nz);
        p.setXYZ(q, gi * step - span / 2, y, gj * step - span / 2); n.setXYZ(q, nx / l, step * 2 / l, nz / l); uv.setXY(q, gi / all, 1 - gj / all);
        const t = T.MathUtils.clamp(0.98 + y * 0.13, 0.5, 1.5); tone.set([t, t, t * 0.94], q * 3); // 坡頂亮、谷底暗，俯瞰時才看得出高低
      }
      g.setAttribute('color', new T.BufferAttribute(tone, 3)); const m = new T.Mesh(g, mat); m.receiveShadow = true; this.land.add(m);
    }
    // 天空：上方亮、林間暗的漸層
    const sky = new T.Mesh(new T.SphereGeometry(200, 16, 12), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);}', fragmentShader: `varying vec3 v;void main(){float h=clamp(floor((v.y+.02)*22.)/22.,0.,1.);vec3 a=vec3(${new T.Color(FOG).toArray().map(n => n.toFixed(4))}),b=vec3(.10,.26,.24);gl_FragColor=vec4(mix(a,b,smoothstep(0.,.5,h)),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` })); sky.name = 'sky'; sky.frustumCulled = false; this.land.add(sky);
  }
  /** 同一種東西一次畫一大批。照位置分成 48 公尺一格，鏡頭外的格子整批不畫 */
  private instanced(geo: T.BufferGeometry, mat: T.Material, list: Item[], shadow = true) {
    const cells = new Map<number, Item[]>(); for (const o of list) { const k = Math.floor(o.x / 48) * 100 + Math.floor(o.z / 48), l = cells.get(k); if (l) l.push(o); else cells.set(k, [o]); }
    for (const l of cells.values()) {
      const m = new T.InstancedMesh(geo, mat, l.length); l.forEach((o, i) => { m.setMatrixAt(i, M4.compose(P.set(o.x, o.y, o.z), Q.setFromEuler(E.set(0, o.ry, 0)), S.set(...o.s))); if (o.c !== undefined) m.setColorAt(i, COL.setHex(o.c)); if (o.id !== undefined && o.id >= 0) { const l = this.cover.get(o.id) ?? []; l.push({ m, i, o: new T.Matrix4().copy(M4) }); this.cover.set(o.id, l); } });
      m.castShadow = shadow; m.receiveShadow = true; m.computeBoundingSphere(); this.land.add(m);
    }
  }
  /** 每個掩體由哪些模型組成，o 是原本的位置 */
  private cover = new Map<number, { m: T.InstancedMesh; i: number; o: T.Matrix4 }[]>(); private falling: { id: number; x: number; z: number; t: number; tree: boolean; a: number }[] = []; private down = new Set<number>(); private rocks = new Set<number>();
  /** 把一個掩體擺成某個樣子：tilt 往 a 方向倒幾弧度，sink 往下沉多少，size 縮到多小 */
  private pose(id: number, x: number, z: number, a: number, tilt: number, sink: number, size = 1) {
    const y = ground(x, z), turn = new T.Matrix4().makeTranslation(x, y - sink, z).multiply(new T.Matrix4().makeRotationAxis(new T.Vector3(Math.cos(a), 0, -Math.sin(a)), tilt)).multiply(new T.Matrix4().makeScale(size, size, size)).multiply(new T.Matrix4().makeTranslation(-x, -y, -z));
    for (const p of this.cover.get(id) ?? []) { p.m.setMatrixAt(p.i, M4.multiplyMatrices(turn, p.o)); p.m.instanceMatrix.needsUpdate = true; }
  }
  /** 倒下的動畫 */
  private fall(dt: number) {
    for (const f of this.falling) { f.t += dt; const k = Math.min(1, f.t / 1.1), sink = Math.max(0, f.t - 1.6) * 2.2; if (f.tree) this.pose(f.id, f.x, f.z, f.a, k * k * 1.5, sink, f.t > 3 ? 0 : 1); else this.pose(f.id, f.x, f.z, f.a, 0, 0, Math.max(0, 1 - f.t * 5)); }
    this.falling = this.falling.filter(f => f.t < 3.1);
  }
  /** 殘影假車：複製車子這一刻的樣子，換成半透明的青色 */
  private ghost: T.Object3D | null = null; private clouds = new Map<object, T.Sprite[]>();
  private shell = new T.MeshBasicMaterial({ color: 0x2f9fc4, transparent: true, opacity: 0.45, fog: false });
  private illusions(sim: Sim, time: number) {
    if (sim.decoy && !this.ghost) { this.ghost = this.car.root.clone(true); this.ghost.traverse(o => { if (o instanceof T.Mesh) { o.material = this.shell; o.castShadow = o.receiveShadow = false; } else if (o instanceof T.Sprite || o instanceof T.Light) o.visible = false; }); this.scene.add(this.ghost); }
    if (!sim.decoy && this.ghost) { this.scene.remove(this.ghost); this.ghost = null; } this.shell.opacity = 0.42 + Math.sin(time * 23) * 0.07 + (Math.sin(time * 5.3) > 0.94 ? 0.3 : 0);
    // 蒸氣鍋爐的白霧：中間薄、外圍厚，才看得到自己的車
    for (const f of sim.fogs) if (!this.clouds.has(f)) { const l: T.Sprite[] = []; for (let i = 0; i < 26; i++) { const a = i * 2.4, d = C.steam.radius * (0.35 + 0.65 * Math.sqrt(i / 26)), x = f.x + Math.cos(a) * d, z = f.z + Math.sin(a) * d, s = new T.Sprite(new T.SpriteMaterial({ map: this.tex.soft, color: 0xdcebe8, transparent: true, opacity: 0, depthWrite: false, rotation: i })); s.position.set(x, ground(x, z) + 1.8 + (i % 3) * 0.7, z); l.push(s); this.scene.add(s); } this.clouds.set(f, l); }
    for (const [f, l] of this.clouds) { const t = (f as { t: number }).t, live = sim.fogs.includes(f as never), age = C.steam.time - t; if (!live) { for (const s of l) { this.scene.remove(s); s.material.dispose(); } this.clouds.delete(f); continue; } l.forEach((s, i) => { s.material.opacity = 0.42 * Math.min(1, age * 2.2) * Math.min(1, t / 1.8); s.scale.setScalar((7.5 + (i % 4)) * Math.min(1, 0.4 + age * 1.4)); s.material.rotation = i + time * 0.12 * (i % 2 ? 1 : -1); }); }
  }
  /** 換一局或換畫風時，讓畫面上的掩體和規則一致 */
  private syncCover(sim: Sim) { this.falling = []; const alive = new Set(sim.world.obstacles.map(o => o.id)); for (const id of this.cover.keys()) { if (alive.has(id) === !this.down.has(id)) continue; this.pose(id, 0, 0, 0, 0, 0, alive.has(id) ? 1 : 0); if (alive.has(id)) this.down.delete(id); else this.down.add(id); } }
  private litter?: T.Texture;
  private nature(obs: Obstacle[], sim: Sim) {
    const X = this.tex, R = rng(sim.world.seed + 5), of = (k: Obstacle['kind']) => obs.filter(o => o.kind === k), lam = surf, real = this.real;
    const barkP = lit(lam(X.pine, { side: T.DoubleSide, forceSinglePass: true }), { trunk: true }), barkM = lit(lam(X.moss, { side: T.DoubleSide, forceSinglePass: true }), { trunk: true }), leafA = lit(lam(X.leafA, { alphaTest: 0.5, side: T.DoubleSide, forceSinglePass: true }), { leaf: true }), leafB = lit(lam(X.leafB, { alphaTest: 0.5, side: T.DoubleSide, forceSinglePass: true }), { leaf: true });
    const scaleUV = (g: T.BufferGeometry, u: number, v: number) => { const a = g.attributes.uv; for (let i = 0; i < a.count; i++) a.setXY(i, a.getX(i) * u, a.getY(i) * v); return g; };
    // 針葉樹：一根樹幹、幾段斷枝、七層垂下來的針葉。單位高度 1，再各自放大
    const knot = (g: T.BufferGeometry, k: number) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), m = 1 + k * (Math.sin(a * 5 + y * 0.7) * 0.5 + Math.sin(a * 9 - y * 1.1) * 0.35) + Math.max(0, 1.6 - y) * 0.2 * Math.max(0, Math.sin(a * 4)); p.setX(i, x * m); p.setZ(i, z * m); } g.computeVertexNormals(); return g; };
    const trunk = real ? [knot(scaleUV(new T.CylinderGeometry(0.3, 1.1, 18, 20, 24, true), 2, 5).translate(0, 9, 0), 0.07)] : [scaleUV(new T.CylinderGeometry(0.35, 1, 18, 8, 1), 2, 5).translate(0, 9, 0), scaleUV(new T.CylinderGeometry(1, 1.7, 0.9, 8, 1), 2, 0.4).translate(0, 0.3, 0)];
    for (let i = 0; i < 7; i++) trunk.push(boxGeo(0.12, 0.12, 1.6).rotateX(-0.35).translate(0, 0, 1.2).rotateY(i * 2.4).translate(0, 2.4 + i * 0.75, 0));
    const tiers: T.BufferGeometry[] = [];
    if (real) for (let i = 0; i < 13; i++) { // 寫實版：一圈一圈下垂的枝條
      const t = i / 12, len = 4.4 * (1 - t) ** 0.85 + 0.7, y = 5.6 + i * 1.02, n = Math.round(9 - t * 3); for (let k = 0; k < n; k++) { const l = len * (0.8 + R() * 0.35); tiers.push(puff(new T.PlaneGeometry(l * 0.85, l, 1, 2).translate(0, -l / 2, 0).rotateX(Math.PI / 2 - 0.42 - R() * 0.3 - (1 - t) * 0.12).rotateZ((R() - 0.5) * 0.3).rotateY(k / n * 6.283 + i * 1.7 + R() * 0.4).translate(0, y + R() * 0.5, 0), 0, y - 2.2, 0)); }
    } else for (let i = 0; i < 8; i++) { const t = i / 7, r = 4.6 * (1 - t) + 0.7; tiers.push(scaleUV(new T.CylinderGeometry(r * 0.12, r, 3.4 - t, 9, 1, true), Math.max(2, Math.round(5 - t * 3)), 1).rotateY(i * 1.3).rotateX((R() - 0.5) * 0.12).translate(0, 6.6 + i * 1.75, 0)); }
    const nonIdx = (l: T.BufferGeometry[]) => mergeGeometries(l.map(g => g.index ? g.toNonIndexed() : g))!, trunkG = nonIdx(trunk), leafG = nonIdx(tiers);
    const place = (o: Obstacle, h: number) => ({ x: o.x, y: ground(o.x, o.z) - 0.5, z: o.z, ry: o.rot, s: [o.r, h, o.r] as [number, number, number], id: o.id });
    const far: Obstacle[] = []; for (let i = 0; i < 250; i++) { const a = R() * 6.28, d = RADIUS + 6 + R() * 7; const x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.hypot(x - sim.world.gate.x * 1.08, z - sim.world.gate.z * 1.08) > 15) far.push({ kind: 'pine', x, z, r: 0.8 + R() * 0.5, h: 18 + R() * 9, rot: R() * 6, id: -1 }); }
    const pines = [...of('pine'), ...far], tint = () => [0xffffff, 0xd8e8d0, 0xb4cfc0, 0xe6e0b8][Math.floor(R() * 4)];
    this.instanced(trunkG, barkP, pines.map(o => place(o, o.h / 18))); this.instanced(leafG, leafA, pines.map(o => ({ ...place(o, o.h / 18), s: [0.6 + o.r * 0.25, o.h / 18, 0.6 + o.r * 0.25], c: tint() })));
    // 苔蘚老樹：扭來扭去的樹幹和伸出去的枝條，兩種造型
    for (let v = 0; v < 2; v++) {
      const r = rng(60 + v), bits: T.BufferGeometry[] = [], leaves: T.BufferGeometry[] = [];
      const limb = (from: T.Vector3, dir: T.Vector3, len: number, rad: number, depth: number) => {
        const pts = [from.clone()], p = from.clone(), d = dir.clone(); for (let i = 0; i < 5; i++) { d.add(new T.Vector3((r() - 0.5) * 0.8, (r() - 0.35) * 0.5, (r() - 0.5) * 0.8)).normalize(); p.addScaledVector(d, len / 5); pts.push(p.clone()); }
        const g = new T.TubeGeometry(new T.CatmullRomCurve3(pts), real ? 16 : 8, 1, real ? 12 : 6), a = g.attributes.position, n = g.attributes.normal; // 越末端越細
        for (let i = 0; i < a.count; i++) { const t = Math.floor(i / (real ? 13 : 7)) / (real ? 16 : 8), w = rad * (1 - t * 0.7) * (real ? 0.88 + noise(i * 0.37, len * 9) * 0.3 : 1); a.setXYZ(i, a.getX(i) - n.getX(i) * (1 - w), a.getY(i) - n.getY(i) * (1 - w), a.getZ(i) - n.getZ(i) * (1 - w)); }
        bits.push(scaleUV(g, len / 3, rad * 2.2 + 0.3));
        if (depth > 0) for (let i = 0; i < 3; i++) { const q = pts[2 + i]; limb(q, new T.Vector3(Math.cos(i * 2.2 + v * 2 + r()), 0.35 + r() * 0.4, Math.sin(i * 2.2 + v * 2 + r())).normalize(), len * 0.62, rad * 0.45, depth - 1); }
        else for (let i = 0; i < 2; i++) { const q = pts[3 + i * 2] ?? pts[5]; if (real) for (let n = 0; n < 9; n++) { const s = 1.3 + r() * 1.1, x = q.x + (r() - 0.5) * 2.2, y = q.y + (r() - 0.4) * 1.3, z = q.z + (r() - 0.5) * 2.2; leaves.push(puff(new T.PlaneGeometry(s, s).rotateX(-0.5 - r() * 1.6).rotateY(r() * 6.28).translate(x, y, z), q.x, q.y - 0.9, q.z)); } else leaves.push(new T.ConeGeometry(1.5 + r() * 0.8, 1.7, 7, 1, true).rotateY(r() * 6).translate(q.x, q.y - 0.2, q.z)); }
      };
      limb(new T.Vector3(0, -0.4, 0), new T.Vector3((v - 0.5) * 0.3, 1, 0.1).normalize(), 7.5, 1.05, 2);
      for (let i = 0; i < 6; i++) { const a = i * 1.05 + r() * 0.4; bits.push(scaleUV(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(0, 1.1, 0), new T.Vector3(Math.cos(a) * 1.2, 0.45, Math.sin(a) * 1.2), new T.Vector3(Math.cos(a + 0.3) * 2.6, 0.05, Math.sin(a + 0.3) * 2.6), new T.Vector3(Math.cos(a) * 3.6, -0.5, Math.sin(a) * 3.6)]), real ? 12 : 6, 0.3, real ? 9 : 5), 1.4, 0.7)); }
      const list = of('moss').filter((_, i) => i % 2 === v).map(o => place(o, 1)); list.forEach(o => { const k = o.s[0] / 1.25; o.s = [k, k, k]; o.y += 0.2; }); // 樹幹粗細跟著掩體半徑走
      this.instanced(nonIdx(bits), barkM, list); this.instanced(nonIdx(leaves), leafB, list.map(o => ({ ...o, c: tint() })));
    }
    // 石頭：有稜有角的方塊堆，頂面長青苔
    const stoneM = lit(surf(X.stone, { vertexColors: true }), { keep: 4.5 }), brickM = lit(surf(X.brick, { vertexColors: true }), { keep: 3.8 });
    const mossy = (g: T.BufferGeometry) => { const n = g.attributes.normal, p = g.attributes.position, c = new Float32Array(n.count * 3); for (let i = 0; i < n.count; i++) { const ny = n.getY(i), t = real ? T.MathUtils.smoothstep(ny + (noise(p.getX(i) * 5 + 30, p.getZ(i) * 5 + 30) - 0.5) * 0.7, 0.35, 0.85) : Number(ny > 0.55), k = [0.9 - 0.28 * t, 0.93 + 0.02 * t, 0.88 - 0.48 * t], d = 0.55 + Math.min(0.45, Math.max(0, p.getY(i) + 0.2) * 0.5); c.set(k.map(v => v * d), i * 3); } g.setAttribute('color', new T.BufferAttribute(c, 3)); return g; };
    const boulder = (sd: number, big = 1) => { const r = rng(sd), l: T.BufferGeometry[] = []; for (let i = 0; i < 6; i++) { const s = i ? 0.45 + r() * 0.5 : 1.15, a = i * 1.26 + r(), d = i ? 0.62 : 0, h = i ? s * (0.9 + r() * 0.5) : 1.75; l.push(boxGeo(s * 1.25, h, s * 1.15, DEN * big).rotateX((r() - 0.5) * 0.35).rotateZ((r() - 0.5) * 0.35).rotateY(r() * 3).translate(Math.cos(a) * d, h * 0.38, Math.sin(a) * d)); } return mossy(nonIdx(l)); };
    const DEN = 0.3; for (let v = 0; v < 3; v++) {
      const g = real ? mossy(rockGeo(80 + v, 0.35, 0.1, 0.34, 10).scale(1.05, 1.02, 1.05).translate(0, 0.42, 0)) : boulder(80 + v, 1.8), at = (o: Obstacle, sy: number) => ({ x: o.x, y: ground(o.x, o.z) - 0.4, z: o.z, ry: o.rot, s: [o.r, sy, o.r] as [number, number, number], id: o.id });
      this.instanced(g, stoneM, obs.filter((o, i) => (o.kind === 'rock' || o.kind === 'low') && i % 3 === v).map(o => at(o, (o.h + 0.3) / 1.45)));
      const pebbles = []; for (let i = 0; i < 290; i++) { const x = (R() * 2 - 1) * RADIUS, z = (R() * 2 - 1) * RADIUS, s = 0.12 + R() * 0.3; pebbles.push({ x, y: ground(x, z), z, ry: R() * 6, s: [s, s, s] as [number, number, number] }); } this.instanced(real ? mossy(rockGeo(70 + v, 0.35, 0, 0.34, 3)) : g, stoneM, pebbles, false);
    }
    for (let v = 0; v < 2; v++) { const r = rng(90 + v), l: T.BufferGeometry[] = []; for (let i = 0; i < 6; i++) { const w = 1.9 - i * 0.12; l.push(boxGeo(w + r() * 0.3, 0.24, w + r() * 0.3, 0.7).rotateY(r() * 0.7).scale(1, 0.95, 1).translate((r() - 0.5) * 0.35, 0.08 + i * 0.19, (r() - 0.5) * 0.35)); } this.instanced(real ? mossy(rockGeo(95 + v, 0.8, 0.26, 0.42, 10).scale(0.98, 0.56, 0.98).translate(0, 0.55, 0)) : mossy(nonIdx(l)), stoneM, of('cliff').filter((_, i) => i % 2 === v).map(o => ({ x: o.x, y: ground(o.x, o.z) - 2, z: o.z, ry: o.rot, s: [o.r, o.h + 1.4, o.r] }))); }
    const blocks: T.BufferGeometry[] = []; if (real) for (let row = 0; row < 6; row++) for (let k = -1; k <= 1; k++) blocks.push(boxGeo(0.62 + R() * 0.08, 0.165, 0.74 + R() * 0.16, 0.45).rotateY((R() - 0.5) * 0.1).translate(k * 0.46 + (row % 2 - 0.5) * 0.2, 0.083 + row * 0.166, (R() - 0.5) * 0.08));
    this.instanced(real ? mossy(nonIdx(blocks)) : mossy(boxGeo(1.36, 1, 0.8, 0.55).translate(0, 0.5, 0)), brickM, of('wall').map(o => ({ x: o.x, y: ground(o.x, o.z) - 1.2, z: o.z, ry: o.rot, s: [1, o.h + 0.9, 1], id: o.id })));
    this.instanced(scaleUV(new T.CylinderGeometry(0.62, 0.62, 1.3, real ? 24 : 9), 2, 0.5).rotateZ(Math.PI / 2), barkM, of('log').map(o => ({ x: o.x, y: ground(o.x, o.z) + 0.4, z: o.z, ry: o.rot, s: [1.15, 1, 1], id: o.id })));
    // 草、蕨、發光蘑菇
    const cross = (w: number, h: number, n: number, lean = 0) => { const l = []; for (let i = 0; i < n; i++) l.push(new T.PlaneGeometry(w, h).translate(0, h / 2, 0).rotateX(lean).rotateY(i / n * (lean ? 6.283 : Math.PI))); const g = nonIdx(l), a = g.attributes.normal; for (let i = 0; i < a.count; i++) a.setXYZ(i, 0, 1, 0); return g; };
    const cut = { alphaTest: 0.5, side: T.DoubleSide, forceSinglePass: true }, grass: Item[] = [], fern: Item[] = [];
    for (let i = 0; i < (real ? style.lite ? 16000 : 33000 : style.lite ? 14000 : 20000); i++) { const x = (R() * 2 - 1) * RADIUS, z = (R() * 2 - 1) * RADIUS; if (Math.hypot(x, z) > RADIUS) continue; const p = sim.world.roadDist(x, z), n = noise(x * 0.16, z * 0.16); if (p < 1.8 + n * 2 || n < 0.35) continue; if (sim.world.clearings.some(c => Math.hypot(x - c.x, z - c.z) < c.r * 0.6) && R() < 0.75) continue; const s = 0.6 + R() * 0.7; (R() < 0.13 ? fern : grass).push({ x, y: ground(x, z) - 0.05, z, ry: R() * 6, s: [s, s * (0.7 + R() * 0.5), s] as [number, number, number], c: tint() }); }
    for (const f of sim.world.ferns) for (let i = 0; i < 34; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * f.r, x = f.x + Math.cos(a) * d, z = f.z + Math.sin(a) * d, s = 1.5 + R() * 0.7; fern.push({ x, y: ground(x, z) - 0.05, z, ry: R() * 6, s: [s, s * 1.1, s] as [number, number, number], c: real ? new T.Color().setHSL(0.24 + R() * 0.06, 0.32, 0.36 + R() * 0.16).getHex() : 0x9cc088 }); }
    this.instanced(cross(0.9, 0.75, 2), lit(lam(X.grass, cut), { ground: true, flat: true }), grass, false); const frond = () => { const l = []; for (let i = 0; i < 9; i++) { const g = new T.PlaneGeometry(0.46, 1.15, 2, 5).translate(0, 0.575, 0), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const t = p.getY(k) / 1.15, a = 0.35 + t * 1.25, len = t * 1.05; p.setXYZ(k, p.getX(k), Math.cos(a * 0.75) * len - Math.abs(p.getX(k)) * 0.35, Math.sin(a * 0.75) * len); } g.computeVertexNormals(); const n = g.attributes.normal; for (let k = 0; k < n.count; k++) { const nx = n.getX(k) * 0.6, nz = n.getZ(k) * 0.6; n.setXYZ(k, nx, 1, nz); } g.normalizeNormals(); l.push(g.scale(1, 0.85 + (i % 3) * 0.15, 1).rotateY(i / 9 * 6.283 + (i % 2) * 0.2)); } return nonIdx(l); }; // 寫實版的蕨類：葉子往外彎下來
    this.instanced(real ? frond() : cross(0.7, 1.1, 6, 0.75), lit(lam(X.fern, cut), { ground: true, flat: true }), fern, false);
    if (real) { // 落葉和斷枝：樹下多、路上少
      const litter: Item[] = [], twig: Item[] = []; for (let i = 0; i < (style.lite ? 5000 : 11500); i++) { const x = (R() * 2 - 1) * RADIUS, z = (R() * 2 - 1) * RADIUS; if (Math.hypot(x, z) > RADIUS || (sim.world.roadDist(x, z) < 2.2 && R() < 0.7)) continue; const s = 1.3 + R() * 1.2; if (R() < 0.8) litter.push({ x, y: ground(x, z) + 0.06, z, ry: R() * 6, s: [s, 1, s], c: tint() }); else twig.push({ x, y: ground(x, z) + 0.05, z, ry: R() * 6, s: [0.5 + R(), 0.6 + R() * 0.8, 0.6 + R() * 0.8] }); }
      this.instanced(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2 + 0.12), lit(lam(this.litter ??= litterTexture(), cut), { ground: true, flat: true }), litter, false); this.instanced(new T.CylinderGeometry(0.03, 0.05, 1.3, 5).rotateZ(Math.PI / 2), lit(lam(X.pine), { ground: true }), twig, false);
    }
    // 掩體腳邊長一圈亮色的草：一眼看出哪裡是實心的、範圍多大
    const skirt: Item[] = []; for (const o of obs) if (o.kind === 'rock' || o.kind === 'pine' || o.kind === 'moss') { const n = Math.round(6 + o.r * 5); for (let i = 0; i < n; i++) { const a = i / n * 6.28 + R() * 0.3, d = o.r * (o.kind === 'rock' ? 1.1 : 1.25) + 0.25, x = o.x + Math.cos(a) * d, z = o.z + Math.sin(a) * d, s = 0.75 + R() * 0.5; skirt.push({ x, y: ground(x, z) - 0.05, z, ry: R() * 6, s: [s, s, s], c: 0xe8ffc0, id: o.id }); } }
    this.instanced(cross(0.9, 0.75, 2), lit(lam(X.grass, { ...cut, emissiveMap: X.grass, emissive: 0x6a7a50 }), { ground: true, flat: true }), skirt, false);
    // 發光植物：顏色跟著色區走，底下一圈光暈
    const bulb: Item[] = [], stem: Item[] = [], pool: Item[] = [], tone = new T.Color(), glowHex = (x: number, z: number) => zoneColor(x, z, 'accent', tone).getHex(), plant = (x: number, z: number, big: number) => {
      const n = 3 + Math.floor(R() * 4), y0 = ground(x, z), c = glowHex(x, z); for (let i = 0; i < n; i++) { const a = R() * 6.28, d = R() * 1.1 * big, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, s = (0.13 + R() * 0.2) * big, h = s * (1.5 + R() * 2.5), y = ground(px, pz); bulb.push({ x: px, y: y + h, z: pz, ry: a, s: [s * 1.7, s * 0.9, s * 1.7], c }, { x: px, y: y + h + s * 0.6, z: pz, ry: a, s: [s, s * 0.7, s], c }); stem.push({ x: px, y: y + h / 2, z: pz, ry: a, s: [s * 0.4, h, s * 0.4] }); }
      pool.push({ x, y: y0 + 0.9, z, ry: 0, s: [5.5 * big, 1, 5.5 * big], c });
    };
    for (const o of obs) { if ((o.kind === 'moss' && R() < 0.8) || (o.kind === 'log' && R() < 0.12) || (o.kind === 'rock' && R() < 0.45) || (o.kind === 'pine' && R() < 0.16)) { const a = R() * 6.28, d = o.r + 0.9; plant(o.x + Math.cos(a) * d, o.z + Math.sin(a) * d, 0.8 + R() * 0.5); } }
    for (const f of sim.world.ferns) plant(f.x, f.z, 1);
    this.instanced(real ? new T.SphereGeometry(0.55, 16, 8, 0, 6.2832, 0, 1.75) : new T.BoxGeometry(1, 1, 1), dimming(new T.MeshBasicMaterial({ color: new T.Color(2.4, 2.4, 2.4).multiplyScalar(real ? 0.7 : 1) })), real ? bulb.filter((_, i) => i % 2 === 0) : bulb, false); this.instanced(real ? new T.CylinderGeometry(0.4, 0.6, 1, 10) : new T.BoxGeometry(1, 1, 1), lit(new T.MeshLambertMaterial({ color: 0x9aa890 })), stem, false);
    this.instanced(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), dimming(new T.MeshBasicMaterial({ map: X.soft, transparent: true, opacity: 0.42, depthWrite: false, blending: T.AdditiveBlending })), pool, false);
    // 從樹冠漏下來的光束，遭遇點最多
    const beam = (x: number, z: number, w: number, o: number) => { const m = new T.Mesh(new T.PlaneGeometry(w, 30), new T.MeshBasicMaterial({ map: X.shaft, color: zoneColor(x, z, 'mist').lerp(new T.Color(0xfff2c8), 0.45), transparent: true, opacity: o, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, blending: T.AdditiveBlending, fog: false })); m.position.set(x, ground(x, z) + 12, z); m.rotation.z = 0.5; m.userData.o = o; this.shafts.push(m); this.land.add(m); };
    for (const c of sim.world.clearings) for (let i = 0; i < 4; i++) beam(c.x + (R() - 0.5) * c.r * 2, c.z + (R() - 0.5) * c.r * 2, 2.5 + R() * 4, 0.2);
    for (let i = 0; i < 100; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * RADIUS * 0.92; beam(Math.cos(a) * d, Math.sin(a) * d, 1.5 + R() * 3.5, 0.15); }
  }
  /** 大巫師、紅圈、被他嚇飛的鳥 */
  private stalker() {
    this.hunter = new HunterView(this.tex.glow); this.hunter.root.visible = false; this.scene.add(this.hunter.root);
    const flat = (g: T.BufferGeometry, color: number, opacity: number) => { const o = new T.Mesh(g.rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color, transparent: true, opacity, depthTest: false, depthWrite: false, blending: T.AdditiveBlending, fog: false })); o.renderOrder = 6; return o; };
    for (let i = 0; i < 8; i++) { const g = new T.Group(); g.add(flat(new T.RingGeometry(0.94, 1, this.real ? 64 : 16), 0xff4a22, 0.95), flat(new T.CircleGeometry(0.94, this.real ? 64 : 16), 0xff3a1c, 0.3)); g.visible = false; this.marks.push(g); this.scene.add(g); }
    const wing = new T.BufferGeometry(); wing.setAttribute('position', new T.Float32BufferAttribute([0, 0, -0.3, 0, 0, 0.35, -1, 0.45, 0.1, 0, 0, -0.3, 1, 0.45, 0.1, 0, 0, 0.35], 3)); this.birds = new T.InstancedMesh(wing, new T.MeshBasicMaterial({ color: 0x05080a, side: T.DoubleSide, forceSinglePass: true }), 26); this.birds.frustumCulled = false; this.birds.visible = false; this.scene.add(this.birds);
  }
  private drawStalker(sim: Sim, dt: number, time: number) {
    const H = sim.hunter, V = this.hunter, y = ground(H.x, H.z), gone = H.state === 'dead', up = H.state === 'leave' ? H.t * 5 : 0; V.root.visible = !this.title && (H.here || (H.state === 'leave' && H.t < 2) || (gone && H.t < 3)); V.root.scale.setScalar(gone ? Math.max(0.01, 1 - H.t / 3) : 1); if (gone && H.t < 3) this.fx.add(H.x, y + 3, H.z, Math.random() < 0.5 ? 0xffd24a : 0xff5a2a, { n: 4, speed: 7, up: 5, life: 1, size: 0.3, spread: 1.6 }); V.root.position.set(H.x, y + up, H.z); V.root.rotation.y = H.yaw; if (V.root.visible) { V.pose(H.state, Math.min(1, H.charge), H.state === 'hunt' || H.state === 'search', time, dt); if (Math.random() < 0.7) this.fx.add(H.x, y + 0.4 + up, H.z, 0x9fb0c0, { speed: 1.5, up: 0.8, life: 1.3, size: 0.4, spread: 2.4 }); }
    this.cone(sim, { id: -1, x: H.x, z: H.z, yaw: H.yaw, sense: H.state === 'hunt' ? 1 : H.sense, warm: false }, !this.title && (H.state === 'search' || H.state === 'hunt'), H.sight(), C.hunter.halfAngle, H.state === 'hunt' ? 0.4 : 1.2);
    this.marks.forEach((g, i) => { const m = H.marks[i]; g.visible = !!m; if (!m) return; const k = 1 - Math.min(1, m.t / C.hunter.fuse); g.position.set(m.x, ground(m.x, m.z) + 0.5, m.z); g.scale.setScalar(C.hunter.blast); g.children[1].scale.set(k, 1, k); });
    this.fall(dt); this.illusions(sim, time); this.flyShards(dt); this.guide(sim, dt, time); this.gunArc(sim); this.sky.intensity = 1.35 * (1 - 0.4 * (this.title ? 0 : H.dread)); this.sun.intensity = 2.4 * (1 - 0.45 * (this.title ? 0 : H.dread));
    const F = this.flock; this.birds.visible = (F.t += dt) < 6; if (this.birds.visible) { for (let i = 0; i < 26; i++) { const go = Math.max(0, F.t - i * 0.04) * (9 + i % 5), q = F.a + Math.sin(i * 7) * 0.5, x = F.x + Math.sin(i * 12.9) * 9 + dirX(q) * go, z = F.z + Math.cos(i * 4.7) * 9 + dirZ(q) * go, flap = Math.sin(time * 22 + i * 2), s = 0.5 + (i % 4) * 0.1; this.birds.setMatrixAt(i, M4.compose(P.set(x, ground(x, z) + 6 + go * 0.32, z), Q.setFromEuler(E.set(0, q, 0)), S.set(s, s * flap * 1.8, s))); } this.birds.instanceMatrix.needsUpdate = true; }
  }
  /** 螢火蟲：一直跟在車子附近飄 */
  private fireflies() { const n = 130; this.flies = new T.InstancedMesh(this.real ? new T.IcosahedronGeometry(0.5, 1) : new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: new T.Color(3, 3, 3) }), n); this.flies.frustumCulled = false; for (let i = 0; i < n; i++) { this.fly.push({ x: 999, z: 999, y: 0, s: Math.random() * 100 }); this.flies.setColorAt(i, COL.setHex(0xffc84a)); } this.scene.add(this.flies); }
  /** 石門和霧裡的魔法師村莊剪影：下一版要去的地方 */
  private gateway(gate: World['gate']) {
    const face = Math.atan2(-gate.x, -gate.z); // 石門面向森林中央
    const g = new T.Group(), brick = lit(surf(this.tex.brick)), box = (w: number, h: number, d: number, x: number, y: number, z: number, m: T.Material = brick) => { const o = new T.Mesh(boxGeo(w, h, d, 0.55), m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
    box(1.8, 7, 1.8, -4.6, 3, 0); box(1.8, 7, 1.8, 4.6, 3, 0); box(12, 1.2, 1.6, 0, 6.9, 0); box(9, 0.9, 1.3, 0, 7.9, 0, lit(surf(this.tex.wood)));
    const red = new T.MeshBasicMaterial({ color: 0xff4a22 }), gold = new T.MeshBasicMaterial({ color: 0xffc34d }), lantern = (to: T.Object3D, x: number, y: number, z: number, s: number) => { for (const [w, h] of [[0.7, 0.75], [0.95, 0.45]]) { const o = new T.Mesh(this.real ? new T.SphereGeometry(0.5, 18, 12).scale(1.05 * s, 0.85 * s, 1.05 * s) : new T.BoxGeometry(w * s, h * s, w * s), red); o.position.set(x, y, z); to.add(o); } const o = new T.Mesh(new T.BoxGeometry(0.3 * s, 0.2 * s, 0.3 * s), gold); o.position.set(x, y - 0.5 * s, z); to.add(o); };
    this.gateGlow = new T.Group(); for (let i = 0; i < 5; i++) lantern(this.gateGlow, -3 + i * 1.5, 5.6 - Math.sin((i + 0.5) / 5 * Math.PI) * 0.4, 0, 0.9); g.add(this.gateGlow);
    this.beacon = new T.Mesh(new T.PlaneGeometry(9, 60).translate(0, 26, 0), new T.MeshBasicMaterial({ map: this.tex.shaft, transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, blending: T.AdditiveBlending, fog: false })); this.beacon.position.set(gate.x, ground(gate.x, gate.z), gate.z); this.land.add(this.beacon);
    g.position.set(gate.x, ground(gate.x, gate.z) - 0.5, gate.z); g.rotation.y = face; this.land.add(g);
    const town = new T.Group(), r = rng(12), dim = (c: number) => new T.MeshBasicMaterial({ color: c, fog: false }), walls = [0x34433f, 0x3f3a36, 0x4a2f2c, 0x2f4a44].map(dim), roofs = [0x5a2620, 0x274b45, 0x35383a].map(dim), win = dim(0xd98a3c), lan = dim(0xc93a1c);
    for (let i = 0; i < 46; i++) { const lv = Math.floor(i / 8), x = (r() - 0.5) * (30 - lv * 4), w = 3 + r() * 3.5, h = 3 + r() * 2.5, y = lv * 4 + r() * 1.5, z = -lv * 1.6 + r() * 2, put = (a: number, b: number, c: number, X: number, Y: number, Z: number, m: T.Material) => { const o = new T.Mesh(new T.BoxGeometry(a, b, c), m); o.position.set(X, Y, Z); o.rotation.z = (r() - 0.5) * 0.07; town.add(o); }; put(w, h, 4, x, y + h / 2, z, walls[i % 4]); put(w + 1.1, 0.7, 5, x, y + h + 0.2, z, roofs[i % 3]); put(0.6, 0.9, 0.1, x - w * 0.22, y + h * 0.55, z + 2.05, win); if (i % 2) put(0.6, 0.9, 0.1, x + w * 0.2, y + h * 0.5, z + 2.05, win); if (i % 3 === 0) put(0.7, 0.7, 0.7, x + w * 0.5, y + h * 0.7, z + 2.4, lan); if (i % 5 === 0) put(0.6, 2.4, 0.15, x - w * 0.52, y + h * 0.5, z + 2.3, roofs[0]); }
    town.position.set(gate.x * 1.5, 2, gate.z * 1.5); town.rotation.y = face; this.land.add(town);
  }
  /** 領地：兩側是工具棚和料堆，四角的燈柱撐著鏡面偽裝網的邊，地上一圈燈標出範圍。中間留空，不擋視線 */
  private edge = new T.MeshBasicMaterial({ color: 0x7ff6ff });
  private homeLamp = new T.MeshBasicMaterial({ color: new T.Color(0xffb45a).multiplyScalar(1.4) }); private lampGlow: T.Sprite[] = []; private torches: T.Sprite[] = []; private sacks: T.Group[] = []; private pile!: T.Mesh;
  /** 領地遇襲的畫面：燈轉紅、下一組人的火把、料堆的圈、扛在背上的箱子 */
  private drawRaid(sim: Sim, time: number, shine: (x: number, y: number, z: number, col: number, p: number) => void) {
    if (!this.pile) {
      this.pile = new T.Mesh(new T.RingGeometry(1.7, 2, 40).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xffc34d, transparent: true, opacity: 0.8, depthWrite: false, fog: false })); this.scene.add(this.pile);
      for (let i = 0; i < 4; i++) { const s = this.glow(0xff7a2a, 3); s.material.fog = false; this.scene.add(s); this.torches.push(s); }
      for (let i = 0; i < 13; i++) { const g = new T.Group(), box = new T.Mesh(boxGeo(0.95, 0.8, 0.8, 0.6), lit(surf(this.tex.wood))), band = new T.Mesh(new T.BoxGeometry(0.98, 0.2, 0.84), new T.MeshBasicMaterial({ color: 0xffd24a })); box.castShadow = true; g.add(box, band); this.scene.add(g); this.sacks.push(g); }
    }
    const R = sim.raid, on = R.on && !this.title, blink = time % 0.9 < 0.5, red = on ? blink ? 0xff3a1c : 0x8a1c0c : 0xffb45a; this.homeLamp.color.setHex(red).multiplyScalar(1.4); for (const s of this.lampGlow) s.material.color.setHex(on ? red : 0xffa04a);
    const n = on ? R.next : null, k = n ? Math.min(1, n.t / (R.state === 'omen' ? C.raid.omen : C.raid.warn)) : 0; this.torches.forEach((s, i) => { s.visible = !!n; if (!n) return; const a = Math.atan2(n.x - home.x, n.z - home.z), d = k * 9, x = n.x + Math.sin(a) * d + Math.cos(a) * (i - 1.5) * 1.7, z = n.z + Math.cos(a) * d - Math.sin(a) * (i - 1.5) * 1.7; s.position.set(x, ground(x, z) + 2.6 + Math.sin(time * 5 + i * 2) * 0.25, z); s.scale.setScalar(2.6 + Math.random() * 0.8); }); if (n) shine(n.x, 4, n.z, 0xff6a22, 40);
    const busy = R.foes.some(m => m.raid!.grab > 0); this.pile.visible = on; this.pile.position.set(stash.x, ground(stash.x, stash.z) + 0.3, stash.z); this.pile.scale.setScalar(busy ? 1 + Math.sin(time * 12) * 0.12 : 1); (this.pile.material as T.MeshBasicMaterial).color.setHex(busy ? 0xff3a1c : 0xffc34d);
    const got = R.foes.filter(m => m.raid!.sack.length); this.sacks.forEach((g, i) => { const m = got[i]; g.visible = !!m; if (m) { g.position.set(m.x - dirX(m.yaw) * 0.7, ground(m.x, m.z) + 1.9 + Math.sin(time * 9 + i) * 0.08, m.z - dirZ(m.yaw) * 0.7); g.rotation.y = m.yaw; shine(m.x, 3, m.z, 0xffd24a, 18); } });
  }
  private homestead() {
    this.lampGlow = [];
    const g = this.camp, wood = lit(surf(this.tex.wood)), metal = lit(surf(this.tex.metal)), dark = lit(surf(this.tex.dark)), warm = this.homeLamp, cyan = new T.MeshBasicMaterial({ color: 0x7ff6ff });
    const box = (m: T.Material, w: number, h: number, d: number, x: number, y: number, z: number, ry = 0, rz = 0) => { const wx = home.x + x, wz = home.z + z, o = new T.Mesh(boxGeo(w, h, d, 0.6), m); o.position.set(wx, ground(wx, wz) + y, wz); o.rotation.set(0, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    // 西側：工具棚，斜屋頂，裡面有工作台和亮著的工具牆
    for (const z of [-2.6, 3.6]) { box(wood, 0.3, 3.6, 0.3, -7.2, 1.6, z); box(wood, 0.3, 4.4, 0.3, -10.4, 2, z); } box(metal, 4.4, 0.14, 7.4, -8.8, 3.9, 0.5, 0, -0.22); box(wood, 0.2, 3, 6.4, -10.4, 1.7, 0.5); box(dark, 1.3, 0.2, 4.6, -9.3, 1.2, 0.6); for (const z of [-1.4, 2.6]) box(metal, 1, 1.2, 0.3, -9.3, 0.5, z);
    for (let i = 0; i < 6; i++) box(i % 2 ? warm : cyan, 0.08, 0.5, 0.3, -10.25, 2.4 + (i % 3) * 0.35, -1.6 + i * 0.85); for (let i = 0; i < 4; i++) box([metal, dark, warm, metal][i], 0.5, 0.35, 0.5, -9.3, 1.5, -1 + i * 1.1, i * 0.7);
    // 東側：料堆和吊臂
    box(wood, 1.6, 1.2, 1.6, 9.2, 0.5, -2.6, 0.3); box(wood, 1.2, 1, 1.2, 9.5, 1.6, -2.8, 0.8); box(metal, 1.4, 1, 1.4, 10.6, 0.4, -1.4, 1.1); for (let i = 0; i < 3; i++) { const w = new T.Mesh(new T.TorusGeometry(0.75, 0.32, 10, 20), dark); w.rotation.x = Math.PI / 2; w.position.set(home.x + 8.2, ground(home.x + 8.2, home.z - 0.6) + 0.35 + i * 0.6, home.z - 0.6); w.castShadow = true; g.add(w); }
    box(metal, 0.4, 5.4, 0.4, 10.8, 2.4, -3.4); box(metal, 4.2, 0.3, 0.3, 9, 5, -3.4);
    // 四角燈柱，中間垂著一小段偽裝網
    for (const [x, z] of [[-6.2, -5.4], [6.2, -5.4], [-6.2, 6], [6.2, 6]]) { box(wood, 0.22, 4.4, 0.22, x, 2, z); const l = box(warm, 0.55, 0.65, 0.55, x, 4.4, z); l.castShadow = false; const s = this.glow(0xffa04a, 5); s.position.copy(l.position); g.add(s); this.lampGlow.push(s); }
    for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2, o = box(i % 4 ? this.edge : warm, 0.5, 0.07, 0.12, Math.cos(a) * home.r, 0.12, Math.sin(a) * home.r, -a + Math.PI / 2); o.castShadow = false; }
    this.land.add(g);
  }
  private tools() {
    const line = (c: number, o = 0.8) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false });
    this.net = new T.Group(); const dome = new T.Mesh(new T.SphereGeometry(C.net.range * 0.85, 10, 6, 0, Math.PI, 0.5, 1.5), new T.MeshBasicMaterial({ color: 0x7ff6ff, wireframe: true, transparent: true, opacity: 0.34, blending: T.AdditiveBlending, depthWrite: false })); dome.rotation.y = Math.PI; this.net.add(dome);
    for (let i = 0; i < 26; i++) { const a = (i / 25 - 0.5) * C.net.halfAngle * 2, b = new T.Mesh(new T.BoxGeometry(0.3, 0.06, 0.08), line(0x7ff6ff)); b.position.set(dirX(a) * C.net.range * 0.86, 0.1, dirZ(a) * C.net.range * 0.86); b.rotation.y = a; this.net.add(b); } this.scene.add(this.net);
    this.orb = this.fireball(0.62); this.scene.add(this.orb);
    // 火球的軌道，其中一段是金色：在那裡放開傷害最高
    this.ring = new T.Group(); for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2 - Math.PI, gold = Math.abs(a) < C.net.gold, b = new T.Mesh(new T.BoxGeometry(0.4, gold ? 0.14 : 0.05, gold ? 0.5 : 0.07), line(gold ? 0xffd24a : 0x7ff6ff, gold ? 0.95 : 0.35)); b.position.set(dirX(a) * C.net.orbitRadius, 0, dirZ(a) * C.net.orbitRadius); b.rotation.y = a; b.userData.gold = gold; this.ring.add(b); } this.scene.add(this.ring);
    // 滾石的時機圈：縮到石頭上、變金色，就是可以按了。lane 是它會滾過的路線
    this.cue = new T.Group(); for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, b = new T.Mesh(new T.BoxGeometry(0.17, 0.12, 0.1), line(0xffffff)); b.position.set(Math.cos(a), 0, Math.sin(a)); b.rotation.y = -a + Math.PI / 2; this.cue.add(b); } this.scene.add(this.cue);
    this.lane = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0, -0.5), new T.MeshBasicMaterial({ color: 0xffa62e, transparent: true, opacity: 0.2, depthTest: false, depthWrite: false, blending: T.AdditiveBlending })); this.scene.add(this.lane);
    // 抓住龍捲風的進度圈：一格一格亮起來，滿了就打散
    this.grip = new T.Group(); for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, b = new T.Mesh(new T.BoxGeometry(0.5, 0.22, 0.3), line(0xffffff)); b.position.set(Math.cos(a) * 3.4, 0, Math.sin(a) * 3.4); b.rotation.y = -a + Math.PI / 2; this.grip.add(b); } this.scene.add(this.grip);
    this.arrow = new T.Group(); for (let i = 0; i < 9; i++) { const b = new T.Mesh(new T.BoxGeometry(0.22 - i * 0.012, 0.05, 0.7), line(0xffffff, 0.9 - i * 0.08)); b.position.z = -1.2 - i * 1.15; this.arrow.add(b); } for (const s of [-1, 1]) { const b = new T.Mesh(new T.BoxGeometry(0.2, 0.05, 1.1), line(0xffffff)); b.position.set(s * 0.35, 0, -11.2); b.rotation.y = s * 0.75; this.arrow.add(b); } this.scene.add(this.arrow);
  }
  /** 大巫師給的防護罩：一整顆邊緣發亮的光球，沒有符文，和隊長的護盾分得開。children 依序是光球、地上的圈 */
  private domeGeo = new T.SphereGeometry(2.5, 28, 18); private hoopGeo = new T.RingGeometry(2.45, 2.75, 48).rotateX(-Math.PI / 2);
  private dome(color: number) {
    const g = new T.Group(), rim = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { tint: { value: new T.Color(color) }, hit: { value: 0 }, time: { value: 0 } },
      vertexShader: 'varying vec3 n; varying vec3 e; varying float h; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); e = normalize(-p.xyz); h = position.y; gl_Position = projectionMatrix * p; }',
      fragmentShader: 'uniform vec3 tint; uniform float hit; uniform float time; varying vec3 n; varying vec3 e; varying float h; void main() { float f = pow(1.0 - abs(dot(normalize(n), normalize(e))), 2.2), w = smoothstep(0.86, 1.0, sin(h * 5.0 - time * 2.5)); vec3 c = mix(tint, vec3(1.0), f * 0.35 + hit * 0.5); gl_FragColor = vec4(c, 0.16 + f * 1.1 + w * 0.12 + hit * 0.5); }' });
    g.add(new T.Mesh(this.domeGeo, rim), new T.Mesh(this.hoopGeo, new T.MeshBasicMaterial({ color, transparent: true, opacity: 0.7, depthWrite: false, blending: T.AdditiveBlending }))); g.children[1].position.y = -1.45; return g;
  }
  /** 照著車的聚光燈：一律白光，法杖那頭細而亮、車子這頭寬而淡，不閃爍，才不會像在施法 */
  private rayGeo = (() => { const g = new T.CylinderGeometry(1, 0.1, 1, 20, 1, true).translate(0, 0.5, 0).rotateX(Math.PI / 2), p = g.attributes.position, l: number[] = []; for (let i = 0; i < p.count; i++) { const k = 1 - 0.72 * p.getZ(i); l.push(k, k, k); } g.setAttribute('color', new T.Float32BufferAttribute(l, 3)); return g; })();
  private ray() { const g = new T.Group(); for (const [o, w] of [[0.16, 2.5], [0.14, 1.5]]) { const m = new T.Mesh(this.rayGeo, new T.MeshBasicMaterial({ color: 0xf4f6ff, vertexColors: true, transparent: true, opacity: o, depthWrite: false, blending: T.AdditiveBlending, fog: false })); m.userData.w = w; m.frustumCulled = false; g.add(m); } return g; }
  /** 聚光燈照在車子周圍地上的一圈白光，大家共用一個 */
  private pool0?: T.Mesh;
  /** 大巫師要來和在場時，小魔法師的防護罩和光束 */
  private drawCalled(sim: Sim, time: number, dt: number) {
    const c = sim.car, on = !this.title, y = this.car.body.position.y + 0.6; let lit = 0;
    if (!this.pool0) { this.pool0 = new T.Mesh(new T.PlaneGeometry(13, 13).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: this.tex.glow, color: 0xf4f6ff, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, fog: false })); this.scene.add(this.pool0); }
    for (const m of sim.mages) {
      let d = this.domes.get(m.id); if (!on || !sim.warded(m)) { if (d) { this.scene.remove(d); this.domes.delete(m.id); } }
      else { if (!d) { d = this.dome(elementInfo[m.el].color); this.domes.set(m.id, d); this.scene.add(d); } const hit = d.userData.hit = Math.max(0, (d.userData.hit ?? 0) - dt * 4), grow = d.userData.grow = Math.min(1, (d.userData.grow ?? 0) + dt * 3), u = ((d.children[0] as T.Mesh).material as T.ShaderMaterial).uniforms; d.visible = sim.spots(m.x, m.z) || sim.senses(m) || !!m.point; d.position.set(m.x, ground(m.x, m.z) + 1.7, m.z); d.scale.setScalar(grow * (1 + hit * 0.12)); u.hit.value = hit; u.time.value = time; }
      let b = this.rays.get(m.id); if (!on || !m.point) { if (b) { this.scene.remove(b); this.rays.delete(m.id); } continue; }
      if (!b) { b = this.ray(); this.rays.set(m.id, b); this.scene.add(b); }
      this.mages.get(m.id)!.gem.getWorldPosition(P); const len = Math.hypot(c.x - P.x, y - P.y, c.z - P.z), k = b.userData.k = Math.min(1, (b.userData.k ?? 0) + dt * 2.5); b.position.copy(P); b.lookAt(c.x, y, c.z); // 光束先從法杖伸出來，再照到車上
      for (const q of b.children) q.scale.set(q.userData.w, q.userData.w, len * k); lit += k;
    }
    this.pool0.visible = lit > 0; this.pool0.position.set(c.x, ground(c.x, c.z) + 0.7, c.z); (this.pool0.material as T.MeshBasicMaterial).opacity = Math.min(0.5, 0.26 + lit * 0.06) * Math.min(1, lit);
    for (const l of [this.domes, this.rays]) for (const [id, o] of l) if (!sim.mages.some(m => m.id === id)) { this.scene.remove(o); l.delete(id); }
  }
  /** 護盾的模型：children 依序是殼、外圈符文、內圈符文 */
  private ward(color: number) {
    const g = new T.Group(), mat = (o: number, wire = false) => new T.MeshBasicMaterial({ color, transparent: true, opacity: o, wireframe: wire, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, blending: T.AdditiveBlending }); g.add(new T.Mesh(new T.IcosahedronGeometry(2.3, 2), mat(0.16, false)));
    for (const [R, n, y] of [[2.7, 16, -0.9], [2.4, 11, 0.7]]) { const ring = new T.Group(); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, tall = i % 3 === 0, b = new T.Mesh(new T.BoxGeometry(tall ? 0.16 : 0.5, tall ? 0.8 : 0.14, 0.08), mat(0.95)); b.position.set(Math.cos(a) * R, y + (i % 2) * 0.12, Math.sin(a) * R); b.rotation.y = -a + Math.PI / 2; ring.add(b); } g.add(ring); } return g;
  }
  /** 機槍射得到的範圍：地上兩條淡淡的邊線，準星超出時變亮，超出的那一側會更明顯 */
  private arc: T.Mesh[] = [];
  private gunArc(sim: Sim) {
    const c = sim.car, on = !this.title && !sim.safe && C.gun.arc < 3, off = wrap(c.aim - c.yaw), N = 16, from = 5, to = 19;
    if (!this.arc.length) for (let k = 0; k < 2; k++) { const g = new T.BufferGeometry(), ix: number[] = [], col: number[] = []; for (let i = 0; i <= N; i++) { const f = Math.sin(Math.min(1, i / 3) * 1.57) * (1 - i / N); col.push(f, f, f, f, f, f); if (i < N) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } g.setAttribute('position', new T.BufferAttribute(new Float32Array((N + 1) * 6), 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(ix); const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: 0xffe2a8, vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, blending: T.AdditiveBlending, fog: false })); m.frustumCulled = false; this.arc.push(m); this.scene.add(m); }
    this.arc.forEach((m, k) => {
      const side = k ? 1 : -1, past = Math.abs(off) > C.gun.arc; m.visible = on; if (!on) return; (m.material as T.MeshBasicMaterial).opacity = past ? (Math.sign(off) === side ? 1 : 0.35) : 0.26; const a = c.yaw + side * C.gun.arc, w = past && Math.sign(off) === side ? 0.24 : 0.09, p = m.geometry.attributes.position;
      for (let i = 0; i <= N; i++) { const d = from + (to - from) * i / N, x = c.x + dirX(a) * d, z = c.z + dirZ(a) * d; for (const s of [0, 1]) { const u = x + dirZ(a) * (s * 2 - 1) * w, v = z - dirX(a) * (s * 2 - 1) * w; p.setXYZ(i * 2 + s, u, ground(u, v) + 0.25, v); } } p.needsUpdate = true;
    });
  }
  /** 充能衝撞：車頭的防撞桿燒紅，桿子之間跳著細小的電弧。快消失時慢慢冷掉、電弧也變少 */
  private ram = new T.Group(); private hot = new T.MeshBasicMaterial({ color: 0xff5a1c }); private arcs: T.Mesh[] = []; private arcT = 0;
  private buildRam() {
    const bar = (w: number, h: number, x: number, y: number, z: number) => { const m = new T.Mesh(new T.BoxGeometry(w, h, 0.24), this.hot); m.position.set(x, y, z); this.ram.add(m); };
    bar(2.66, 0.24, 0, 0.12, -4.42); bar(2.16, 0.14, 0, 0.86, -4.38); for (const x of [-1.02, -0.5, 0.5, 1.02]) bar(0.15, 0.84, x, 0.47, -4.38);
    for (const x of [-1.1, 1.1]) for (let i = 0; i < 6; i++) bar(0.2, 0.12, x, 1.16 + i * 0.02, -4.02 + i * 0.32); bar(2.2, 0.12, 0, 1.12, -4.1); // 引擎蓋邊上的散熱片，從車尾方向看也看得到
    const spark = new T.MeshBasicMaterial({ color: 0xcfeaff, side: T.DoubleSide, forceSinglePass: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending });
    for (let k = 0; k < 3; k++) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(16 * 3), 3)); const ix: number[] = []; for (let i = 0; i < 7; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(ix); const m = new T.Mesh(g, spark); m.frustumCulled = false; this.arcs.push(m); this.ram.add(m); }
    const glow = this.glow(0xff5a1c, 4.2); glow.position.set(0, 0.5, -4.7); glow.material.opacity = 0.45; this.ram.add(glow); this.ram.visible = false; this.car.body.add(this.ram);
  }
  private heat(left: number, time: number, dt: number) {
    this.ram.visible = left > 0; if (left <= 0) return; const k = Math.min(1, left / 5); this.hot.color.setHex(0x5a1608).lerp(COL.setHex(0xff5210), k).multiplyScalar(1 + (1.5 + 0.35 * Math.sin(time * 9)) * k);
    if ((this.arcT -= dt) > 0) return; this.arcT = 0.05;
    this.arcs.forEach((m, n) => {
      m.visible = Math.random() < 0.25 + 0.6 * k; if (!m.visible) return; const p = m.geometry.attributes.position, x0 = -1.25 + Math.random() * 0.9, x1 = 0.35 + Math.random() * 0.9, y0 = n % 2 ? 1.2 : 0.5, reach = 0.4 + Math.random() * 1.1;
      for (let i = 0; i < 8; i++) { const t = i / 7, end = i === 0 || i === 7, x = x0 + (x1 - x0) * t + (end ? 0 : (Math.random() - 0.5) * 0.22), y = y0 + (end ? 0 : (Math.random() - 0.3) * 0.35), z = -4.52 - Math.sin(t * Math.PI) * reach + (end ? 0 : (Math.random() - 0.5) * 0.3); p.setXYZ(i * 2, x, y, z - 0.1); p.setXYZ(i * 2 + 1, x, y + 0.06, z + 0.1); } p.needsUpdate = true;
    });
  }
  /** 護盾碎裂：殼裂成一片片往外飛，加上一圈往外擴的光環 */
  private shards: { o: T.Mesh; v: T.Vector3; t: number }[] = []; private shardGeo = new T.CircleGeometry(0.75, 3); private waveGeo = new T.RingGeometry(0.86, 1, 48).rotateX(-Math.PI / 2);
  private shatter(x: number, y: number, z: number, color: number) {
    const add = (g: T.BufferGeometry, c: number, o: number, v: T.Vector3) => { const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, side: T.DoubleSide, forceSinglePass: true, depthWrite: false, fog: false })); m.position.set(x, y, z); this.scene.add(m); this.shards.push({ o: m, v, t: 0 }); return m; };
    for (let i = 0; i < 30; i++) { const a = i * 2.4, up = 1 - 2 * (i + 0.5) / 30, r = Math.sqrt(1 - up * up), d = new T.Vector3(Math.cos(a) * r, up, Math.sin(a) * r), m = add(this.shardGeo, i % 3 ? color : 0xffffff, 0.9, d.clone().multiplyScalar(9 + (i % 5) * 1.6).add(new T.Vector3(0, 4, 0))); m.position.addScaledVector(d, 2.3); m.lookAt(x, y, z); m.scale.setScalar(0.7 + (i % 4) * 0.2); }
    add(this.waveGeo, 0xe8f4ff, 1, new T.Vector3()).name = 'wave';
  }
  private flyShards(dt: number) {
    for (const s of this.shards) { s.t += dt; const k = s.t / 0.95; (s.o.material as T.MeshBasicMaterial).opacity = Math.max(0, 1 - k * k); if (s.o.name === 'wave') { s.o.scale.setScalar(2 + s.t * 14); continue; } s.v.y -= 16 * dt; s.o.position.addScaledVector(s.v, dt); s.o.rotation.x += dt * 9; s.o.rotation.z += dt * 6; }
    this.shards = this.shards.filter(s => { if (s.t < 0.95) return true; this.scene.remove(s.o); (s.o.material as T.Material).dispose(); return false; });
  }
  /** 引路的燈籠：沿著泥土路每隔幾公尺一盞，一直排到石門。位置從石門量起，所以車開動時燈不會跟著跑 */
  private guides: T.Sprite[] = []; private guideT = 0; private beacon!: T.Mesh;
  private guide(sim: Sim, dt: number, time: number) {
    const on = !this.title && (sim.gateOpen || (sim.modules.has('core') && !sim.hunter.here)), col = sim.gateOpen ? 0xffd24a : 0xff5a2a, c = sim.car;
    if (!this.guides.length) for (let i = 0; i < 9; i++) { const s = this.glow(0xffffff, 3); s.material.fog = false; s.material.depthTest = false; this.scene.add(s); this.guides.push(s); }
    if ((this.guideT -= dt) <= 0) { this.guideT = 0.3; const spots: { x: number; z: number }[] = []; if (on) { const { steps, length } = sim.world.toGate(c.x, c.z); let left = length, gone = 0; for (let i = 1; i < steps.length && spots.length < 9; i++) { const d = Math.hypot(steps[i].x - steps[i - 1].x, steps[i].z - steps[i - 1].z), was = left; left -= d; gone += d; if (gone > 5 && Math.floor(was / 5) !== Math.floor(left / 5)) spots.push(steps[i]); } } this.guides.forEach((s, i) => { s.userData.on = i < spots.length; if (spots[i]) s.position.set(spots[i].x, ground(spots[i].x, spots[i].z) + 1.5, spots[i].z); }); }
    this.guides.forEach((s, i) => { s.visible = on && s.userData.on; s.material.color.setHex(col); s.scale.setScalar(2.5 + 1.2 * Math.max(0, Math.sin(time * 5 - i * 0.8))); }); // 光一盞一盞往前跑
    const lit = !this.title && (sim.gateOpen || sim.modules.has('core')); this.beacon.visible = lit; if (lit) { const b = this.beacon, m = b.material as T.MeshBasicMaterial; m.color.setHex(col); m.opacity = (sim.gateOpen ? 0.75 : 0.4) + Math.sin(time * 2) * 0.08; b.rotation.y = Math.atan2(this.camera.position.x - b.position.x, this.camera.position.z - b.position.z); }
  }
  private nearShield(x: number, z: number, sim: Sim) { const m = sim.mages.find(m => m.shield && Math.hypot(m.x - x, m.z - z) < 0.5); return m && this.shields.get(m.id); }
  private glow(color: number, size: number) { const s = new T.Sprite(new T.SpriteMaterial({ map: this.tex.glow, color, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.scale.setScalar(size); return s; }
  private cubes(colors: number[], r: number, n: number, seed: number) { const g = new T.Group(), R = rng(seed);
    if (this.real) { // 寫實版：不規則的半透明球，水會反光、火會發亮
      const wet = new T.Color(colors[0]), blue = wet.b > wet.r, geo = new T.IcosahedronGeometry(r * 0.95, 8), p = geo.attributes.position, v = new T.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const k = r * 0.95 * (1 + 0.13 * Math.sin(v.x * 4 + seed) * Math.cos(v.y * 5) + 0.07 * Math.sin(v.z * 9 + v.x * 6)); p.setXYZ(i, v.x * k, v.y * k, v.z * k); geo.attributes.normal.setXYZ(i, v.x, v.y, v.z); }
      g.add(new T.Mesh(geo, blue ? new T.MeshStandardMaterial({ color: colors[0], emissive: colors[0], emissiveIntensity: 0.35, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.78 }) : new T.MeshBasicMaterial({ color: colors[0] }))); if (!blue) for (let i = 1; i < 4; i++) { const halo = new T.Mesh(new T.SphereGeometry(r * (0.95 + i * 0.22), 18, 12), new T.MeshBasicMaterial({ color: colors[i % colors.length], transparent: true, opacity: 0.24, depthWrite: false, blending: T.AdditiveBlending })); g.add(halo); } return g;
    }
    for (let i = 0; i < n; i++) { const s = r * (0.55 + R() * 0.5), o = new T.Mesh(new T.BoxGeometry(s, s, s), new T.MeshBasicMaterial({ color: colors[i % colors.length] })); o.position.set((R() - 0.5) * r * 1.2, (R() - 0.5) * r * 1.2, (R() - 0.5) * r * 1.2); o.rotation.set(R(), R(), R()); g.add(o); } return g; }
  private fireball(r: number) { const g = this.cubes([0xffc04a, 0xff8a22, 0xf2501a, 0xc92a10, 0xff6a1c], r * 0.95, 22, 3); g.add(this.glow(0xff5a1c, r * 8)); return g; }
  private shotMesh(s: Shot): T.Object3D {
    if (this.real && s.kind === 'stone') { const g = new T.Group(), w = new T.Group(), o = new T.Mesh(rockGeo(s.id, 0.2, 0, 0.4, 7), lit(surf(this.tex.stone, { emissive: 0x2a1a04 }))); o.castShadow = true; g.scale.setScalar(1.25); g.add(o); w.add(g); return w; }
    if (s.kind === 'fire') return this.fireball(s.r); if (s.kind === 'reflect') { const g = this.fireball(s.r * 1.25); if (s.perfect) g.add(this.glow(0xffe27a, 9)); return g; }
    if (s.kind === 'water') { const g = this.cubes([0xbfeaff, 0x5cb8ff, 0x2f7fe0, 0x1f5ab8], s.r * 1.25, 11, 8); g.add(this.glow(0x2f8dff, 4.5)); return g; }
    if (s.kind === 'stone') { const g = new T.Group(), m = lit(new T.MeshLambertMaterial({ map: this.tex.stone, emissive: 0x3a2404 })), R = rng(s.id); for (let i = 0; i < 7; i++) { const w = i ? 0.9 + R() * 0.6 : 1.75, o = new T.Mesh(boxGeo(w, w, w, 0.5), m); if (i) o.position.set((R() - 0.5) * 1.5, (R() - 0.5) * 1.5, (R() - 0.5) * 1.5); o.rotation.set(R() * 3, R() * 3, R() * 3); o.castShadow = true; g.add(o); } const w = new T.Group(); w.add(g); for (let i = 0; i < 6; i++) { const o = new T.Mesh(new T.BoxGeometry(0.2, 0.2, 0.2), new T.MeshBasicMaterial({ color: elementInfo.stone.color })); o.position.set((R() - 0.5) * 2.2, (R() - 0.5) * 2.2, (R() - 0.5) * 2.2); g.add(o); } return w; }
    if (s.kind === 'wind') { const n = 130, m = this.real ? new T.InstancedMesh(new T.PlaneGeometry(2.6, 5), new T.MeshBasicMaterial({ map: this.tex.soft, transparent: true, opacity: 0.4, depthWrite: false, side: T.DoubleSide, forceSinglePass: true }), n) : new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshLambertMaterial({ emissive: 0x1a5a3a, transparent: true, opacity: 0.82 }), n); for (let i = 0; i < n; i++) m.setColorAt(i, COL.setHex([0x9ff0bf, 0x35d67a, 0xd8ffe6, 0x5a6b48, 0x2a8a58][i % 5])); m.frustumCulled = false; return m; }
    if (s.kind === 'shard') return this.cubes([0xb0a890, 0x7b7f74, 0xe0a02c], 0.4, 3, s.id);
    const o = new T.Mesh(new T.BoxGeometry(0.16, 0.16, s.perfect ? 2.6 : 1.7), new T.MeshBasicMaterial({ color: s.perfect ? 0xd9a8ff : 0x8ffcff })); return o;
  }
  /** 飛行物用完不丟，下次同一種直接拿來用。每發子彈都重做一次的話，記憶體回收會讓畫面頓一下 */
  private pool = new Map<string, T.Object3D[]>();
  private take(s: Shot) { const key = [s.kind, s.r, !!s.perfect, s.kind === 'stone' ? s.id % 3 : 0].join(), o = this.pool.get(key)?.pop() ?? this.shotMesh(s.kind === 'stone' ? { ...s, id: s.id % 3 + 1 } : s); o.userData.pool = key; return o; }
  private drop(o: T.Object3D) { const key = o.userData.pool as string | undefined; if (key === undefined) return this.scrap(o); this.scene.remove(o); const l = this.pool.get(key) ?? []; l.push(o); this.pool.set(key, l); }
  private scrap(o: T.Object3D) { this.scene.remove(o); o.traverse(c => { const m = c as T.Mesh; if (m.isMesh || (c as T.Sprite).isSprite) { if (m.isMesh) m.geometry.dispose(); (m.material as T.Material).dispose(); } }); }

  // ---------- 事件特效 ----------
  play(evs: Ev[], sim: Sim) {
    const f = this.fx, c = sim.car;
    for (const e of evs) { this.heist?.hear(e.t);
      const y = ground(e.x, e.z) + 1.5, hue = 'el' in e ? elementInfo[e.el].color : 0;
      if (e.t === 'shoot') { this.car.turret.updateWorldMatrix(true, true); this.car.muzzle.getWorldPosition(P); f.add(P.x, P.y, P.z, 0xbffcff, { n: 3, speed: 3, life: 0.12, size: 0.16 }); }
      else if (e.t === 'counter') { f.add(c.x, y, c.z, 0xffd24a, { n: 60, speed: 9, up: 3, life: 0.7, size: 0.18, spread: 2 }); f.add(c.x, y, c.z, 0x7ff6ff, { n: 24, speed: 5, up: 5, life: 0.6, size: 0.14, spread: 2 }); }
      else if (e.t === 'ram') { this.shake = e.power ? 1 : 0.7; if (e.power) f.add(e.x, y, e.z, 0xfff0b0, { n: 80, speed: 20, up: 6, g: 10, life: 0.6, size: 0.26 }); f.add(e.x, y, e.z, e.boss ? HUNTER : 0xffd24a, { n: 46, speed: 13, up: 5, g: 14, life: 0.5, size: 0.2 }); f.add(e.x, y - 1, e.z, 0x8a7a5c, { n: 34, speed: 8, up: 4, g: 8, life: 0.8, size: 0.36, spread: 2 }); }
      else if (e.t === 'dash') f.add(e.x, y - 1, e.z, 0x8a7a5c, { n: 22, speed: 5, up: 2, life: 0.6, size: 0.3, spread: 2.5 });
      else if (e.t === 'throw') { f.add(e.x, y, e.z, e.grade === 'perfect' ? 0xffe27a : 0xff7a2e, { n: 26, speed: 8, up: 2, life: 0.4, size: 0.2 }); if (e.grade === 'perfect') this.shake = 0.25; }
      else if (e.t === 'catchFire') f.add(e.x, y, e.z, 0x7ff6ff, { n: 18, speed: 6, up: 2, life: 0.35 });
      else if (e.t === 'smash') { f.add(e.x, y, e.z, 0x8d9084, { n: 46, speed: 9, up: 7, g: 16, life: 0.9, size: 0.34, spread: 1.4 }); this.shake = 0.35; }
      else if (e.t === 'fizzle') f.add(e.x, y, e.z, e.kind === 'water' ? 0x5cb8ff : e.kind === 'stone' ? 0x8d9084 : e.kind === 'bullet' ? 0x8ffcff : e.kind === 'shard' ? 0xb0a890 : 0xff6a22, { n: e.kind === 'bullet' || e.kind === 'shard' ? 4 : 34, speed: e.kind === 'bullet' ? 2 : 8, up: 4, g: 10, life: 0.6, size: e.kind === 'bullet' ? 0.1 : 0.26 });
      else if (e.t === 'hit') f.add(e.x, y, e.z, hue, { n: Math.min(24, 3 + e.damage * 0.4), speed: 4, up: 3, g: 8, life: 0.5 });
      else if (e.t === 'kill') { f.add(e.x, y, e.z, hue, { n: 60, speed: 5, up: 7, g: 5, life: 1.3, size: 0.24, spread: 1.6 }); f.add(e.x, y, e.z, 0x2a2a38, { n: 40, speed: 3, up: 4, g: 3, life: 1.4, size: 0.28, spread: 1.6 }); }
      else if (e.t === 'appear') f.add(e.x, y, e.z, hue, { n: 50, speed: 4, up: 4, life: 0.9, size: 0.3, spread: 1.8 });
      else if (e.t === 'sneak') { this.shake = e.back ? 0.35 : 0.2; f.add(e.x, y + 0.5, e.z, 0xffd24a, { n: e.back ? 40 : 18, speed: 8, up: 3, life: 0.45, size: 0.18 }); }
      else if (e.t === 'interrupt') f.add(e.x, y + 1.2, e.z, 0xffffff, { n: 20, speed: 5, up: 2, life: 0.4 });
      else if (e.t === 'hurt') { this.shake = 0.45; f.add(e.x, y, e.z, 0xffa62e, { n: 16, speed: 7, up: 4, g: 12, life: 0.5 }); }
      else if (e.t === 'overheat') { this.shake = 0.5; f.add(c.x, y + 0.5, c.z, 0xff5a1c, { n: 50, speed: 9, up: 5, g: 6, life: 0.8, size: 0.26 }); }
      else if (e.t === 'pickup') f.add(e.x, y, e.z, 0xffd36b, { n: 36, speed: 4, up: 6, g: 6, life: 0.9, size: 0.16 });
      else if (e.t === 'die') { this.shake = 0.8; f.add(e.x, y, e.z, 0xff7a2e, { n: 80, speed: 9, up: 8, g: 9, life: 1.4, size: 0.4 }); f.add(e.x, y, e.z, 0x222222, { n: 50, speed: 3, up: 5, life: 2.2, size: 0.6 }); }
      else if (e.t === 'windOver') { this.shake = 0.35; f.add(e.x, y + 1, e.z, 0x9ff0bf, { n: 90, speed: 14, up: 4, life: 0.8, size: 0.26, spread: 1.5 }); f.add(e.x, y + 1, e.z, 0xffd24a, { n: 30, speed: 9, up: 3, life: 0.6, size: 0.2 }); }
      else if (e.t === 'windGrab') { this.shake = 0.15; f.add(e.x, y, e.z, 0x7ff6ff, { n: 26, speed: 7, up: 2, life: 0.4 }); }
      else if (e.t === 'cloak') f.add(e.x, y + 1, e.z, 0x9ff4ff, { n: 30, speed: 2, up: 1.5, life: 0.5, size: 0.1, spread: 3 });
      else if (e.t === 'soakUp') f.add(e.x, y, e.z, 0x8fd4ff, { n: 26, speed: 4, up: 3, g: 6, life: 0.5 });
      else if (e.t === 'block') { const col = elementInfo[e.el].color; f.add(e.x, y + 1, e.z, col, { n: 60, speed: 12, up: 3, life: 0.4, size: 0.22, spread: 2 }); this.shake = 0.7; const g = this.nearShield(e.x, e.z, sim); if (g) g.userData.hit = 1; }
      else if (e.t === 'ward') { const g = this.domes.get(e.id); if (g) g.userData.hit = 1; f.add(e.x + (c.x - e.x) * 0.15, y + 0.8, e.z + (c.z - e.z) * 0.15, elementInfo[e.el].color, { n: e.ram ? 40 : 5, speed: e.ram ? 10 : 5, up: 2, life: 0.35, size: 0.18, spread: 1 }); if (e.ram) this.shake = 0.5; }
      else if (e.t === 'break') { const col = elementInfo[e.el].color; this.shake = Math.max(this.shake, 0.9); this.shatter(e.x, y + 0.6, e.z, col); f.add(e.x, y + 1, e.z, col, { n: 90, speed: 15, up: 6, g: 9, life: 0.8, size: 0.26, spread: 2.4 }); f.add(e.x, y + 1, e.z, 0xffffff, { n: 40, speed: 10, up: 4, g: 9, life: 0.6, size: 0.16, spread: 2 }); }
      else if (e.t === 'raidLoot') f.add(e.x, y + 1, e.z, 0xff5a32, { n: 30, speed: 5, up: 5, g: 8, life: 0.8, size: 0.2, spread: 1.5 });
      else if (e.t === 'raidSaved') f.add(e.x, y + 1, e.z, 0xffd24a, { n: 60, speed: 7, up: 8, g: 7, life: 1.2, size: 0.22, spread: 1.5 });
      else if (e.t === 'raidEnd') { if (e.outcome !== 'fell') { this.shake = 0.5; for (const [i, col] of [0xffd24a, 0x7ff6ff, 0xffa04a, 0xfff0b0].entries()) f.add(home.x + (i % 2 ? 6 : -6), ground(home.x, home.z) + 5, home.z + (i < 2 ? -5 : 5), col, { n: 60, speed: 9, up: 11, g: 9, life: 1.8, size: 0.24, spread: 1 }); } }
      else if (e.t === 'home') for (const [n, el] of materials.entries()) for (let k = 0; k < Math.min(4, e.got[el]); k++) f.add(e.x, y + 2 + n * 0.3, e.z, matColor(el), { n: 16, speed: 5, up: 5, g: 6, life: 1, size: 0.18, spread: 2 });
      else if (e.t === 'charge') { // 有集電塔：電從四周收進塔頂。沒有：電在車身上亂竄，一直漏火花
        if (!e.stored) { this.leak = 1.3; f.add(c.x, y + 1, c.z, 0xffe9b8, { n: 70, speed: 11, up: 9, g: 17, life: 0.9, size: 0.24, spread: 2.6 }); this.shake = Math.max(this.shake, 0.3); }
        else { this.leak = 0; const p = this.onCar(c, 0.95, 3.9, 1.2); for (let i = 0; i < 44; i++) { const a = i / 44 * 6.283, r = 3 + (i % 4) * 0.8; f.add(p.x + Math.cos(a) * r, p.y - 0.4 - (i % 3) * 0.4, p.z + Math.sin(a) * r, i % 3 ? 0xb48cff : 0x7ff6ff, { vx: -Math.cos(a) * r * 2.6, vz: -Math.sin(a) * r * 2.6, up: 1, life: 0.38, size: 0.3 }); } this.soak = 0.7; }
      }
      else if (e.t === 'rattle') f.add(e.x, y + 1.6, e.z, 0xffd36b, { n: 2 + e.n, speed: 4, up: 3, g: 10, life: 0.35, size: 0.11, spread: 1.6 });
      else if (e.t === 'install') f.add(e.x, y + 1.6, e.z, 0xffd36b, { n: 34, speed: 5, up: 4, g: 8, life: 0.6, size: 0.14, spread: 1.4 });
      else if (e.t === 'omen') { const a = Math.atan2(e.x - c.x, e.z - c.z); this.flock = { t: 0, x: c.x + Math.sin(a) * 17, z: c.z + Math.cos(a) * 17, a: Math.atan2(-(c.x - e.x), -(c.z - e.z)) }; this.shake = 0.2; }
      else if (e.t === 'hunterCome') { this.shake = 0.5; f.add(e.x, y + 2, e.z, HUNTER, { n: 60, speed: 9, up: 6, life: 1.2, size: 0.3 }); }
      else if (e.t === 'hunterSpot') { this.shake = 0.5; f.add(e.x, y + 5, e.z, 0xff5a32, { n: 40, speed: 8, up: 3, life: 0.6, size: 0.3 }); }
      else if (e.t === 'hunterStun') { this.shake = 0.6; f.add(e.x, y + 3, e.z, 0xffd24a, { n: 70, speed: 11, up: 6, life: 0.9, size: 0.3 }); }
      else if (e.t === 'hunterLeave') f.add(e.x, y + 2, e.z, 0x9fb0c0, { n: 60, speed: 6, up: 7, life: 1.5, size: 0.5, spread: 2 });
      else if (e.t === 'blast') { this.shake = Math.max(this.shake, 0.45); f.add(e.x, y - 0.6, e.z, 0xff6a2a, { n: 60, speed: 11, up: 9, g: 12, life: 0.8, size: 0.4, spread: 2 }); f.add(e.x, y - 0.6, e.z, 0x3a3028, { n: 30, speed: 5, up: 6, g: 5, life: 1.3, size: 0.5, spread: 3 }); }
      else if (e.t === 'topple') { const tree = (this.cover.get(e.id)?.length ?? 0) > 0 && !this.rocks.has(e.id); this.down.add(e.id); this.falling.push({ id: e.id, x: e.x, z: e.z, t: 0, tree, a: Math.atan2(e.x - sim.hunter.x, e.z - sim.hunter.z) }); this.shake = Math.max(this.shake, 0.3); f.add(e.x, y - 0.5, e.z, tree ? 0x5b4430 : 0x8d9084, { n: 40, speed: 8, up: 6, g: 13, life: 1, size: 0.36, spread: 2.5 }); }
      else if (e.t === 'bolt') this.bolt(e.x, e.z, e.x2, e.z2);
      else if (e.t === 'bossHit') { f.add(e.x, y + 2, e.z, 0xff5a2a, { n: 10, speed: 8, up: 4, life: 0.4, size: 0.2 }); } else if (e.t === 'bossDown') { this.shake = 1.4; f.add(e.x, y + 2, e.z, 0xffd24a, { n: 160, speed: 20, up: 10, g: 9, life: 1.4, size: 0.34, spread: 2 }); }
      else if (e.t === 'cannon') { this.shake = 0.9; f.add(e.x + dirX(c.aim) * 3.5, y + 0.8, e.z + dirZ(c.aim) * 3.5, 0xffe27a, { n: 50, speed: 14, up: 3, life: 0.5, size: 0.3 }); } else if (e.t === 'catchMark') { this.shake = 0.3; f.add(e.x, y, e.z, 0x7ff6ff, { n: 40, speed: 9, up: 5, life: 0.5, size: 0.22, spread: 3 }); }
      else if (e.t === 'steam') f.add(e.x, y, e.z, 0xe8f6f4, { n: 60, speed: 12, up: 3, life: 0.9, size: 0.5 }); else if (e.t === 'decoyPop') f.add(e.x, y, e.z, 0x4fdfff, { n: 60, speed: 9, up: 4, life: 0.6, size: 0.2, spread: 2 }); else if (e.t === 'jump') f.add(e.x, y - 1, e.z, 0x8a7a5c, { n: 30, speed: 6, up: 3, life: 0.6, size: 0.35, spread: 1.6 });
      else if (e.t === 'knock') { f.add(e.x, y + 0.6, e.z, 0xffd36b, { n: 3 + Math.round(e.loud * 9), speed: 4 + e.loud * 4, up: 4, g: 11, life: 0.4, size: 0.12, spread: 1 }); this.shake = Math.max(this.shake, 0.06 + e.loud * 0.12); }
      else if (e.t === 'rouse') { const ox = -Math.sin(e.face), oz = -Math.cos(e.face); f.add(e.x, y + 1.4, e.z, 0xffb45a, { vx: ox * 3, vz: oz * 3, n: 26, speed: 2.5, up: 1.5, g: 3, life: 0.7, size: 0.16, spread: 0.9 }); f.add(e.x, y + 0.4, e.z, 0x8a7a66, { vx: ox * 2, vz: oz * 2, n: 14, speed: 2, up: 1, g: 1, life: 0.9, size: 0.3, spread: 0.8 }); }
      else if (e.t === 'stolen' || e.t === 'regain') { f.add(e.x, y + 1, e.z, 0x7ff6ff, { n: 50, speed: 8, up: 6, g: 6, life: 0.8, size: 0.18, spread: 1.4 }); this.shake = 0.3; }
      else if (e.t === 'pulse') f.add(e.x, y + 1.6, e.z, 0xff5a24, { n: 26, speed: 9, up: 2, life: 0.6, size: 0.16 });
      else if (e.t === 'cooled') f.add(e.x, y + 1.6, e.z, 0xffc34d, { n: 40, speed: 5, up: 4, g: 5, life: 0.9, size: 0.16, spread: 1.4 });
      else if (e.t === 'partDrop') f.add(e.x, y + 1, e.z, 0x7ff6ff, { n: 40, speed: 7, up: 6, g: 9, life: 0.9, size: 0.18, spread: 1.4 });
      else if (e.t === 'fitted') { this.shake = 0.4; for (const col of [0x7ff6ff, 0xffd24a]) f.add(e.x, y + 1.5, e.z, col, { n: 70, speed: 8, up: 9, g: 7, life: 1.3, size: 0.2, spread: 2 }); }
      else if (e.t === 'respawn') { this.focus.set(c.x, ground(c.x, c.z), c.z); }
    }
  }
  private leak = 0; private soak = 0; private nextArc = 0; // 漏電還剩幾秒；集電塔吸完電還亮幾秒
  /** 車上一點在世界的位置。x 往右、z 往車尾 */
  private onCar(c: { x: number; z: number; yaw: number }, x: number, y: number, z: number) { const s = Math.sin(c.yaw), k = Math.cos(c.yaw); return new T.Vector3(c.x + x * k + z * s, ground(c.x, c.z) + y, c.z - x * s + z * k); }
  /** 接下閃電之後車身的樣子：沒有集電塔就到處跳電弧、掉火花，有集電塔只有塔頂安靜地亮一下 */
  private crackle(c: { x: number; z: number; yaw: number }, dt: number, shine: (x: number, y: number, z: number, c: number, p: number) => void) {
    if (this.soak > 0) { this.soak -= dt; const p = this.onCar(c, 0.95, 3.9, 1.2); shine(p.x, p.y, p.z, 0x7ff6ff, 160 * Math.max(0, this.soak)); }
    if (this.leak <= 0) return; this.leak -= dt; const r = Math.random; if (r() < 0.6) shine(c.x, ground(c.x, c.z) + 5, c.z, 0xc9a0ff, 130); if ((this.nextArc -= dt) > 0) return; this.nextArc = 0.05 + r() * 0.07 + (1.3 - this.leak) * 0.06; // 越來越稀疏
    const side = r() < 0.5 ? -1 : 1, a = this.onCar(c, side * r() * 1.4, 3 + r() * 1.2, -2.6 + r() * 5.4), b = this.onCar(c, side * (2.6 + r() * 1.8), 0.3 + r() * 1.4, -3.8 + r() * 7.6), g = this.pool.get('arc')?.pop() ?? this.makeArc(); let from = a;
    for (let i = 1; i <= 5; i++) { const to = a.clone().lerp(b, i / 5); if (i < 5) to.add(new T.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(0.9)); for (const [n, w] of [[0, 0.11], [1, 0.5]]) { const o = g.children[i * 2 - 2 + n]; o.scale.set(w, w, from.distanceTo(to)); o.position.copy(from).lerp(to, 0.5); o.lookAt(to); } from = to; }
    g.children[10].position.copy(b); this.scene.add(g); this.beams.push({ o: g, t: 0.13 }); this.fx.add(b.x, b.y, b.z, r() < 0.5 ? 0xffd9a0 : 0xe0c4ff, { n: 10, speed: 6, up: 6, g: 15, life: 0.6, size: 0.2 });
  }
  /** 一條短電弧：五節，每節一根白芯和一層紫光，尾端一團光。用完收回來重複用 */
  private makeArc() {
    const g = new T.Group(), box = new T.BoxGeometry(1, 1, 1), hot = new T.MeshBasicMaterial({ color: 0xf3e2ff }), dim = new T.MeshBasicMaterial({ color: 0xb46bff, transparent: true, opacity: 0.5, blending: T.AdditiveBlending, depthWrite: false });
    for (let i = 0; i < 5; i++) g.add(new T.Mesh(box, hot), new T.Mesh(box, dim)); g.add(this.glow(0xb46bff, 2.6)); g.userData.pool = 'arc'; return g;
  }
  private bolt(x: number, z: number, x2: number, z2: number) {
    const g = new T.Group(), n = 14, m = new T.MeshBasicMaterial({ color: 0xf3e2ff }), m2 = new T.MeshBasicMaterial({ color: 0xb46bff, transparent: true, opacity: 0.5, blending: T.AdditiveBlending, depthWrite: false });
    for (let k = 0; k < 2; k++) { let a = new T.Vector3(x, ground(x, z) + 2.6, z); for (let i = 1; i <= n; i++) { const t = i / n, j = i === n ? 0 : 0.8, bx = x + (x2 - x) * t, bz = z + (z2 - z) * t, b = new T.Vector3(bx + (Math.random() - 0.5) * j * 2, ground(bx, bz) + 2.6 - t + (Math.random() - 0.5) * j * 1.6, bz + (Math.random() - 0.5) * j * 2); for (const [w, mat] of [[0.1, m], [0.42, m2]] as const) { const o = new T.Mesh(new T.BoxGeometry(w, w, a.distanceTo(b)), mat); o.position.copy(a).lerp(b, 0.5); o.lookAt(b); g.add(o); } a = b; } }
    const s = this.glow(0xb46bff, 9); s.position.set(x2, ground(x2, z2) + 1.6, z2); g.add(s); this.scene.add(g); this.beams.push({ o: g, t: 0.22 }); this.shake = Math.max(this.shake, 0.2);
    this.fx.add(x2, ground(x2, z2) + 1.4, z2, 0xd9a8ff, { n: 24, speed: 8, up: 3, life: 0.4 });
  }

  /** 魔法師的視線範圍：貼著地面的扇形，被掩體擋住的地方會缺一塊。長度就是規則裡真正的視距，壓低時會看到它變短 */
  private cone(sim: Sim, m: { id: number; x: number; z: number; yaw: number; sense: number; warm: boolean }, on: boolean, len: number, half: number, power = 1) {
    let o = this.cones.get(m.id); const show = on && !this.title; if (!show) { if (o) o.visible = false; return; }
    const rays = 30, rings = 7;
    if (!o) {
      const g = new T.BufferGeometry(), n = (rays + 1) * (rings + 1), index: number[] = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(n * 3), 3));
      for (let i = 0; i < rays; i++) for (let k = 0; k < rings; k++) { const a = i * (rings + 1) + k, b = a + rings + 1; index.push(a, b, a + 1, b, b + 1, a + 1); } g.setIndex(index);
      o = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, fog: false })); o.frustumCulled = false; o.renderOrder = 4; this.cones.set(m.id, o); this.scene.add(o);
    }
    o.visible = true; const p = o.geometry.attributes.position, q = o.geometry.attributes.color, col = COL.setHex(m.warm ? 0xff9a3a : 0xbfe8d0).lerp(new T.Color(0xff4a22), Math.min(1, m.sense)), glow = (0.13 + 0.2 * m.sense) * power;
    for (let i = 0; i <= rays; i++) {
      const a = m.yaw + (i / rays * 2 - 1) * half, ex = m.x + dirX(a) * len, ez = m.z + dirZ(a) * len, far = len * sim.blockAt(m.x, m.z, ex, ez, sim.car.crouch);
      for (let k = 0; k <= rings; k++) { const d = 0.8 + (far - 0.8) * k / rings, x = m.x + dirX(a) * d, z = m.z + dirZ(a) * d, j = i * (rings + 1) + k, b = glow * (k === rings ? 2.4 : 0.35 + 0.65 * k / rings) * (i === 0 || i === rings ? 2 : 1); p.setXYZ(j, x, ground(x, z) + 0.4, z); q.setXYZ(j, col.r * b, col.g * b, col.b * b); }
    }
    p.needsUpdate = q.needsUpdate = true;
  }

  // ---------- 每一格 ----------
  draw(sim: Sim, dt: number, paint = true) {
    const c = sim.car, time = performance.now() / 1000, f = this.fx; this.car.update(sim, dt);
    const cy = ground(c.x, c.z), a = this.title ? this.titleYaw + Math.sin(time * 0.15) * 0.2 : this.yaw, cam = this.camera;
    if (this.title) { // 開始畫面：低角度看車
      const back = this.far > 1 ? 31 : 24; cam.position.set(c.x + dirX(a) * back, cy + back / 3, c.z + dirZ(a) * back); // 直拿的畫面窄，退遠一點才看得到整台車
      cam.position.y = Math.max(cam.position.y, ground(cam.position.x, cam.position.z) + 1.5); const wide = this.renderer.domElement.clientWidth > 900 ? 3 : 0; cam.lookAt(c.x + Math.cos(a) * wide, cy + 2.7, c.z - Math.sin(a) * wide);
    } else { // 遊戲中：固定方向的高處俯瞰，往準星那邊偏一點，看得更遠
      const lead = this.touch ? 0.32 : 0.16, most = this.touch ? 8 : 6, ax = T.MathUtils.clamp((this.aimPoint.x - c.x) * lead, -most, most), az = T.MathUtils.clamp((this.aimPoint.z - c.z) * lead, -most, most); // 手機畫面矮，多看一點敵人那邊
      this.focus.lerp(P.set(c.x + c.vx * 0.25 + ax, cy, c.z + c.vz * 0.25 + az), 1 - Math.exp(-dt * 5));
      const away = this.zoom * this.far, flat = Math.cos(TILT) * away, sh = this.shake * this.shake * 2.2; cam.position.set(this.focus.x - dirX(a) * flat + (Math.random() - 0.5) * sh, this.focus.y + Math.sin(TILT) * away + (Math.random() - 0.5) * sh, this.focus.z - dirZ(a) * flat); cam.lookAt(this.focus.x, this.focus.y + 1, this.focus.z);
    }
    this.shake = Math.max(0, this.shake - dt * 1.3); cam.updateMatrixWorld();
    updateSight(sim, cam, cy, time, this.title, this.real);
    this.sun.target.position.set(c.x, 0, c.z); this.sun.position.copy(this.sun.target.position).add(P.set(-48, 58, 18)); this.scene.getObjectByName('sky')!.position.copy(this.camera.position);
    // 蓄能砲存了幾格，車頂就亮幾顆
    this.cells.forEach((s, n) => { s.visible = !this.title && n < c.cells && c.disguise < 0.5; const side = (n - 1) * 0.9; s.position.set(c.x - dirX(c.yaw) * 1.6 + dirZ(c.yaw) * side, this.car.body.position.y + 2.6, c.z - dirZ(c.yaw) * 1.6 - dirX(c.yaw) * side); s.scale.setScalar(c.cells >= C.cannon.full ? 1.6 + Math.sin(time * 16) * 0.2 : 1.1); });
    this.heat(this.title ? 0 : c.charged, time, dt);
    // 車頭燈；壓低時關燈
    const lx = dirX(c.yaw), lz = dirZ(c.yaw), by = this.car.body.position.y; this.lamp.intensity = c.crouch ? 0 : 150; this.lamp.position.set(c.x + lx * 4.4, by + 0.6, c.z + lz * 4.4); this.lamp.target.position.set(c.x + lx * 16, by - 2.4, c.z + lz * 16); (this.car.mats.lamp as T.MeshBasicMaterial).color.setHex(c.crouch ? 0x4a4636 : 0xfff3c8);
    // 光源只有五個，分給最近的發光物
    const glows: { x: number; y: number; z: number; c: number; p: number; d: number }[] = [], shine = (x: number, y: number, z: number, col: number, p: number) => glows.push({ x, y, z, c: col, p, d: (x - c.x) ** 2 + (z - c.z) ** 2 });

    const sight = (m: Mage, on: boolean) => this.cone(sim, { id: m.id, x: m.x, z: m.z, yaw: m.yaw, sense: m.sense, warm: m.state === 'search' }, on && (m.state === 'patrol' || m.state === 'search'), on ? sim.sightOf(m) : 0, C.stealth.halfAngle);
    this.heist?.update(sim, dt, time, this.title, (x, z) => Math.atan2(cam.position.x - x, cam.position.z - z), this.car.body, shine);
    this.drawStalker(sim, dt, time); if (sim.hunter.here) shine(sim.hunter.x, cy + 6, sim.hunter.z, sim.hunter.state === 'hunt' ? 0xff6a3a : HUNTER, 60);
    for (const m of sim.mages) {
      let v = this.mages.get(m.id); if (!v) { v = new MageView(m.el, this.tex.glow); this.mages.set(m.id, v); this.scene.add(v.root); }
      v.root.visible = m.state !== 'hidden'; if (m.state === 'hidden' || (m.state === 'dead' && m.t > 1)) { v.root.visible = false; sight(m, false); continue; }
      const charge = m.cast / C.spells[m.el].windup; v.root.position.set(m.x, ground(m.x, m.z), m.z); v.root.rotation.y = m.yaw; v.pose(m.state, m.point ? 0.35 : charge, m.moving, time + m.id, m.t, dt); const seen = m.state === 'dead' || this.title || !!m.point || sim.spots(m.x, m.z) || (!!m.raid && Math.hypot(m.x - c.x, m.z - c.z) < 46); v.reveal(seen, sim.senses(m)); v.daze(m.state === 'stun' && (seen || sim.senses(m)) ? m.t : 0, time); sight(m, seen || sim.senses(m));
      v.halo.material.color.setHex(m.point ? 0xf4f6ff : elementInfo[m.el].color); // 指路時法杖是白光
      if (!seen && charge <= 0) v.halo.scale.setScalar(1.1 + Math.sin(time * 2 + m.id) * 0.5); // 暗處只剩忽明忽暗的微光
      if (m.state !== 'dead' && (seen || charge > 0)) { v.gem.getWorldPosition(P); shine(P.x, P.y, P.z, m.point ? 0xf4f6ff : elementInfo[m.el].color, 12 + charge * 50); if (charge > 0 && Math.random() < 0.7) { const q = Math.random() * 6.28; f.add(P.x + Math.cos(q) * 1.3, P.y + (Math.random() - 0.5) * 1.6, P.z + Math.sin(q) * 1.3, elementInfo[m.el].color, { vx: -Math.cos(q) * 3, vz: -Math.sin(q) * 3, life: 0.4, size: 0.13 }); } }
    }
    for (const [id, v] of this.mages) if (!sim.mages.some(m => m.id === id)) { this.scene.remove(v.root); this.mages.delete(id); }
    // 閃電預警線
    const bm = sim.mages.find(m => m.el === 'bolt' && m.cast > 0.25); this.warn.visible = !!bm; if (bm) { const lock = bm.cast > C.spells.bolt.windup - 0.35, len = sim.blockAt(bm.x, bm.z, bm.x + dirX(bm.castYaw) * 40, bm.z + dirZ(bm.castYaw) * 40, c.crouch) * 40; this.warn.position.set(bm.x, Math.max(ground(bm.x, bm.z), cy) + 0.5, bm.z); this.warn.rotation.y = bm.castYaw; this.warn.scale.set(lock ? 1.6 : 0.35 + bm.cast * 0.3, 1, len); (this.warn.material as T.MeshBasicMaterial).opacity = lock ? 0.55 + Math.sin(time * 60) * 0.3 : 0.32; }

    // 飛行物
    for (const s of sim.shots) {
      let o = this.shots.get(s.id); if (!o) { o = this.take(s); this.shots.set(s.id, o); this.scene.add(o); } const y = ground(s.x, s.z);
      if (s.kind === 'wind') {
        const m = o as T.InstancedMesh, k = Math.min(1, s.age * 2) * Math.min(1, s.life * 3) * (sim.gust?.id === s.id ? 0.85 - 0.45 * sim.gust.held / sim.windHold : 1); for (let i = 0; i < m.count; i++) { const h = i / m.count, r = (0.35 + h * h * 2.7) * k, q = i * 2.4 + time * (13 - h * 7), z = 0.12 + (i % 5) * 0.06 + h * 0.2; m.setMatrixAt(i, M4.compose(P.set(s.x + Math.cos(q) * r + Math.sin(time * 3 + h * 4) * h * 0.7, y + h * 7.5 * k, s.z + Math.sin(q) * r), this.real ? Q.setFromEuler(E.set(0, -q + 1.57, 0)) : Q.setFromEuler(E.set(q, -q, 0)), S.set(z * 2.4, z * (this.real ? 1.1 : 0.7), z))); } m.instanceMatrix.needsUpdate = true;
        if (Math.random() < 0.6) f.add(s.x, y + 0.2, s.z, 0x6b5a3c, { speed: 6, up: 3, life: 0.6, size: 0.2, spread: 2 }); shine(s.x, y + 3, s.z, 0x35d67a, 26); continue;
      }
      o.position.set(s.x, y + (s.kind === 'stone' ? 1.05 : s.kind === 'bullet' ? 2.1 : 1.7 + (s.kind === 'water' ? Math.sin(Math.min(1, s.age) * Math.PI) * 0.8 : 0)), s.z);
      if (s.kind === 'bullet') o.rotation.y = Math.atan2(s.vx, s.vz); else if (s.kind === 'stone') { o.rotation.y = Math.atan2(s.vx, s.vz); o.children[0].rotation.x += Math.hypot(s.vx, s.vz) * dt / 1.2; if (Math.random() < 0.8) f.add(s.x, y + 0.2, s.z, 0x6b5a3c, { speed: 2, up: 2, g: 4, life: 0.7, size: 0.32, spread: 1.2 }); } else { o.rotation.x += dt * 7; o.rotation.y += dt * 5; }
      if (s.kind === 'fire' || s.kind === 'reflect') { f.add(o.position.x, o.position.y, o.position.z, Math.random() < 0.5 ? 0xffa62e : 0xd92c12, { up: 0.8, life: 0.45, size: 0.3, spread: 0.6 }); shine(s.x, y + 1.7, s.z, 0xff6a22, 34); } if (s.kind === 'water') { shine(s.x, y + 1.7, s.z, 0x2f8dff, 30); if (Math.random() < 0.6) f.add(o.position.x, o.position.y, o.position.z, 0x8fd4ff, { g: 8, life: 0.5, size: 0.13, spread: 0.7 }); }
    }
    for (const [id, o] of this.shots) if (!sim.shots.some(s => s.id === id)) { this.drop(o); this.shots.delete(id); }

    // 滾石時機圈
    let rock: Shot | undefined; for (const s of sim.shots) if (s.kind === 'stone' && (c.x - s.x) * s.vx + (c.z - s.z) * s.vz > 0 && Math.hypot(c.x - s.x, c.z - s.z) < 30 && (!rock || sim.stoneCue(s) < sim.stoneCue(rock))) rock = s;
    this.cue.visible = this.lane.visible = !!rock && sim.slots > 0;
    if (rock) {
      const wait = sim.stoneCue(rock), now = wait <= 0, y = ground(rock.x, rock.z), d = Math.hypot(c.x - rock.x, c.z - rock.z); this.cue.position.set(rock.x, y + 1.2, rock.z); this.cue.scale.setScalar(now ? 2 + Math.sin(time * 40) * 0.15 : 2 + Math.min(1.2, wait) * 5);
      for (const o of this.cue.children) ((o as T.Mesh).material as T.MeshBasicMaterial).color.setHex(now ? 0xffd24a : 0xff7a2e).multiplyScalar(now ? 1.3 : 1);
      this.lane.position.set(rock.x, Math.max(y, cy) + 0.5, rock.z); this.lane.rotation.y = Math.atan2(-rock.vx, -rock.vz); this.lane.scale.set(2.2, 1, d); (this.lane.material as T.MeshBasicMaterial).color.setHex(now ? 0xffd24a : 0xff7a2e);
    }
    // 抓住的龍捲風
    const gust = sim.gust, held = gust && sim.shots.find(s => s.id === gust.id); this.grip.visible = !!held;
    if (gust && held) { const k = gust.held / sim.windHold; this.grip.position.set(held.x, ground(held.x, held.z) + 0.6, held.z); this.grip.rotation.y += dt * 1.5; this.grip.children.forEach((o, i) => { const on = i / 36 < k; ((o as T.Mesh).material as T.MeshBasicMaterial).color.setHex(on ? 0xffd24a : 0x2a8a58).multiplyScalar(on ? 1.2 : 1); o.scale.y = on ? 3 : 1; }); if (Math.random() < 0.8) { const q = Math.random(); f.add(c.x + (held.x - c.x) * q, by + 1, c.z + (held.z - c.z) * q, 0x7ff6ff, { speed: 1, life: 0.25, size: 0.18, spread: 0.5 }); } }

    // 重力網與繞圈的火球
    const hot = c.heat / 100; this.net.visible = c.net; this.net.position.set(c.x, by, c.z); this.net.rotation.y = c.aim; if (c.net) { const col = COL.setHex(sim.slots <= 0 && !sim.orb ? 0x4a5a66 : 0x7ff6ff).lerp(new T.Color(0xff3a1c), hot * hot); this.net.traverse(o => { const m = (o as T.Mesh).material as T.MeshBasicMaterial; if (m) m.color.copy(col); }); this.net.scale.setScalar(1 + Math.sin(time * 20) * 0.01); }
    const oa = sim.orbAim(); this.orb.visible = this.arrow.visible = this.ring.visible = !!oa;
    if (oa) { const y = by + 0.5; this.orb.position.set(oa.x, y, oa.z); this.orb.scale.setScalar(1 + Math.min(2, sim.orb!.turned / 6.28) * 0.35); this.orb.rotation.x += dt * 9; f.add(oa.x, y, oa.z, 0xffa62e, { up: 0.6, life: 0.4, size: 0.26, spread: 0.4 }); shine(oa.x, y, oa.z, 0xff6a22, 36); const hit = oa.grade === 'perfect', col = hit ? 0xffd24a : 0xff8a3c; this.arrow.position.set(c.x + dirX(c.aim) * 4.5, y - 0.2, c.z + dirZ(c.aim) * 4.5); this.arrow.rotation.y = c.aim; this.arrow.scale.setScalar(hit ? 1.15 : 1); for (const o of this.arrow.children) ((o as T.Mesh).material as T.MeshBasicMaterial).color.setHex(col);
      this.ring.position.set(c.x, y, c.z); this.ring.rotation.y = oa.gold; for (const o of this.ring.children) if (o.userData.gold) { o.scale.y = hit ? 5 : 1; ((o as T.Mesh).material as T.MeshBasicMaterial).color.setHex(0xffd24a).multiplyScalar(hit ? 2.4 : 1); } }
    // 塵土、排氣、受損冒煙
    const sp = Math.hypot(c.vx, c.vz); if (sp > 4 && Math.random() < sp * 0.05) f.add(c.x - c.vx * 0.2, cy + 0.2, c.z - c.vz * 0.2, 0x5f4b34, { up: 1, life: 0.9, size: 0.34, spread: 4 }); if ((this.smoke += dt * (1 + sp * 0.25)) > 0.12) { this.smoke = 0; this.car.stacks[Math.random() < 0.5 ? 0 : 1].getWorldPosition(P); f.add(P.x, P.y, P.z, 0x3a3a38, { up: 1.6, life: 1.4, size: 0.3 }); } if (c.hp < 40 && Math.random() < 0.3) f.add(c.x, by + 1.6, c.z, 0x2a2a2a, { up: 2, life: 1.3, size: 0.4, spread: 0.8 }); if (c.boost > 0 && Math.random() < 0.7) f.add(c.x, by, c.z, 0x9ff0bf, { life: 0.5, size: 0.14, spread: 3.4 });

    // 帶在身上的材料：用繩子隨便綁在車上的箱子，露出材料的顏色，車一動就晃
    const load = materials.flatMap(el => Array<number>(sim.carry[el]).fill(matColor(el))).slice(0, 6);
    for (let i = this.cargo.length; i < load.length; i++) { const g = new T.Group(), s = 0.9, box = new T.Mesh(boxGeo(s, s * 0.7, s, 0.6), lit(surf(this.tex.wood))), gem = new T.Mesh(new T.IcosahedronGeometry(s * 0.42, 0), new T.MeshBasicMaterial({ color: 0xffffff })); gem.position.y = s * 0.42; box.castShadow = true; g.add(box, gem); this.cargo[i] = g; this.car.body.add(g); }
    this.cargo.forEach((g, i) => { g.visible = i < load.length && !this.title; if (!g.visible) return; ((g.children[1] as T.Mesh).material as T.MeshBasicMaterial).color.setHex(load[i]); const v = Math.min(1, Math.abs(c.v) / 9), q = time * (17 + i * 3) + i * 2; g.position.set((i % 2 ? 1 : -1) * (1.15 + (i > 3 ? -1.1 : 0)), 1.95 + Math.abs(Math.sin(q)) * 0.3 * v, [1.6, 1.6, 0.2, 0.2, 2.6, 2.6][i]); g.rotation.set(Math.sin(q * 0.7) * 0.22 * v, i * 0.7 + Math.sin(q * 0.31) * 0.2 * v, 0.12 * v + Math.cos(q * 0.8) * 0.25 * v); });
    // 中級魔法師的護盾：半透明的殼，外面兩圈轉動的符文
    for (const m of sim.mages) {
      let o = this.shields.get(m.id); const on = m.shield && !sim.warded(m) && m.state !== 'dead' && m.state !== 'hidden' && !this.title; if (!on) { if (o) { this.scene.remove(o); this.shields.delete(m.id); } continue; }
      if (!o) { o = this.ward(elementInfo[m.el].color); this.shields.set(m.id, o); this.scene.add(o); }
      const hit = o.userData.hit = Math.max(0, (o.userData.hit ?? 0) - dt * 3), seen = sim.spots(m.x, m.z) || sim.senses(m); o.visible = seen; o.position.set(m.x, ground(m.x, m.z) + 1.7, m.z); o.scale.setScalar(1 + hit * 0.18); o.children[0].rotation.y = time * 0.4; o.children[1].rotation.y = time * 1.1; o.children[2].rotation.y = -time * 0.8; ((o.children[0] as T.Mesh).material as T.MeshBasicMaterial).opacity = 0.16 + hit * 0.6;
      // 現在撞得破：護盾褪成蒼白、忽明忽暗，符文散開發抖，像快撐不住；平常維持原本的顏色
      const open = seen && !!sim.crackable(m), col = open ? new T.Color(elementInfo[m.el].color).lerp(new T.Color(0xffffff), 0.55).getHex() : elementInfo[m.el].color; if (o.userData.open !== open) { o.userData.open = open; o.traverse(q => { if (q instanceof T.Mesh) (q.material as T.MeshBasicMaterial).color.setHex(col); }); }
      if (open) { ((o.children[0] as T.Mesh).material as T.MeshBasicMaterial).opacity = 0.07 + 0.05 * Math.sin(time * 14) + hit * 0.6; o.scale.setScalar(1.08 + 0.05 * Math.sin(time * 14)); for (const k of [1, 2]) { const g = o.children[k]; g.rotation.set((Math.random() - 0.5) * 0.16, k > 1 ? -time * 0.8 : time * 1.1, (Math.random() - 0.5) * 0.16); g.scale.setScalar(1.18 + Math.random() * 0.08); } } else for (const k of [1, 2]) { o.children[k].rotation.x = o.children[k].rotation.z = 0; o.children[k].scale.setScalar(1); } if (seen) shine(m.x, cy + 2, m.z, col, open ? 14 : 26);
    }
    for (const [id, o] of this.shields) if (!sim.mages.some(m => m.id === id)) { this.scene.remove(o); this.shields.delete(id); }
    this.drawCalled(sim, time, dt);
    // 可撿的東西
    for (const p of sim.world.pickups) {
      let o = this.picks.get(p); if (p.taken) { if (o) { this.scene.remove(o); this.picks.delete(p); } continue; }
      const small = p.kind === 'repair' || p.kind === 'cell', col = p.kind === 'repair' ? 0xff6a4a : p.kind === 'cell' ? 0x35c4d6 : matColor(p.kind);
      if (!o) { o = new T.Group(); const s = small ? 0.65 : 1.15, crate = new T.Mesh(boxGeo(s, s, s, 0.6), lit(surf(small ? this.tex.metal : this.tex.wood))), band = new T.Mesh(new T.BoxGeometry(s * 1.04, s * 0.22, s * 1.04), new T.MeshBasicMaterial({ color: col })); crate.castShadow = true; crate.add(band); const beam = new T.Mesh(new T.PlaneGeometry(small ? 0.5 : 1.3, small ? 4 : 13).translate(0, small ? 2 : 6.5, 0), new T.MeshBasicMaterial({ map: this.tex.shaft, color: col, transparent: true, opacity: small ? 0.25 : 0.5, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, blending: T.AdditiveBlending, fog: false })); beam.name = 'beam'; o.add(crate, beam); o.position.set(p.x, ground(p.x, p.z), p.z); this.picks.set(p, o); this.scene.add(o); }
      o.children[0].position.y = 0.9 + Math.sin(time * 2 + p.x) * 0.15; o.children[0].rotation.y = time; o.children[1].rotation.y = Math.atan2(this.camera.position.x - p.x, this.camera.position.z - p.z); if (!small) shine(p.x, 2, p.z, col, 14);
    }
    this.drawRaid(sim, time, shine); const alarm = (sim.hunter.hot || sim.raid.state === 'fight') && !this.title; this.edge.color.setHex(alarm ? time % 0.6 < 0.35 ? 0xff3a1c : 0x5a140a : 0x7ff6ff); // 被大巫師盯上：領地的燈圈變紅，藏不住了
    const lamp = sim.raid.on && !this.title ? 0xff4a22 : 0xffa04a; shine(home.x - 6, 6, home.z - 1, lamp, 40); if (this.ram.visible) shine(c.x + dirX(c.yaw) * 5.4, cy + 1.2, c.z + dirZ(c.yaw) * 5.4, 0xff5a1c, 16 + Math.random() * 5); shine(home.x + 6, 6, home.z - 3, lamp, 34);
    this.gateGlow.visible = sim.gateOpen; if (sim.gateOpen) shine(sim.world.gate.x, 5, sim.world.gate.z, 0xff5a22, 45);
    glows.sort((p, q) => p.d - q.d); this.lights.forEach((l, i) => { const g = glows[i]; l.intensity = g ? g.p : 0; if (g) { l.position.set(g.x, g.y, g.z); l.color.setHex(g.c); } });
    for (const b of this.beams) if ((b.t -= dt) <= 0) this.drop(b.o); else b.o.visible = Math.random() < 0.8; this.beams = this.beams.filter(b => b.t > 0);
    for (const s of this.shafts) { s.rotation.y = Math.atan2(this.camera.position.x - s.position.x, this.camera.position.z - s.position.z) * 0.6; const near = Math.min(1, Math.max(0, Math.hypot(s.position.x - c.x, s.position.z - c.z) - 7) / 12); (s.material as T.MeshBasicMaterial).opacity = s.userData.o * (0.25 + 0.75 * near); } // 光束靠近車子時變淡，不擋視線
    this.fly.forEach((q, i) => { if (Math.hypot(q.x - c.x, q.z - c.z) > 34) { const w = Math.random() * 6.28, d = 6 + Math.random() * 27; q.x = c.x + Math.cos(w) * d; q.z = c.z + Math.sin(w) * d; this.flies.setColorAt(i, zoneColor(q.x, q.z, 'accent', COL).lerp(new T.Color(0xffc84a), 0.5)); this.flies.instanceColor!.needsUpdate = true; } const w = time * 0.5 + q.s, b = 0.05 + 0.09 * Math.max(0, Math.sin(time * 1.7 + q.s * 3)), x = q.x + Math.sin(w) * 1.6, z = q.z + Math.cos(w * 0.8) * 1.6; this.flies.setMatrixAt(i, M4.compose(P.set(x, ground(x, z) + 1.6 + Math.sin(w * 1.7) * 0.9, z), Q.identity(), S.set(b, b, b))); }); this.flies.instanceMatrix.needsUpdate = true;
    this.crackle(c, dt, shine); f.update(dt, this.camera.quaternion);
    // 鏡面迷彩：先拍一張沒有車的畫面，車身再拿來當反射
    if (!paint) return; const each = this.all || this.every === 1, shadow = this.renderer.shadowMap; shadow.autoUpdate = each; if (!each) shadow.needsUpdate = this.tock++ % this.every === 0; const back = this.all ? this.reveal() : null;
    const r = this.renderer, size = r.getDrawingBufferSize(this.pixels), cloak = this.title ? 0 : c.disguise; if (cloak > 0.001) { this.behind.setSize(Math.ceil(size.x / 2), Math.ceil(size.y / 2)); this.car.root.visible = false; const due = r.shadowMap.needsUpdate; r.shadowMap.autoUpdate = r.shadowMap.needsUpdate = false; r.setRenderTarget(this.behind); r.render(this.scene, this.camera); r.setRenderTarget(null); r.shadowMap.autoUpdate = each; r.shadowMap.needsUpdate = due; this.car.root.visible = true; }
    setCloak(cloak, this.behind.texture, size.x, size.y); this.composer.render(); back?.();
  }
  /** 滑鼠游標指到地面哪裡：沿著視線一步步走，走到地面以下就停。游標很靠近魔法師時直接指向他 */
  point(sim: Sim) {
    const d = P.set(this.cursor.x / this.wide * 2 - 1, 1 - this.cursor.y / this.high * 2, 0.5).unproject(this.camera).sub(this.camera.position).normalize(), o = this.camera.position; let t = 5; for (; t < 200 && o.y + d.y * t > ground(o.x + d.x * t, o.z + d.z * t) + 1; t += 0.5); this.aimPoint.set(o.x + d.x * t, 0, o.z + d.z * t);
    if (sim.hunter.here) { const p = this.project(sim.hunter.x, ground(sim.hunter.x, sim.hunter.z) + 4, sim.hunter.z); if (p && Math.hypot(p.x - this.cursor.x, p.y - this.cursor.y) < 70) this.aimPoint.set(sim.hunter.x, 0, sim.hunter.z); }
    let best = 46; for (const m of sim.mages) { if (m.state === 'dead' || m.state === 'hidden' || sim.warded(m) || !sim.spots(m.x, m.z)) continue; const p = this.project(m.x, ground(m.x, m.z) + 1.8, m.z), l = p ? Math.hypot(p.x - this.cursor.x, p.y - this.cursor.y) : 99; if (l < best) { best = l; this.aimPoint.set(m.x, 0, m.z); } }
    return Math.atan2(sim.car.x - this.aimPoint.x, sim.car.z - this.aimPoint.z);
  }
  /** 手機沒有游標：鏡頭往瞄準的方向稍微偏過去 */
  lookAt(sim: Sim, yaw: number, foe: { x: number; z: number } | null) { if (foe) this.aimPoint.set(foe.x, 0, foe.z); else this.aimPoint.set(sim.car.x + dirX(yaw) * 20, 0, sim.car.z + dirZ(yaw) * 20); }
  /** 世界座標轉螢幕座標，在鏡頭後面就回傳 null */
  project(x: number, y: number, z: number) { P.set(x, y, z).project(this.camera); if (P.z > 1) return null; return { x: (P.x + 1) / 2 * this.wide, y: (1 - P.y) / 2 * this.high }; }
}
