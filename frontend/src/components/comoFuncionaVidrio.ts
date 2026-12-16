/**
 * Los paneles de vidrio de «¿Cómo funciona?».
 *
 * Cada panel es una lámina curva adentro de la escena: dobla la luz en el
 * borde, desenfoca apenas lo que tiene detrás y lleva el contenido (dibujado
 * en un canvas) encima. Como viven en el espacio, unos quedan detrás de la
 * persona y otros adelante.
 */
import * as THREE from "three";

const ESCALA = 2.4;
const MARGEN = 70;

const VERT = `
uniform vec2 tam; uniform float curva; varying vec2 p;
void main(){ p = position.xy; vec3 q = position; q.z += curva * q.x * q.x / tam.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`;
const FRAG = `
precision highp float;
uniform sampler2D fondo, cont; uniform vec2 tam, res; uniform float radio, op, niebla; varying vec2 p;
float caja(vec2 q, float r){ vec2 d = abs(q) - tam*.5 + r; return length(max(d,0.)) + min(max(d.x,d.y),0.) - r; }
vec3 mira(vec2 u, float l){
  vec2 e = exp2(l)*.75/res*2.; vec3 s = textureLod(fondo,u,l).rgb*2.;
  s += textureLod(fondo,u+vec2(e.x,e.y),l).rgb + textureLod(fondo,u+vec2(-e.x,e.y),l).rgb + textureLod(fondo,u+vec2(e.x,-e.y),l).rgb + textureLod(fondo,u-e,l).rgb;
  return s/6.;
}
void main(){
  float sd = caja(p, radio), aa = fwidth(sd);
  float ad = smoothstep(aa, -aa, sd), so = exp(-max(caja(p+vec2(0.,20.), radio)+14., 0.)/30.)*.36;
  vec2 hb = tam*.5 + 70. - abs(p); so *= smoothstep(0., 42., min(hb.x, hb.y)); // se apaga antes de que termine la lámina (MARGEN)
  if (ad < .001) { if (so*op < .004) discard; gl_FragColor = vec4(.035,.016,.006, so*op); return; }
  vec2 g = vec2(dFdx(sd), dFdy(sd)); g /= max(length(g), 1e-5);
  float canto = smoothstep(-30., 0., sd), dobla = canto*canto*.045;
  vec2 u = gl_FragCoord.xy/res, as = vec2(res.y/res.x, 1.);
  vec3 c; c.r = mira(u - g*as*dobla*1.18, niebla).r; c.g = mira(u - g*as*dobla, niebla).g; c.b = mira(u - g*as*dobla*.82, niebla).b;
  vec2 n = p/tam;
  c = c*.70 + vec3(.012,.010,.009);
  c += vec3(1.)*(.10*smoothstep(.75,-.45, n.x - n.y*1.2 + .35) + .05*canto);
  float reflejo = smoothstep(.10,.0, abs(n.x + n.y*.55 + .18)) * .05; c += reflejo;
  vec2 nr = normalize(p/tam + 1e-4); float luz = .28 + .72*pow(abs(dot(nr, normalize(vec2(-.75,.66)))), 1.6);
  /* El filo: una línea fina, más clara donde pega la luz (como los botones del sitio). */
  float fino = max(.5, aa*.55); c += vec3(1.)*luz*(.46*smoothstep(fino+aa, fino*.3, abs(sd+fino+aa*.5)) + .07*smoothstep(9.,0.,abs(sd+3.)));
  vec4 t = texture2D(cont, n + .5); c = mix(c, t.rgb, t.a*ad);
  gl_FragColor = vec4(c, max(ad, so)*op);
  #include <colorspace_fragment>
}`;

export type Panel = THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
type Pluma = CanvasRenderingContext2D;

export function crearPanel(w: number, h: number, pintar: (x: Pluma, w: number, h: number) => void, comun: { fondo: THREE.IUniform; res: THREE.IUniform }, o: { radio?: number; curva?: number; niebla?: number } = {}): Panel {
  const c = document.createElement("canvas"); c.width = Math.round(w * ESCALA); c.height = Math.round(h * ESCALA);
  const x = c.getContext("2d")!; x.scale(ESCALA, ESCALA); pintar(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const mat = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { ...comun, cont: { value: t }, tam: { value: new THREE.Vector2(w, h) }, radio: { value: o.radio ?? 30 }, curva: { value: o.curva ?? 0.06 }, op: { value: 1 }, niebla: { value: o.niebla ?? 2.6 } },
  });
  const m: Panel = new THREE.Mesh(new THREE.PlaneGeometry(w + MARGEN * 2, h + MARGEN * 2, 28, 1), mat);
  m.frustumCulled = false; m.visible = false; return m;
}
export function soltarPanel(m: Panel) { (m.material.uniforms.cont.value as THREE.Texture).dispose(); m.geometry.dispose(); m.material.dispose(); }

/* ── Lo que se dibuja adentro ── */

const LIMA = "#D6F951";
export function imagen(src: string) {
  return new Promise<HTMLImageElement>((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = src; });
}
const letra = (x: Pluma, t: string, px: number, py: number, tam: number, peso = 500, color = "#fff", al: CanvasTextAlign = "left") => {
  x.font = `${peso} ${tam}px Outfit, sans-serif`; x.fillStyle = color; x.textAlign = al; x.textBaseline = "alphabetic"; x.letterSpacing = `${(-0.02 * tam).toFixed(2)}px`;
  x.shadowColor = "rgba(40,20,5,.35)"; x.shadowBlur = 8 * ESCALA; x.fillText(t, px, py); x.shadowColor = "transparent"; x.shadowBlur = 0;
};
const caja = (x: Pluma, a: number, b: number, w: number, h: number, r: number) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
function cubrir(x: Pluma, im: HTMLImageElement, a: number, b: number, w: number, h: number, r: number) {
  x.save(); caja(x, a, b, w, h, r); x.clip(); const e = Math.max(w / im.width, h / im.height), iw = im.width * e, ih = im.height * e;
  x.drawImage(im, a + w / 2 - iw / 2, b + h / 2 - ih / 2, iw, ih); x.restore();
}
const TIKTOK = "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z";
const CORAZON = "M11.993 5.136c-2-2.338-5.333-2.966-7.838-.826s-2.858 5.719-.89 8.25c1.635 2.105 6.585 6.544 8.207 7.98.182.162.272.242.378.274a.5.5 0 0 0 .286 0c.106-.032.197-.112.378-.273 1.623-1.437 6.573-5.876 8.208-7.98 1.967-2.532 1.658-6.133-.89-8.251-2.549-2.118-5.84-1.512-7.839.826";

/** El logo de una app, en blanco, sobre una gota de vidrio. */
function gota(x: Pluma, a: number, b: number, t: number, que: "instagram" | "tiktok" | "corazon" | HTMLImageElement) {
  caja(x, a, b, t, t, t * 0.3); const g = x.createLinearGradient(a, b, a + t, b + t); g.addColorStop(0, "rgba(255,255,255,.42)"); g.addColorStop(0.5, "rgba(255,255,255,.10)"); g.addColorStop(1, "rgba(255,255,255,.26)");
  x.fillStyle = g; x.fill(); x.strokeStyle = "rgba(255,255,255,.34)"; x.lineWidth = 0.7; x.stroke();
  const n = t * 0.54, o = (t - n) / 2; x.save(); x.translate(a + o, b + o);
  if (que === "instagram") { x.strokeStyle = "#fff"; x.lineWidth = n * 0.095; caja(x, n * 0.05, n * 0.05, n * 0.9, n * 0.9, n * 0.27); x.stroke(); x.beginPath(); x.arc(n / 2, n / 2, n * 0.21, 0, 7); x.stroke(); x.beginPath(); x.arc(n * 0.745, n * 0.255, n * 0.058, 0, 7); x.fillStyle = "#fff"; x.fill(); }
  else if (que === "tiktok") { x.scale(n / 24, n / 24); x.fillStyle = "#fff"; x.fill(new Path2D(TIKTOK)); }
  else if (que === "corazon") { x.scale(n / 24, n / 24); x.fillStyle = LIMA; x.fill(new Path2D(CORAZON)); }
  else { const c = document.createElement("canvas"), k = 220; c.width = c.height = k; const y = c.getContext("2d")!, e = Math.min(k / que.width, k / que.height); y.drawImage(que, (k - que.width * e) / 2, (k - que.height * e) / 2, que.width * e, que.height * e); y.globalCompositeOperation = "source-in"; y.fillStyle = "#fff"; y.fillRect(0, 0, k, k); x.drawImage(c, -n * 0.06, -n * 0.06, n * 1.12, n * 1.12); }
  x.restore();
}

export const dibujos = {
  logo: (im: HTMLImageElement) => (x: Pluma, w: number, h: number) => { const n = w * 0.56, e = Math.min(n / im.width, n / im.height); x.drawImage(im, (w - im.width * e) / 2, (h - im.height * e) / 2, im.width * e, im.height * e); },
  paleta: (t: string) => (x: Pluma, w: number, h: number) => {
    letra(x, t, 20, 34, 16, 500);
    ["#F4EBDD", "#D9BD97", "#8FB4DA", "#B4693E", "#2A2826"].forEach((c, i) => { const a = 20 + i * ((w - 40 + 8) / 5), q = (w - 40 + 8) / 5 - 8; caja(x, a, 50, q, h - 70, 16); x.fillStyle = c; x.fill(); x.strokeStyle = "rgba(255,255,255,.22)"; x.lineWidth = 0.7; x.stroke(); });
  },
  /** La principal (con serif) y la secundaria. */
  tipo: (t: string, una: string, otra: string) => (x: Pluma, w: number, h: number) => {
    letra(x, t, 20, 34, 16, 500);
    const m = w * 0.56; x.fillStyle = "#fff"; x.textAlign = "left"; x.letterSpacing = "-2px"; x.font = "400 84px 'Playfair CF', Georgia, serif"; x.fillText("Aa", 18, h - 50);
    x.letterSpacing = "-1px"; x.font = "500 46px Outfit, sans-serif"; x.fillText("Aa", m + 16, h - 50);
    x.fillStyle = "rgba(255,255,255,.3)"; x.fillRect(m, 56, 0.8, h - 78);
    letra(x, una, 20, h - 22, 14, 400, "rgba(255,255,255,.86)"); letra(x, otra, m + 17, h - 22, 14, 400, "rgba(255,255,255,.86)");
  },
  foto: (im: HTMLImageElement, pie?: string) => (x: Pluma, w: number, h: number) => { const p = pie ? 40 : 9; cubrir(x, im, 9, 9, w - 18, h - 9 - p, 22); if (pie) letra(x, pie, 20, h - 14, 15.5, 500); },
  /** Un posteo de la competencia, con la marca de lo que se miró y qué se aprendió. */
  rival: (im: HTMLImageElement, que: string, dato: string, focos: [number, number, number, number][]) => (x: Pluma, w: number, h: number) => {
    letra(x, que, 18, 32, 16, 500);
    const a = 9, b = 46, iw = w - 18, ih = h - b - 46; cubrir(x, im, a, b, iw, ih, 18);
    x.strokeStyle = LIMA; x.lineWidth = 2.2; x.lineCap = "round"; x.shadowColor = "rgba(20,20,10,.4)"; x.shadowBlur = 5 * ESCALA; x.beginPath();
    focos.forEach((foco) => {
      const [fx, fy, fw, fh] = [a + foco[0] * iw, b + foco[1] * ih, foco[2] * iw, foco[3] * ih], r = Math.min(9, fh * 0.26), l = Math.min(10, fh * 0.14 + 2);
    ([[fx, fy, 1, 1], [fx + fw, fy, -1, 1], [fx + fw, fy + fh, -1, -1], [fx, fy + fh, 1, -1]] as const).forEach(([cx, cy, sx, sy]) => { x.moveTo(cx, cy + sy * (r + l)); x.lineTo(cx, cy + sy * r); x.quadraticCurveTo(cx, cy, cx + sx * r, cy); x.lineTo(cx + sx * (r + Math.max(l, 7)), cy); });
    });
    x.stroke(); x.shadowColor = "transparent"; x.shadowBlur = 0;
    x.beginPath(); x.arc(23, h - 23, 4, 0, 7); x.fillStyle = LIMA; x.fill(); letra(x, dato, 34, h - 18, 14.5, 400);
  },
  campania: (t: string, s: string, meta: HTMLImageElement) => (x: Pluma, w: number, h: number) => {
    gota(x, 22, 22, 58, meta); letra(x, s, 96, 46, 15, 400, "rgba(255,255,255,.82)"); letra(x, t, 96, 72, 23, 500);
    const v = [0.3, 0.42, 0.36, 0.55, 0.5, 0.7, 0.64, 0.86, 1], a = 24, b = h - 22, q = (w - 48) / v.length;
    v.forEach((k, i) => { const al = k * (h - 124); caja(x, a + i * q, b - al, q - 7, al, 6); x.fillStyle = i === v.length - 1 ? LIMA : "rgba(255,255,255,.42)"; x.fill(); });
  },
  reels: (t: string, dias: string) => (x: Pluma, w: number, h: number) => {
    gota(x, 22, 22, 54, "instagram"); gota(x, 84, 22, 54, "tiktok"); letra(x, t, 24, 116, 25, 500);
    [...dias].forEach((d, i) => { const q = (w - 48) / 7, cx = 24 + q * i + q / 2 - 3, cy = h - 34, on = i < 5; x.beginPath(); x.arc(cx, cy, 15, 0, 7); x.fillStyle = on ? LIMA : "rgba(255,255,255,.14)"; x.fill(); if (!on) { x.strokeStyle = "rgba(255,255,255,.32)"; x.lineWidth = 0.8; x.stroke(); } x.font = "600 13px Outfit, sans-serif"; x.letterSpacing = "0px"; x.textAlign = "center"; x.fillStyle = on ? "#0D1522" : "#fff"; x.fillText(d, cx, cy + 4.6); });
  },
  gusta: (n: string, s: string) => (x: Pluma, w: number, h: number) => { gota(x, 22, 22, 46, "corazon"); letra(x, n, 20, h - 52, 62, 300); letra(x, s, 22, h - 24, 18, 400, "rgba(255,255,255,.9)"); },
  venta: (t: string, s: string, tn: HTMLImageElement) => (x: Pluma, _w: number, h: number) => { gota(x, 20, (h - 56) / 2, 56, tn); letra(x, t, 92, h / 2 - 2, 23, 500); letra(x, s, 92, h / 2 + 22, 15.5, 400, "rgba(255,255,255,.85)"); },
  mejor: (t: string, s: string) => (x: Pluma, w: number, h: number) => {
    letra(x, t, 22, 40, 20, 500); const v = [0.12, 0.2, 0.16, 0.34, 0.3, 0.52, 0.6, 0.94], a = 22, b = h - 62, al = h - 130, q = (w - 50) / (v.length - 1);
    x.beginPath(); v.forEach((k, i) => { const px = a + i * q, py = b - k * al; if (!i) x.moveTo(px, py); else { const ax = a + (i - 0.5) * q; x.bezierCurveTo(ax, b - v[i - 1] * al, ax, py, px, py); } });
    x.strokeStyle = LIMA; x.lineWidth = 4; x.lineCap = "round"; x.stroke(); x.lineTo(a + q * (v.length - 1), b); x.lineTo(a, b); const g = x.createLinearGradient(0, b - al, 0, b); g.addColorStop(0, "rgba(214,249,81,.38)"); g.addColorStop(1, "rgba(214,249,81,0)"); x.fillStyle = g; x.fill();
    x.beginPath(); x.arc(a + q * (v.length - 1), b - v[v.length - 1] * al, 6.5, 0, 7); x.fillStyle = "#fff"; x.fill(); letra(x, s, 22, h - 24, 16, 400);
  },
};
