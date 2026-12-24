/** 環境光遮蔽：從畫面深度推算哪裡是縫隙、角落、東西和地面的接觸處，把那裡壓暗。寫實版專用。 */
import * as T from 'three';
import { FullScreenQuad, Pass } from 'three/examples/jsm/postprocessing/Pass.js';

const vertexShader = 'varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
export class OcclusionPass extends Pass {
  private half = new T.WebGLRenderTarget(1, 1, { type: T.UnsignedByteType, depthBuffer: false });
  private find = new T.ShaderMaterial({
    uniforms: { tDepth: { value: null }, uInv: { value: new T.Matrix4() }, uProj: { value: new T.Matrix4() }, uSize: { value: new T.Vector2() } }, vertexShader, depthTest: false, depthWrite: false,
    fragmentShader: `varying vec2 u; uniform sampler2D tDepth; uniform mat4 uInv, uProj; uniform vec2 uSize;
      vec3 at(vec2 p) { vec4 q = uInv * vec4(vec3(p, texture2D(tDepth, p).r) * 2. - 1., 1.); return q.xyz / q.w; }
      void main() {
        vec3 p = at(u); vec2 e = 1. / uSize; vec3 r = at(u + vec2(e.x, 0.)) - p, l = p - at(u - vec2(e.x, 0.)), t = at(u + vec2(0., e.y)) - p, b = p - at(u - vec2(0., e.y));
        vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b)); // 取比較平順的那一側，邊緣才不會算錯
        float turn = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, dark = 0.;
        vec2 span = vec2(uProj[0][0], uProj[1][1]) * .5 / -p.z;
        for (int i = 0; i < 12; i++) { float k = (float(i) + .5) / 12., a = turn + float(i) * 2.39996, far = i < 6 ? .9 : 2.4; vec3 v = at(u + vec2(cos(a), sin(a)) * sqrt(k) * far * span) - p; float d = length(v); dark += max(0., dot(n, v) / (d + .001) - .12) * smoothstep(far * 1.6, far * .4, d); }
        gl_FragColor = vec4(vec3(clamp(1. - dark / 12. * 2.6, 0., 1.)), 1.);
      }` });
  private blend = new T.ShaderMaterial({
    uniforms: { tDiffuse: { value: null }, tAo: { value: this.half.texture }, uSize: { value: new T.Vector2() } }, vertexShader, depthTest: false, depthWrite: false,
    fragmentShader: `varying vec2 u; uniform sampler2D tDiffuse, tAo; uniform vec2 uSize;
      void main() { float a = 0.; for (int x = 0; x < 4; x++) for (int y = 0; y < 4; y++) a += texture2D(tAo, u + (vec2(float(x), float(y)) - 1.5) / uSize).r; vec4 c = texture2D(tDiffuse, u);
        float lum = dot(c.rgb, vec3(.3, .6, .1)); gl_FragColor = vec4(c.rgb * mix(1., a / 16., .92 - .7 * smoothstep(.7, 1.6, lum)), c.a); } // 發光的東西不壓暗` });
  private quad = new FullScreenQuad();
  constructor(private camera: T.PerspectiveCamera) { super(); }
  dispose() { this.half.dispose(); this.find.dispose(); this.blend.dispose(); this.quad.dispose(); }
  setSize(w: number, h: number) { const a = Math.ceil(w / 2), b = Math.ceil(h / 2); this.half.setSize(a, b); (this.find.uniforms.uSize.value as T.Vector2).set(a, b); (this.blend.uniforms.uSize.value as T.Vector2).set(a, b); }
  render(renderer: T.WebGLRenderer, write: T.WebGLRenderTarget, read: T.WebGLRenderTarget) {
    this.find.uniforms.tDepth.value = read.depthTexture; (this.find.uniforms.uInv.value as T.Matrix4).copy(this.camera.projectionMatrixInverse); (this.find.uniforms.uProj.value as T.Matrix4).copy(this.camera.projectionMatrix);
    this.quad.material = this.find; renderer.setRenderTarget(this.half); this.quad.render(renderer);
    this.blend.uniforms.tDiffuse.value = read.texture; this.quad.material = this.blend; renderer.setRenderTarget(this.renderToScreen ? null : write); this.quad.render(renderer);
  }
}
