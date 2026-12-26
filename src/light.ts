/** 光影：全場景共用的一段 shader。決定三件事：
 *  1. 車子看得到哪裡（掩體後面是暗的） 2. 看不到的地方變成有色的霧和剪影 3. 俯瞰時哪些樹冠要讓開 */
import * as T from 'three';
import { config as C } from './config';
import { smooth, type Sim } from './sim';
import { style } from './style';
import { detailTexture } from './realtex';
import { home, rng, type World } from './world';

/** 森林分成幾個色區，顏色在中間自然過渡。mist 是霧色，accent 是發光植物的顏色 */
export const zones = [
  { x: 0, z: 82, mist: 0x4fae5c, accent: 0xff3f9a }, { x: -40, z: 2, mist: 0x1f93a0, accent: 0x5ff0ff }, { x: -24, z: -36, mist: 0x3560e0, accent: 0x8fc4ff },
  { x: 8, z: -13, mist: 0x7450dc, accent: 0xff7ad8 }, { x: 38, z: 12, mist: 0xd08a34, accent: 0xffd05a }, { x: 32, z: -52, mist: 0xd8562c, accent: 0xffa53a },
];
/** 色區跟著地圖走：第一區是領地的綠，最後一區是石門的火紅，中間四種顏色分給彼此最遠的遭遇點，種子不同順序也不同 */
export function setZones(w: World) {
  const at: { x: number; z: number }[] = [{ x: home.x, z: home.z - 14 }, w.gate]; while (at.length < 6) { const far = (c: { x: number; z: number }) => Math.min(...at.map(q => Math.hypot(q.x - c.x, q.z - c.z))); at.push(w.camps.reduce((a, b) => far(b) > far(a) ? b : a)); }
  const R = rng(w.seed + 5), rest = at.slice(2).map(q => ({ q, k: R() })).sort((a, b) => a.k - b.k).map(o => o.q); [at[0], ...rest, at[1]].forEach((q, i) => { zones[i].x = q.x; zones[i].z = q.z; U.uZone.value[i].set(q.x, q.z); });
}
export function zoneColor(x: number, z: number, key: 'mist' | 'accent', out = new T.Color()) {
  let sum = 0; const c = new T.Color(); out.setRGB(0, 0, 0); for (const q of zones) { const w = 1 / ((x - q.x) ** 2 + (z - q.z) ** 2 + 130) ** 2; sum += w; c.setHex(q[key]); out.r += c.r * w; out.g += c.g * w; out.b += c.b * w; } return out.multiplyScalar(1 / sum);
}
const mistOf = (real: boolean) => zones.map(z => { const c = new T.Color(z.mist); if (real) { const l = c.r * 0.25 + c.g * 0.6 + c.b * 0.15; c.lerp(new T.Color(l * 0.9, l, l * 1.02), 0.42); } return c; }), mists = { pixel: mistOf(false), real: mistOf(true) }; // 寫實版的霧收斂一點，比較像真的空氣
const BINS = 720, blocks = new Float32Array(BINS), blockTex = new T.DataTexture(blocks, BINS, 1, T.RedFormat, T.FloatType); blockTex.wrapS = T.RepeatWrapping;
const U = {
  uCamW: { value: new T.Matrix4() }, uCar: { value: new T.Vector4() }, uSight: { value: new T.Vector4() }, uClear: { value: 0 }, uTime: { value: 0 }, uBlock: { value: blockTex as T.Texture },
  uBehind: { value: null as T.Texture | null }, uRes: { value: new T.Vector2(1, 1) }, uCloak: { value: 0 }, uDread: { value: 0 },
  uZone: { value: zones.map(z => new T.Vector2(z.x, z.z)) }, uMist: { value: mists.pixel },
};
let detail: T.Texture | null = null;
/** 鏡面數位迷彩：把車後面的景色折射到車身上，切成小方格，邊緣反光，再掃過一條條閃光。cloak 是展開程度 0 到 1 */
export function setCloak(cloak: number, behind: T.Texture, w: number, h: number) { U.uCloak.value = cloak; U.uBehind.value = behind; U.uRes.value.set(w, h); }
/** 發光植物：大巫師靠近時一盞一盞熄掉 */
export function dimming<M extends T.Material>(m: M) { m.onBeforeCompile = s => { s.uniforms.uDread = U.uDread; s.vertexShader = 'uniform float uDread;\n' + s.vertexShader.replace('#include <color_vertex>', `#include <color_vertex>
  { float ph = fract(sin(dot(floor(instanceMatrix[3].xz / 3.), vec2(12.99, 78.23))) * 43758.5) * .75; vColor *= 1. - .96 * smoothstep(ph, ph + .2, uDread); }`); }; return m; }
const CLOAK = `
        if (uCloak > .001) {
          vec3 cn = normalize(normal); float px = uRes.y / 120.; vec2 cell = floor(gl_FragCoord.xy / px); float id = h2(cell), blink = h2(cell + floor(uTime * 5. + id * 7.) * 3.1);
          vec2 bend = cn.xy * .045 + (vec2(h2(floor(cell / 3.)), h2(floor(cell / 3.) + 9.)) - .5) * .03; // 每塊方格折射的方向差一點，像拼起來的鏡面
          vec3 seen = texture2D(uBehind, clamp(gl_FragCoord.xy / uRes + bend, .002, .998)).rgb; seen *= .8 + .4 * step(.5, h2(floor(cell / 2.) + 4.));
          float edge = pow(1. - abs(dot(cn, normalize(vViewPosition))), 2.2), across = vWp.y * .5 + (vWp.x - vWp.z) * .22;
          float sweep = pow(fract(across * .55 - uTime * .42), 22.) + .6 * pow(fract(across * .9 + uTime * .23 + .4), 40.), lines = step(.82, fract(vWp.y * 7. - uTime * .8));
          vec3 mirror = seen * (1. + edge * .9) + vec3(.35, .85, 1.) * (edge * .1 + sweep * (.6 + .7 * lines) + step(.985, blink) * .45);
          outgoingLight = mix(outgoingLight, mirror, smoothstep(id * .8, id * .8 + .2, uCloak)); // 一格一格翻過去
          outgoingLight += vec3(.4, .95, 1.) * (1. - abs(uCloak * 2. - 1.)) * step(.9, blink) * .8;
        }`;
const VARY = 'varying vec3 vWp; varying vec3 vMist; varying float vUp;\n';
/** leaf：樹冠，整片讓開。keep：高度在這以下永遠畫出來（掩體的根部）。ground：地面，霧最濃 */
/** mud：車子。越靠近地面泥巴越厚，也會用到鏡面數位迷彩 */
/** near：房子，只有真的擋到車子旁邊時才讓開 */
/** trunk：樹幹，永遠留著，擋到車子也不讓開。flat：草和蕨，不分正反面 */
export interface Look { trunk?: boolean; near?: boolean; flat?: boolean; leaf?: boolean; keep?: number; ground?: boolean; mud?: boolean }
export function lit<M extends T.Material>(m: M, look: Look = {}) {
  const real = style.real, fine = real && look.ground && !look.flat, mud = real && look.mud;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U); if (fine) s.uniforms.uDetail = { value: detail ??= detailTexture() };
    s.vertexShader = VARY + 'uniform mat4 uCamW; uniform vec2 uZone[6]; uniform vec3 uMist[6];\n' + s.vertexShader.replace('#include <fog_vertex>', `
      vWp = (uCamW * mvPosition).xyz; vUp = 0.;
      #ifdef USE_INSTANCING
        vUp = vWp.y - instanceMatrix[3].y;
      #endif
      vec3 zc = vec3(0.); float zs = 0.; for (int i = 0; i < 6; i++) { vec2 d = vWp.xz - uZone[i]; float w = 1. / pow(dot(d, d) + 130., 2.); zc += uMist[i] * w; zs += w; } vMist = zc / zs;`);
    s.fragmentShader = VARY + (fine ? 'uniform sampler2D uDetail;\n' : '') + `uniform float uDread; uniform mat4 uCamW; uniform vec4 uCar, uSight; uniform float uClear, uTime; uniform sampler2D uBlock;
      ${look.mud ? 'uniform sampler2D uBehind; uniform vec2 uRes; uniform float uCloak;' : ''}
      float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
      float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      // 車子看不看得到這一點：先看距離和車燈方向，再看中間有沒有掩體。uCar = 車的 x、地面高、z、準星角度
      float sight() {
        vec2 d = vWp.xz - uCar.xz; float l = length(d), a = atan(-d.x, -d.y), off = abs(mod(a - uCar.w + 9.42478, 6.28319) - 3.14159);
        float reach = mix(uSight.y, uSight.x, smoothstep(uSight.z * .75, uSight.z * 1.35, off)), open = 0.;
        for (int i = -2; i <= 2; i++) open += smoothstep(1.2, -.4, l - texture2D(uBlock, vec2(a / 6.28319 + float(i) * .0022, .5)).r);
        return smoothstep(reach, reach * .62, l) * mix(1., open * .2, smoothstep(2., 4., l));
      }
    ` + s.fragmentShader.replace('void main() {', `void main() { float rim = 0.;
      ${look.leaf || look.keep ? `{ // 這個像素蓋住了地面哪一點？蓋到車子附近就讓開，但掩體的根部一定留著
        vec3 eye = uCamW[3].xyz, ray = vWp - eye; vec2 over = eye.xz + ray.xz * ((uCar.y - eye.y) / min(ray.y, -.01)) - uCar.xz;
        float cut = uClear * smoothstep(${look.near ? '11., 7.' : '25., 19.'}, length(over)) ${look.leaf ? '' : `* smoothstep(${look.keep!.toFixed(1)}, ${(look.keep! * (real ? 1.18 : 1.55)).toFixed(1)}, vUp)`};
        rim = ${look.leaf ? '0.' : `uClear * smoothstep(${look.near ? '10.5, 6.5' : '24., 18.'}, length(over)) * smoothstep(${(look.keep! * 1.1).toFixed(1)}, ${(look.keep! * 1.45).toFixed(1)}, vUp) * .18`}; // 切口描亮邊
        ${real ? 'float dz = fract(52.9829 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))));' : 'vec2 g = mod(floor(gl_FragCoord.xy), 4.); float dz = fract((g.x * 4. + g.y * 7. + g.x * g.y * 3.) / 16.);'} if (cut > .02 && cut * 1.02 > dz) discard;
      }` : ''}`)
      .replace('#include <normal_fragment_begin>', (look.leaf && !look.near) || look.flat ? 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;' : '#include <normal_fragment_begin>')
      .replace('#include <map_fragment>', '#include <map_fragment>' + (fine ? `
        float dt = texture2D(uDetail, vWp.xz * .34).r * .6 + texture2D(uDetail, vWp.zx * .09 + .3).r * .4; diffuseColor.rgb *= .25 + dt * 1.6;
        // 泥土路上的積水：暗、平滑、會反光
        float wet = smoothstep(.56, .7, n2(vWp.xz * .27 + 7.) * .7 + n2(vWp.xz * .9) * .3) * smoothstep(.0, .02, diffuseColor.r - diffuseColor.g); diffuseColor.rgb *= 1. - .6 * wet;` : mud ? '\n float md = smoothstep(2.7, .1, vWp.y - uCar.y + n2(vMapUv * 7.) * 1.5 - .5) * .8; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.085, .062, .04) * (.7 + n2(vMapUv * 40.) * .6), md);' : ''))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>' + (fine ? '\n roughnessFactor = mix(.95, .17, wet);' : mud ? '\n roughnessFactor = mix(roughnessFactor, .97, md);' : ''))
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>' + (mud ? '\n metalnessFactor *= 1. - md;' : ''))
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>' + (fine ? `
        { float ex = .06, hx = texture2D(uDetail, (vWp.xz + vec2(ex, 0.)) * .34).r - texture2D(uDetail, (vWp.xz - vec2(ex, 0.)) * .34).r, hz = texture2D(uDetail, (vWp.xz + vec2(0., ex)) * .34).r - texture2D(uDetail, (vWp.xz - vec2(0., ex)) * .34).r;
          normal = normalize(normal - (viewMatrix * vec4(hx, 0., hz, 0.)).xyz * 1.1 * (1. - wet)); }` : ''))
      .replace('#include <opaque_fragment>', `
        ${real ? `outgoingLight = min(outgoingLight, vec3(${fine ? 'mix(.6, .2, wet)' : look.ground ? '.6' : '1.5'}));` : ''} float see = sight(), lum = dot(outgoingLight, vec3(.3, .55, .15));
        vec3 shade = vMist * (lum * ${look.ground ? '2.1 + .035' : look.keep || look.trunk || look.near ? '2.4 + .03' : '1.15 + .006'}); // 看不到的地方：只剩霧色的明暗
        outgoingLight = mix(shade, outgoingLight * mix(vec3(1.), vMist * 2.6 + .25, .3) * 1.75, see) + vMist * rim * .9;
        // 谷底積霧，會慢慢飄
        float fogN = n2(vWp.xz * .11 + uTime * .12) * .65 + n2(vWp.xz * .31 - uTime * .17) * .35, low = smoothstep(1.6, -3.2, vWp.y);
        outgoingLight = mix(outgoingLight, vMist * .62, clamp(low * smoothstep(.25 - .2 * uDread, .8 - .2 * uDread, fogN) * mix(.85, .2, see), 0., 1.));
        outgoingLight = mix(outgoingLight, vec3(.62, .8, 1.) * (dot(outgoingLight, vec3(.3, .55, .15)) * .8 + .012), uDread * .72); // 大巫師來了：顏色褪掉、變冷${look.mud ? CLOAK : ''}
        #include <opaque_fragment>`).replace('#include <fog_fragment>', '');
  };
  const key = 'lit' + JSON.stringify(look) + real; m.customProgramCacheKey = () => key; return m;
}
/** 每一格更新一次：把掩體投影成「每個方向能看多遠」的一圈數字 */
export function updateSight(sim: Sim, cam: T.PerspectiveCamera, carY: number, time: number, title: boolean, real: boolean) {
  U.uMist.value = real ? mists.real : mists.pixel;
  const c = sim.car, V = C.vision; blocks.fill(999);
  for (const o of sim.world.obstacles) {
    if (o.kind === 'low' || o.kind === 'log') continue; const dx = o.x - c.x, dz = o.z - c.z, d = Math.hypot(dx, dz); if (d > V.lamp + 4 || d < o.r) continue;
    const mid = Math.atan2(-dx, -dz), half = Math.asin(Math.min(1, o.r / d)), n = Math.ceil(half / (Math.PI * 2) * BINS), b = Math.round(mid / (Math.PI * 2) * BINS);
    for (let i = -n; i <= n; i++) { const k = ((b + i) % BINS + BINS) % BINS; blocks[k] = Math.min(blocks[k], d + o.r * 0.9); } // 掩體本身要亮，後面才暗
  }
  blockTex.needsUpdate = true; U.uCamW.value.copy(cam.matrixWorld); U.uCar.value.set(c.x, carY, c.z, c.aim); U.uTime.value = time; U.uClear.value = title ? 0 : 1;
  const k = smooth(sim.dim); U.uSight.value.set(title ? 40 : V.around + (V.crouch - V.around) * k, title ? 40 : V.lamp + (V.crouch - V.lamp) * k, V.halfAngle, 0); if (!title) { U.uSight.value.x *= sim.haze; U.uSight.value.y *= sim.haze; } U.uDread.value = title ? 0 : sim.hunter.dread;
}
