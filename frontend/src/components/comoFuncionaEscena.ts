/**
 * El espacio de «¿Cómo funciona?» (lo usa ComoFunciona.tsx).
 *
 * El fondo es una película de dos tomas sin cortes adentro del loft; el scroll
 * elige el segundo (ver comoFuncionaRecorrido.ts). Encima van los vidrios, en
 * 3D y con la misma cámara con la que se filmó: quedan apoyados en el lugar y
 * doblan la luz de lo que tienen atrás. El chat es HTML y se proyecta sobre la
 * pantalla del celular, que está seguida cuadro a cuadro.
 *
 * Todo se mide contra el cuadro de 16:9. La pantalla recorta ese cuadro; en el
 * celular se ve una franja de 9:16 que la sigue a ella.
 */
import * as THREE from "three";
import { ELLA_X, TOMA1, TRAMOS, curva, limitar, paneo, ritmo, segundo, suave } from "./comoFuncionaRecorrido";
import { CELULAR, ELLA, camaraEn } from "./comoFuncionaCamara";
import { LLEGA, SALE } from "./comoFuncionaPantalla";
import { crearPanel, dibujos, imagen, soltarPanel, type Panel } from "./comoFuncionaVidrio";
import { crearTramo, nivelInicial, type Nivel } from "./comoFuncionaTramo";

const DIR = "/como-funciona/";
const REF = 16 / 9, FRANJA = 608 / 1920;

/**
 * Dónde va cada panel: x, y en la pantalla (-1…1), distancia (1 = la de ella o
 * la del celular), hacia qué lado mira (giro en grados) y tamaño.
 */
type Lugar = [x: number, y: number, f: number, giro: number, tam: number];
const INCLINA = { C: 9, F: 21 };
const ESTILO: Record<"ancho" | "alto", (Lugar | null)[]> = {
  // paleta, tipografía, producto ×3, competencia ×3
  ancho: [[-0.72, 0.2, 0.86, 24, 0.96], [-0.36, 0.22, 1.08, 20, 0.9], [-0.78, -0.42, 0.72, 28, 1], [-0.53, -0.28, 0.88, 22, 0.94], [-0.29, -0.42, 1.06, 18, 0.96], [0.27, -0.14, 1.12, -20, 1], [0.505, -0.2, 0.92, -25, 1], [0.79, -0.22, 0.76, -30, 1.02]],
  alto: [[-0.53, 0.42, 0.9, 16, 0.58], null, null, null, [-0.6, -0.2, 0.92, 16, 0.78], null, [0.6, 0.02, 0.9, -18, 0.72], null],
};
const LOGROS: Record<"ancho" | "alto", (Lugar | null)[]> = {
  // campaña, reels, me gusta, venta, mejor anuncio. Sólo una punta queda tapada.
  ancho: [[0.7, 0.46, 1.1, -20, 0.86], [0.02, 0.33, 1.12, 12, 0.86], [0.68, -0.26, 0.76, -24, 0.84], [0.11, -0.36, 0.95, 8, 0.94], [0.25, 0.72, 1.16, 4, 0.76]],
  alto: [[-0.52, 0.63, 1.05, 10, 0.47], null, [0.62, 0.1, 0.7, -18, 0.5], [-0.55, -0.13, 0.95, 8, 0.5], null],
};

/** En qué segundo de la toma entra cada uno: primero se publica, después llegan los resultados. */
const LLEGADA = { ancho: [3.2, 2.2, 4.2, 5.2, 6.2], alto: [5, 2.2, 2.4, 3.8, 6.2] };

/** Qué se miró de cada posteo de la competencia (x, y, ancho, alto; 0–1). */
const FOCO: [number, number, number, number][][] = [[[0.36, 0.22, 0.48, 0.66]], [[0.13, 0.065, 0.74, 0.295], [0.17, 0.915, 0.66, 0.073]], [[0.22, 0.2, 0.56, 0.66]]];

/** Desde dónde la pantalla del celular es la de HTML: ya no queda ningún vidrio adelante. */
const CHAT_VIVO = 5.53;
const rad = THREE.MathUtils.degToRad;

const VERT = `varying vec2 n; void main(){ n = position.xy; gl_Position = vec4(position.xy, 1., 1.); }`;
/* El cuadro: las dos tomas (la unión son unos pocos cuadros), el recorte de
   esta pantalla y un grano fino en vivo. */
const FRAG = `
precision highp float;
varying vec2 n; uniform sampler2D v0, v1; uniform vec2 centro, medio; uniform vec4 f0, f1; uniform float k, tiempo;
uniform sampler2D chat; uniform mat3 aChat; uniform float oChat; uniform vec3 borde;
/* Con qué borde aparece y se va la escena. Lo hace la placa y no una máscara de
   CSS: recalcularla en cada cuadro, a pantalla completa, trababa la página. */
float mancha(vec2 p, vec2 c, vec2 r, float lleno){ return 1. - smoothstep(lleno, 1., length((p - c)/r)); }
float bordeDe(vec2 p){
  float e = borde.x, s = borde.y, a = 1.;
  if (e < 1.) { float g = .46*min(1., e*5.), h = e*e*.74; a = max(mancha(p, vec2(.5, 1.06-e*.36), vec2(1.3*e+g, 1.68*e+.02), h), max(mancha(p, vec2(.26, 1.12-e*.24), vec2(.8*e+g, 1.2*e+.02), h), mancha(p, vec2(.78, 1.1-e*.3), vec2(.78*e+g, 1.38*e+.02), h))); }
  if (s > 0.) { float k = 1. - min(1., s*22.), y = (1. - s*.5)*borde.z; a *= mancha(p, vec2(.5, 0.), vec2(1.5+2.6*k, y*1.02+1.5*k), .56 + .12*k); }
  return a;
}
vec3 lineal(vec3 c){ return mix(c/12.92, pow((c+.055)/1.055, vec3(2.4)), step(.04045, c)); }
void main(){
  vec2 u = centro + vec2(n.x, -n.y)*medio;
  vec3 c = vec3(0.);
  if (k < 1.) c = texture2D(v0, vec2((u.x-f0.x)/f0.y, 1.-u.y)).rgb;
  if (k > 0.) c = mix(c, texture2D(v1, vec2((u.x-f1.x)/f1.y, 1.-u.y)).rgb, k);
  if (oChat > 0.) { vec3 h = aChat * vec3(n.x*.5+.5, .5-n.y*.5, 1.); vec2 q = h.xy/h.z; if (q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) { vec4 t = texture2D(chat, vec2(q.x, 1.-q.y)); c = mix(c, t.rgb, t.a*oChat); } }
  float g = fract(sin(dot(gl_FragCoord.xy + tiempo, vec2(12.9898,78.233)))*43758.5453) + fract(sin(dot(gl_FragCoord.xy - tiempo, vec2(39.346,11.135)))*24634.634) - 1.;
  float l = dot(c, vec3(.3,.59,.11)); c += g*.034*(.45 + .55*sin(3.1416*clamp(l,0.,1.)));
  gl_FragColor = vec4(lineal(clamp(c,0.,1.)), 1.);
  #include <colorspace_fragment>
  gl_FragColor *= bordeDe(vec2(n.x*.5+.5, .5-n.y*.5));
}`;

/** La homografía que lleva una caja de w×h a cuatro puntos. */
function homografia(w: number, h: number, p: [number, number][]) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const D = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / D, i = (dx1 * dy3 - dx3 * dy1) / D;
  const a = x1 - x0 + g * x1, b = x3 - x0 + i * x3, d = y1 - y0 + g * y1, e = y3 - y0 + i * y3;
  return [a / w, d / w, g / w, b / h, e / h, i / h, x0, y0, 1];
}
/** matrix3d que lleva una caja de w×h a cuatro puntos de la pantalla. */
function proyectar(w: number, h: number, p: [number, number][]) {
  const [a, d, g, b, e, i, x0, y0] = homografia(w, h, p);
  return `matrix3d(${[a, d, 0, g, b, e, 0, i, 0, 0, 1, 0, x0, y0, 0, 1].map((v) => v.toFixed(7)).join(",")})`;
}

export type Textos = { colores: string; letra: string; letras: [string, string]; productos: string; posteos: string; rivales: [string, string][]; campania: [string, string]; reels: string; dias: string; gusta: [string, string]; venta: [string, string]; mejor: [string, string] };
/** La inclinación de un objeto en pantalla: hacia dónde van su ancho y su alto (para que el texto de al lado vaya paralelo). */
export type Ejes = [ax: number, ay: number, bx: number, by: number];
export type Escena = { /** `entra` y `sale` (0 a 1) son el borde con el que aparece y se va. */
  dibujar(u: number, parte: number, tiempo: number, entra: number, sale: number): { /** El lugar que se ve: si la imagen viene atrás, es el de ella y no el del scroll. */ u: number; chat: { m: string; o: number } | null; ejes: { tel: Ejes | null } };
  /** Lleva una caja de texto (en px de la escena) al plano de los paneles de ese lado. */
  enPlano(lado: "izq" | "der", x: number, y: number, w: number, h: number): string | null;
  /** La película todavía no llegó al segundo que le toca (se está bajando). */
  atrasada(): boolean;
  /** A qué velocidad anda sola en ese punto, en pantallas por segundo. */
  ritmo(u: number): number;
  /** Deja listos los dibujos y las texturas, de a poco: si se hace recién al aparecer, la entrada pega un salto. */
  calentar(): Promise<void>;
  /** Cambia cuando cambia el tamaño: ahí hay que volver a pedir los planos. */
  version(): number;
  soltar(): void };


export async function crearEscena(lienzo: HTMLCanvasElement, o: { logos: string[]; textos: Textos; caja: [number, number]; chico: boolean; chat: string }): Promise<Escena> {
  const rend = new THREE.WebGLRenderer({ canvas: lienzo, antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
  rend.toneMapping = THREE.NoToneMapping; rend.autoClear = false; rend.setClearColor(0, 0);
  const cam = new THREE.PerspectiveCamera(50, 1, 0.005, 60);
  const base = DIR + (o.chico ? "m/" : "");
  const tex = async (n: string) => { const t = await new THREE.TextureLoader().loadAsync(n); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; };
  const [pantalla, inicio, logos, fotos, rivales, meta, nube] = await Promise.all([
    tex(`${base}${o.chat}.webp`), tex(`${base}A-foto.webp`),
    Promise.all(o.logos.map(imagen)), Promise.all(["p3", "p1", "post1"].map((f) => imagen(`${DIR}${f}.webp`))), Promise.all(["comp1", "comp2-b", "comp3"].map((f) => imagen(`${DIR}${f}.webp`))),
    imagen("/logos/meta.svg"), imagen("/logos/tiendanube.svg"),
    new FontFace("Playfair CF", `url(${DIR}playfair.woff2)`).load().then((f) => document.fonts.add(f)).catch(() => {}),
    ...["300 60px Outfit", "400 16px Outfit", "500 24px Outfit", "600 13px Outfit"].map((f) => document.fonts?.load(f).catch(() => {})),
  ]) as unknown as [THREE.Texture, THREE.Texture, HTMLImageElement[], HTMLImageElement[], HTMLImageElement[], HTMLImageElement, HTMLImageElement];

  const nivel: Nivel = { valor: await nivelInicial(o.chico) };
  const tomas = (["toma1", "toma2"] as const).map((n) => crearTramo(DIR, o.chico ? "m/" : "", n, nivel));
  pantalla.generateMipmaps = true; pantalla.minFilter = THREE.LinearMipmapLinearFilter; pantalla.anisotropy = 8; pantalla.needsUpdate = true;
  const uni: Record<string, THREE.IUniform> = {
    v0: { value: inicio }, v1: { value: inicio }, centro: { value: new THREE.Vector2(0.5, 0.5) }, medio: { value: new THREE.Vector2(0.5, 0.5) },
    f0: { value: new THREE.Vector4(0, 1) }, f1: { value: new THREE.Vector4(0, 1) }, k: { value: 0 }, tiempo: { value: 0 },
    chat: { value: pantalla }, aChat: { value: new THREE.Matrix3() }, oChat: { value: 0 }, borde: { value: new THREE.Vector3(1, 0, 1) },
  };
  const geoF = new THREE.PlaneGeometry(2, 2);
  const capa = () => {
    const m = new THREE.Mesh(geoF, new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: uni, depthTest: false, depthWrite: false, blending: THREE.NoBlending }));
    m.frustumCulled = false; return m;
  };
  const mundo = new THREE.Scene(), cuadro = capa();
  const solaFoto = new THREE.Scene(); solaFoto.add(cuadro);
  const detras = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
  const comun = { fondo: { value: detras.texture } as THREE.IUniform, res: { value: new THREE.Vector2(1, 1) } as THREE.IUniform };

  const x = o.textos, d = dibujos;
  const poner1 = (p: Panel, orden: number) => { p.renderOrder = orden; mundo.add(p); return p; };
  const iconos = logos.map((im, i) => poner1(crearPanel(120, 120, d.logo(im), comun, { radio: 34, curva: 0.2, niebla: 1.6 }), 10 + i));
  const estilo = [
    crearPanel(290, 172, d.paleta(x.colores), comun), crearPanel(236, 172, d.tipo(x.letra, x.letras[0], x.letras[1]), comun),
    crearPanel(206, 276, d.foto(fotos[0], x.productos), comun), crearPanel(168, 206, d.foto(fotos[1]), comun), crearPanel(172, 250, d.foto(fotos[2], x.posteos), comun),
    ...rivales.map((im, i) => crearPanel(212, 383, d.rival(im, x.rivales[i][0], x.rivales[i][1], FOCO[i]), comun)),
  ].map((p, i) => poner1(p, 20 + i));
  const logros = [
    crearPanel(330, 236, d.campania(x.campania[0], x.campania[1], meta), comun), crearPanel(348, 206, d.reels(x.reels, x.dias), comun),
    crearPanel(216, 216, d.gusta(x.gusta[0], x.gusta[1]), comun, { radio: 46 }), crearPanel(322, 100, d.venta(x.venta[0], x.venta[1], nube), comun, { radio: 50 }),
    crearPanel(264, 236, d.mejor(x.mejor[0], x.mejor[1]), comun, { radio: 38 }),
  ].map((p, i) => poner1(p, 30 + i));

  lienzo.dataset.nivel = String(nivel.valor);
  /** Qué parte del alto se ve con las barras del navegador a la vista. */
  let aLaVista = 1;
  let W = 0, H = 0, asp = 1, nitidez = 2, dibujaA = nivel.valor, lentos = 0, antes = 0;
  const v = new THREE.Vector3(), chico = () => asp < 1, modo = () => (chico() ? "alto" : "ancho");
  const tel3 = new THREE.Vector3(...CELULAR), ella3 = new THREE.Vector3(...ELLA);
  const qAntes = new THREE.Quaternion();

  /* Los textos del paso 2 viven en el mismo plano que los paneles de su lado:
     por eso fugan al mismo punto. */
  let versionC = 0; const camC = cam.clone(), dirC = new THREE.Quaternion(), planos: Record<"izq" | "der", { z: number; q: THREE.Quaternion } | null> = { izq: null, der: null };
  const enPlano = (lado: "izq" | "der", x0: number, y0: number, w: number, h: number): string | null => {
    const P = planos[lado]; if (!P) return null;
    const aPantalla = (t: THREE.Vector3): [number, number] => { t.project(camC); return [((t.x + 1) / 2) * W, ((1 - t.y) / 2) * H]; };
    const caja_ = (x1: number) => {
      const nx = ((x1 + w / 2) / W) * 2 - 1, ny = 1 - ((y0 + h / 2) / H) * 2, r = new THREE.Vector3(nx, ny, 0.5).unproject(camC).applyMatrix4(camC.matrixWorldInverse);
      const c = r.multiplyScalar(-P.z / r.z), o2 = c.clone().applyMatrix4(camC.matrixWorld), uno = new THREE.Vector3(c.x + 1, c.y, c.z).applyMatrix4(camC.matrixWorld).project(camC), px = 1 / (((uno.x - nx) / 2) * W);
      return ([[-1, 1], [1, 1], [1, -1], [-1, -1]] as const).map(([a, b]) => aPantalla(new THREE.Vector3((a * w * px) / 2, (b * h * px) / 2, 0).applyQuaternion(P.q).add(o2)));
    };
    let x1 = x0, E = caja_(x1);
    /* El texto arranca donde arranca el primer panel de su lado: sobre la misma línea. */
    const S = sitiosC[lado === "izq" ? 0 : 5], ancho = lado === "izq" ? 290 : 212, alto = lado === "izq" ? 172 : 383;
    if (S) {
      const punta = (b: number) => aPantalla(new THREE.Vector3((-ancho / 2) * S.s, (b * alto * S.s) / 2, 0).applyQuaternion(S.q).add(S.a)), [ax, ay] = punta(1), [bx, by] = punta(-1);
      for (let i = 0; i < 4; i++) { const ym = (E[0][1] + E[3][1]) / 2, meta_ = lado === "izq" ? ax + 8 : ax + ((ym - ay) * (bx - ax)) / (by - ay); x1 += meta_ - (E[0][0] + E[3][0]) / 2; E = caja_(x1); }
    }
    return proyectar(w, h, E.map(([a, b]) => [a - x0, b - y0] as [number, number]));
  };

  /* La cámara respira: apenas se mueve aunque la película espere. */
  const AIRE = 1.022; let aire = [0, 0], atrasada = true, dibujado = "";
  const respira = (w: Vista): Vista => { const hw = w.hw / AIRE, hh = w.hh / AIRE; return { cx: w.cx + aire[0] * (w.hw - hw) * 0.9, cy: w.cy + aire[1] * (w.hh - hh) * 0.9, hw, hh }; };
  /** Qué rectángulo del cuadro se ve: centro y medio tamaño, de 0 a 1. */
  type Vista = { cx: number; cy: number; hw: number; hh: number };
  const vistaEn = (u: number, pan: number): Vista => {
    if (!chico()) return respira({ cx: 0.5, cy: 0.5, hw: 0.5 * Math.min(1, asp / REF), hh: 0.5 * Math.min(1, REF / asp) });
    const f = FRANJA * REF, cerca = suave(5, 5.55, u) * (1 - suave(6.46, TRAMOS.F[0], u)), z = 1 + (Math.max(1, 1.3 * aLaVista) - 1) * cerca; // el celular, más grande y más arriba: el texto va abajo
    const hw = (asp < f ? (0.5 * asp) / REF : FRANJA / 2) / z, hh = (asp < f ? 0.5 : (FRANJA / 2) * (REF / asp)) / z;
    return respira({ cx: pan, cy: 0.5 + (Math.min(1 - hh, 0.49 + (1 - 0.86 * aLaVista) * hh) - 0.5) * cerca, hw, hh });
  };
  type Ojo = Vista & { ap: number };
  const poner = (s: number, w: Vista): Ojo => {
    const K = camaraEn(s), ap = K.apertura, c = 0.005; cam.position.set(...K.pos); cam.up.set(0, 1, 0); cam.lookAt(...K.mira); cam.updateMatrixWorld();
    const X = (a: number) => (2 * a - 1) * ap * REF * c, Y = (b: number) => (1 - 2 * b) * ap * c;
    cam.projectionMatrix.makePerspective(X(w.cx - w.hw), X(w.cx + w.hw), Y(w.cy - w.hh), Y(w.cy + w.hh), c, 60); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    return { ...w, ap };
  };
  const lejosDe = (p: THREE.Vector3) => -v.copy(p).applyMatrix4(cam.matrixWorldInverse).z;
  /** Un punto de la pantalla (-1…1) a esa distancia, en el loft. */
  const enVista = (nx: number, ny: number, z: number, c: Ojo) => new THREE.Vector3((2 * (c.cx + nx * c.hw) - 1) * c.ap * REF * z, (1 - 2 * (c.cy - ny * c.hh)) * c.ap * z, -z).applyMatrix4(cam.matrixWorld);

  type Sitio = { a: THREE.Vector3; s: number; q: THREE.Quaternion } | null;
  const ejes: { tel: Ejes | null } = { tel: null };
  let pxDe: (c: Ojo, z: number) => number = () => 0;
  let rutaI: { de: THREE.Vector3; medio: THREE.Vector3; s: number }[] = [], sitiosC: Sitio[] = [], espera = TOMA1;
  const giro = new THREE.Quaternion(), e2 = new THREE.Euler(0, 0, 0, "YXZ"), eje = new THREE.Vector3();
  const medir = () => {
    const w = lienzo.clientWidth, h = lienzo.clientHeight; if (w === W && h === H) return; W = w; H = h; asp = w / h; aire = [0, 0];
    const pr = Math.min(devicePixelRatio || 1, nitidez, Math.sqrt([4.4e6, 2e6, 1.2e6][nivel.valor] / (w * h))); rend.setPixelRatio(pr); rend.setSize(w, h, false);
    const mitad = nivel.valor ? 3 : 2; detras.setSize(Math.round((w * pr) / mitad), Math.round((h * pr) / mitad)); (comun.res.value as THREE.Vector2).set(Math.floor(w * pr), Math.floor(h * pr));
    /* En pantallas muy anchas el cuadro se recorta de alto: el celular espera un poco más lejos. */
    espera = chico() ? 8.95 - 3.6 * limitar(asp - 0.585, 0, 0.12) : 9.3 + (TOMA1 - 9.3) * limitar((Math.min(1, REF / asp) - 0.74) / 0.2);
    /* Un px del panel = un px de una pantalla de 900 de alto (o de 390 de ancho en el celular). */
    pxDe = (c: Ojo, z: number) => (chico() ? (4 * c.hw * c.ap * REF * z) / 390 : (4 * c.hh * c.ap * z * Math.min(1, w / 1.72 / h)) / 900);
    const a = poner(1.8, vistaEn(1.5, paneo(0, 1.8))), z = lejosDe(tel3);
    const I = !chico() ? [[-1.15, 0.9, 0.5], [1.2, 0.55, 0.55], [-1.2, -0.1, 0.6], [0.5, 1.25, 0.5], [1.2, -0.6, 0.45], [-0.45, 1.3, 0.6], [1.25, 0.95, 0.7]] : [[-1.4, 0.7, 0.5], [1.4, 0.5, 0.55], [-1.4, 0.1, 0.6], [0.6, 1.2, 0.5], [1.4, -0.1, 0.5], [-0.5, 1.2, 0.6], [1.4, 0.9, 0.7]];
    rutaI = I.map(([i, j, f]) => ({ de: enVista(i, j, f * z, a), medio: enVista(i * 0.5 + 0.12, j * 0.5 + 0.28, (f + 0.18) * z, a), s: pxDe(a, 0.8 * z) * (chico() ? 0.72 : 1.15) }));
    const sitios = (s: number, u: number, toma: 0 | 1, ancla: THREE.Vector3, inclina: number, L: (Lugar | null)[]): Sitio[] => {
      const c = poner(s, vistaEn(u, paneo(toma, toma ? s - TOMA1 : s))), z_ = lejosDe(ancla);
      return L.map((l) => l && ({ a: enVista(l[0], l[1], l[2] * z_, c), s: pxDe(c, l[2] * z_) * l[4], q: cam.quaternion.clone().multiply(new THREE.Quaternion().setFromAxisAngle(eje.set(1, 0, 0), rad(inclina))).multiply(new THREE.Quaternion().setFromAxisAngle(eje.set(0, 1, 0), rad(l[3]))) }));
    };
    sitiosC = sitios(8.4, 4.5, 0, tel3, INCLINA.C, ESTILO[modo()]); poner(8.4, vistaEn(4.5, paneo(0, 8.4)));
    camC.matrixWorld.copy(cam.matrixWorld); camC.matrixWorldInverse.copy(cam.matrixWorldInverse); camC.projectionMatrix.copy(cam.projectionMatrix); camC.projectionMatrixInverse.copy(cam.projectionMatrixInverse); dirC.copy(cam.quaternion); versionC++;
    const z2 = lejosDe(tel3), gira = (g: number) => dirC.clone().multiply(new THREE.Quaternion().setFromAxisAngle(eje.set(1, 0, 0), rad(INCLINA.C))).multiply(new THREE.Quaternion().setFromAxisAngle(eje.set(0, 1, 0), rad(g)));
    planos.izq = { z: z2 * 0.95, q: gira(26) }; planos.der = { z: z2 * 0.92, q: gira(-27) };
  };

  /** Sin `desde` el panel está puesto en el lugar: aparece y no se mueve. */
  const colgar = (m: Panel, S: Sitio, desde: THREE.Vector3 | null, p: number, tiempo: number, i: number) => {
    m.visible = !!S && p > 0.003; if (!m.visible || !S) return false;
    if (!desde) { /* entra girando desde un costado y queda quieto */
      const z = 1 - p, l = i % 2 ? 1 : -1; m.position.copy(S.a); m.position.y -= z * S.s * 90; m.scale.setScalar(S.s * (1 - 0.22 * z)); e2.set(z * 0.35, l * z * 1.15, l * z * 0.2); m.quaternion.copy(S.q).multiply(giro.setFromEuler(e2)); m.material.uniforms.op.value = Math.min(1, p * 1.5); return true;
    }
    m.position.lerpVectors(desde, S.a, p); m.position.y += Math.sin(tiempo * 0.8 + i * 1.9) * S.s * 4;
    m.scale.setScalar(S.s * Math.max(0.02, p)); e2.set(Math.sin(tiempo * 0.55 + i) * 0.02, Math.sin(tiempo * 0.43 + i * 2) * 0.03, 0); m.quaternion.copy(S.q).multiply(giro.setFromEuler(e2));
    m.material.uniforms.op.value = Math.min(1, p * 1.6); return true;
  };
  /** Las esquinas de la pantalla del celular en el segundo que se está viendo. */
  const pantallaEn = (P: { desde: number; q: number[][] }, s: number) => {
    const i = (s - P.desde) * 24; if (i < -0.5 || i > P.q.length - 0.5) return null;
    const a = limitar(Math.floor(i), 0, P.q.length - 1), b = Math.min(P.q.length - 1, a + 1), t = limitar(i - a); return P.q[a].map((x_, j) => (x_ + (P.q[b][j] - x_) * t) / 1e4);
  };

  return {
    async calentar() {
      const pausa = () => new Promise<void>((r) => setTimeout(r, 30));
      medir(); await rend.compileAsync(solaFoto, cam).catch(() => {}); rend.initTexture(inicio); await pausa(); rend.initTexture(pantalla); await pausa();
      const todos = [...iconos, ...estilo, ...logros], antes_ = todos.map((m) => m.visible); todos.forEach((m) => { m.visible = true; });
      await rend.compileAsync(mundo, cam).catch(() => {}); todos.forEach((m, i) => { m.visible = antes_[i]; });
      for (const m of todos) { Object.values(m.material.uniforms).forEach((x_) => { const t = (x_ as THREE.IUniform).value; if (t instanceof THREE.Texture && t.image && !(t as { isRenderTargetTexture?: boolean }).isRenderTargetTexture) rend.initTexture(t); }); await pausa(); }
      rend.setRenderTarget(detras); rend.clear(); rend.render(solaFoto, cam); rend.setRenderTarget(null); rend.clear(); rend.render(solaFoto, cam);
    },
    enPlano: (l, x_, y, w, h) => enPlano(l, x_, y, w, h), version: () => versionC, atrasada: () => atrasada, ritmo: (u) => ritmo(u, chico(), espera),
    dibujar(uScroll, parte, tiempo, entra, sale) {
      let u = uScroll;
      if (Math.abs(parte - aLaVista) > 0.01) { aLaVista = parte; W = 0; }
      if (nivel.valor !== dibujaA) { dibujaA = nivel.valor; lienzo.dataset.nivel = String(dibujaA); W = 0; }
      medir(); if (!W || !H) return { u, chat: null, ejes };
      /* Si la máquina no llega, baja la resolución una sola vez por escalón. */
      const dt = tiempo - antes; antes = tiempo; if (dt < 0.2) { lentos = dt > 0.028 ? lentos + 1 : Math.max(0, lentos - 1); const piso = nivel.valor ? 0.7 : 1; if (lentos > 45 && nitidez > piso) { nitidez = Math.max(piso, Math.min(nitidez, rend.getPixelRatio()) * 0.8); lentos = 0; W = 0; medir(); } }
      tomas[0].pedir(); if (u > 1.2) tomas[1].pedir();
      const meta_ = segundo(u, chico(), espera); tomas[0].ir(Math.min(TOMA1, meta_)); tomas[1].ir(Math.max(0, meta_ - TOMA1));
      const hay0 = tomas[0].listo(), hay1 = tomas[1].listo();
      /* La unión sólo se funde si la segunda toma ya volvió al principio: si no, se mezclan dos escenas. */
      const k = hay1 && (meta_ > TOMA1 + 0.1 || tomas[1].en() < 0.4) ? suave(TOMA1, TOMA1 + 0.1, meta_) : 0;
      const s0 = hay0 ? tomas[0].en() : 0, s1 = hay1 ? tomas[1].en() : 0, s = k > 0.5 ? TOMA1 + s1 : s0;
      atrasada = !hay0 || meta_ - (meta_ > TOMA1 ? (hay1 ? TOMA1 + s1 : 0) : s0) > 0.6;
      /* Lo que va encima sigue a la imagen y no al scroll: si ella viene atrás,
         los vidrios y los textos la esperan. Nunca pasan sobre un cuadro parado. */
      if (meta_ - s > 0.25) { let a = 0, b = u; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (segundo(m, chico(), espera) <= s + 0.25) a = m; else b = m; } u = a; }
      /* En la prueba gratis el cuadro queda congelado: ni respira ni tiene grano
         en vivo. Si nada cambió, tampoco se vuelve a dibujar. */
      const vive = 1 - suave(TRAMOS.G[0], TRAMOS.G[1], u), huella = vive || atrasada ? "" : `${W}|${H}|${s.toFixed(3)}|${entra.toFixed(4)}|${sale.toFixed(4)}`;
      if (huella && huella === dibujado) return { u, chat: null, ejes };
      dibujado = huella; (uni.borde.value as THREE.Vector3).set(entra, sale, parte);
      aire = [Math.sin(tiempo * 0.43) * 0.7 + Math.sin(tiempo * 0.71 + 1) * 0.3, Math.sin(tiempo * 0.37 + 2) * 0.65 + Math.sin(tiempo * 0.59) * 0.35].map((a) => a * vive);
      uni.v0.value = hay0 ? tomas[0].tex() : inicio; uni.v1.value = hay1 ? tomas[1].tex() : inicio; uni.k.value = k; uni.tiempo.value = lienzo.dataset.quieto || !vive ? 0 : (tiempo * 24 | 0) % 97;
      const p0 = paneo(0, s0), p1 = paneo(1, s1), pan = p0 + (p1 - p0) * k;
      if (o.chico) { uni.f0.value.set(p0 - FRANJA / 2, FRANJA, 0, 0); uni.f1.value.set(p1 - FRANJA / 2, FRANJA, 0, 0); }
      const c = poner(s, vistaEn(u, pan)); uni.centro.value.set(c.cx, c.cy); uni.medio.value.set(c.hw, c.hh);

      /* La pantalla del celular. Mientras hay vidrios adelante la dibuja la
         escena, como parte de la película: así quedan por encima y la esmerilan.
         Después sigue la de verdad, en HTML, que arranca igual. */
      const Q = k > 0.5 ? pantallaEn(SALE, s1) : pantallaEn(LLEGA, s0), ver = !Q ? 0 : k > 0.5 ? 1 - suave(0.8, 1.2, s1) : suave(7.95, 8.2, s0), viva = u > CHAT_VIVO || k > 0.5;
      let chat: { m: string; o: number } | null = null; uni.oChat.value = viva ? 0 : ver;
      if (Q && ver > 0.01) {
        const P = [0, 1, 2, 3].map((i) => [((Q[i * 2] - c.cx) / c.hw * 0.5 + 0.5) * W, ((Q[i * 2 + 1] - c.cy) / c.hh * 0.5 + 0.5) * H] as [number, number]);
        const ax = P[1][0] + P[2][0] - P[0][0] - P[3][0], ay = P[1][1] + P[2][1] - P[0][1] - P[3][1], bx = P[3][0] + P[2][0] - P[0][0] - P[1][0], by = P[3][1] + P[2][1] - P[0][1] - P[1][1], la = Math.hypot(ax, ay), lb = Math.hypot(bx, by);
        ejes.tel = [ax / la, ay / la, bx / lb, by / lb]; chat = { m: proyectar(o.caja[0], o.caja[1], P), o: viva ? ver : 0 };
        const m = homografia(1, 1, P.map(([x_, y_]) => [x_ / W, y_ / H])); (uni.aChat.value as THREE.Matrix3).set(m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]).invert();
      }

      let hay = false;
      iconos.forEach((g, i) => {
        const p = limitar((u - 0.72 - i * 0.09) / 0.7); g.visible = p > 0 && p < 1; if (!g.visible) return; hay = true;
        const r = rutaI[i % rutaI.length], q = p * p * (3 - 2 * p), z = 1 - q;
        g.position.set(0, 0, 0).addScaledVector(r.de, z * z).addScaledVector(r.medio, 2 * z * q).addScaledVector(tel3, q * q);
        g.scale.setScalar(r.s * (1 - suave(0.5, 1, p) * 0.97)); e2.set(Math.sin(i + p * 3) * 0.28, Math.cos(i * 1.7 + p * 4) * 0.5, Math.sin(i * 2.1) * 0.2 * z); g.quaternion.copy(cam.quaternion).multiply(giro.setFromEuler(e2));
        g.material.uniforms.op.value = 1 - suave(0.93, 1, p);
      });
      /* Los paneles del paso 2 acompañan a la cámara, que sigue entrando: se
         mueven un poco con el lugar, pero ninguno se va de la pantalla. */
      const zT = lejosDe(tel3), acompana = (i: number): Sitio => {
        const S = sitiosC[i], l = ESTILO[modo()][i]; if (!S || !l) return null; const f = 0.8;
        return { a: enVista(l[0], l[1], l[2] * zT, c).lerp(S.a, 1 - f), s: S.s + (pxDe(c, l[2] * zT) * l[4] - S.s) * f, q: S.q.clone().slerp(cam.quaternion.clone().multiply(giro.setFromAxisAngle(eje.set(1, 0, 0), rad(INCLINA.C))).multiply(new THREE.Quaternion().setFromAxisAngle(eje.set(0, 1, 0), rad(l[3]))), f) };
      };
      estilo.forEach((m, i) => { const t = i * 0.05, e = limitar((u - TRAMOS.C[1] + 0.12 - t) / 0.5), p = (1 - (1 - e) ** 3) * (1 - suave(4.98 + t * 0.5, 5.34 + t * 0.5, u)); hay = colgar(m, p > 0.003 ? acompana(i) : null, tel3, p, tiempo, i) || hay; });
      /* Los logros la acompañan: entran de a uno mientras se para y camina. */
      const s4 = k > 0.5 ? s1 : 0;
      if (s4 > 1.8 && s4 < 9.2) {
        poner(TOMA1 + Math.max(0, s4 - 0.35), c); qAntes.copy(cam.quaternion); poner(s, c); qAntes.slerp(cam.quaternion, 0.45);
        const z = Math.min(5.2, Math.max(2, lejosDe(ella3))), corre = chico() ? 0 : (2 * curva(ELLA_X, s4) - 1 - 0.46) * 0.8, L = LOGROS[modo()];
        logros.forEach((m, i) => {
          const l = L[i], e = limitar((s4 - LLEGADA[modo()][i]) / 1.1), p = (1 - (1 - e) ** 3) * (1 - suave(8.1, 8.6, s4)); if (!l) { m.visible = false; return; }
          const S: Sitio = { a: enVista(l[0] + corre, l[1] + Math.sin(tiempo * 0.7 + i * 1.7) * 0.006, l[2] * z, c), s: pxDe(c, l[2] * z) * l[4], q: qAntes.clone().multiply(giro.setFromAxisAngle(eje.set(1, 0, 0), rad(INCLINA.F))).multiply(giro.setFromAxisAngle(eje.set(0, 1, 0), rad(l[3]))) };
          hay = colgar(m, S, null, p, tiempo, i) || hay;
        });
      } else logros.forEach((m) => { m.visible = false; });

      /* Si se baja de golpe, los vidrios se apagan con la escena: no quedan flotando sobre lo que sigue. */
      if (sale > 0) { const q = 1 - suave(0, 0.14, sale); [...iconos, ...estilo, ...logros].forEach((m) => { if (m.visible) { m.material.uniforms.op.value *= q; m.visible = q > 0.01; } }); }
      if (hay) { rend.setRenderTarget(detras); rend.clear(); rend.render(solaFoto, cam); }
      rend.setRenderTarget(null); rend.clear(); rend.render(solaFoto, cam); if (hay) rend.render(mundo, cam);

      return { u, chat, ejes };
    },
    soltar() {
      inicio.dispose(); pantalla.dispose(); [...iconos, ...estilo, ...logros].forEach(soltarPanel); tomas.forEach((t) => t.soltar());
      geoF.dispose(); cuadro.material.dispose(); detras.dispose(); rend.dispose();
    },
  };
}
