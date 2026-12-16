/**
 * El espacio 3D de «¿Cómo funciona?» (lo usa ComoFunciona.tsx).
 *
 * Cuatro tomas de la misma tarde: A (el loft, ella con el celular), C (la
 * cámara detrás del hombro), F (deja el escritorio) y G (se va). Cada una
 * viene en dos capas, la persona recortada y el lugar con su profundidad, y un
 * shader busca para cada píxel dónde corta el rayo de la cámara: la cámara se
 * corre, gira y avanza adentro de la foto. Una toma nunca reemplaza a la otra
 * de golpe: crece adentro de la anterior, con un borde suave e irregular.
 * `A1` y `C1` son acercamientos en alta alineados con la toma grande; aparecen
 * solos al acercarse, así el zoom no se ablanda.
 *
 * La cámara se describe siempre respecto del ancla de la toma (el celular o
 * ella): `m` cuánto se agranda, `sx, sy` en qué punto de la pantalla queda
 * (-1…1) y `yaw, pitch` desde dónde se la mira.
 */
import * as THREE from "three";
import { FIN, PASES, limitar, suave } from "./comoFuncionaRecorrido";
import { crearPanel, dibujos, imagen, soltarPanel, type Panel } from "./comoFuncionaVidrio";

const DIR = "/como-funciona/";
/** Media apertura (tangente) de la foto: vertical y horizontal. */
const TP = 0.445;
const TH = (TP * 2752) / 1536;

type Toma = "A" | "C" | "F" | "G";
type Rig = { m: number; sx: number; sy: number; yaw: number; pitch: number; roll: number };
type Clave = [u: number, m: number | "chat", sx: number | "casa", sy: number, yaw: number, pitch: number];
type Rect = [number, number, number, number];

const TOMAS: Record<Toma, { ancla: [number, number]; d: number; lejos: number; r1?: Rect; capas?: boolean; camina: number }> = {
  A: { ancla: [0.5062, 0.4713], d: 0.223, lejos: 8, camina: 0.3, r1: [0.385, 0.36, 0.24, 0.24] },
  C: { ancla: [0.5018, 0.4962], d: 0.369, lejos: 3.2, camina: 0.22, r1: [0.36, 0.33, 0.3, 0.3], capas: true },
  F: { ancla: [0.662, 0.6], d: 0.289, lejos: 8, camina: 0.3 },
  G: { ancla: [0.754, 0.58], d: 0.218, lejos: 8, camina: 0.3 },
};
/** Esquinas de la pantalla del celular en la toma C: ahí se apoya el chat. */
const CUADRO: [number, number][] = [[0.48201, 0.37489], [0.54039, 0.3844], [0.52138, 0.61937], [0.4635, 0.60598]];
const ROLL = -5;

const CLAVES: Record<"ancho" | "alto", Record<Toma, Clave[]>> = {
  ancho: {
    A: [[0, 1, "casa", 0, 0, 0], [0.7, 1.05, "casa", 0, -1.5, 0], [1.35, 2.3, 0.24, 0.16, -3, 1], [1.85, 2.7, 0.2, 0.12, 1.5, 0], [PASES.C[1], 5.4, 0, 0, 5, -3]],
    C: [[PASES.C[0], 2.5, 0, 0, 11, -5], [3.15, 1.5, 0, -0.1, -2, 0], [4.2, 1.62, 0, -0.08, 3, 0], [4.8, "chat", -0.4, 0, 0, 0], [FIN, "chat", -0.4, 0, 0, 0]],
    F: [[PASES.F[0], 2.1, 0.3, -0.1, -4, 1], [6.9, 1.62, 0.34, -0.08, -1, 0], [8.0, 1.5, 0.34, -0.1, 2, 0], [PASES.G[1], 1.25, 0.36, -0.14, 2, 0], [FIN, 1.25, 0.36, -0.14, 2, 0]],
    G: [[PASES.G[0], 1.25, 0.5, -0.12, 2, 0], [9.2, 1, "casa", 0, 0, 0], [FIN, 1, "casa", 0, 0, 0]],
  },
  alto: {
    A: [[0, 1, "casa", 0, 0, 0], [0.7, 1.05, "casa", 0, -1.5, 0], [1.35, 1.9, 0, 0.3, -3, 1], [1.85, 2.1, 0, 0.28, 1.5, 0], [PASES.C[1], 4, 0, 0, 4, -2]],
    C: [[PASES.C[0], 2.2, 0, 0, 10, -4], [3.15, 1.12, 0, -0.16, -2, 0], [4.2, 1.2, 0, -0.16, 3, 0], [4.8, "chat", 0, -0.24, 0, 0], [FIN, "chat", 0, -0.24, 0, 0]],
    F: [[PASES.F[0], 1.7, 0.1, -0.3, -3, 1], [6.9, 1.3, 0.2, -0.3, -1, 0], [8.0, 1.25, 0.2, -0.3, 2, 0], [PASES.G[1], 1.15, 0.2, -0.24, 1, 0], [FIN, 1.15, 0.2, -0.24, 1, 0]],
    G: [[PASES.G[0], 1.15, 0.55, -0.24, 1, 0], [9.2, 1, 0.5, -0.18, 0, 0], [FIN, 1, 0.5, -0.18, 0, 0]],
  },
};

/** Dónde va cada panel: x, y en la pantalla (-1…1), distancia (1 = la del ancla), giros, tamaño. */
type Lugar = [x: number, y: number, f: number, giroY: number, giroZ: number, tam: number, detras?: boolean];
const ESTILO: Record<"ancho" | "alto", (Lugar | null)[]> = {
  // paleta, tipografía, producto ×3, competencia ×3
  ancho: [[-0.7, 0.22, 0.8, 18, 1.5, 0.92], [-0.35, 0.2, 0.95, 13, -2, 0.9], [-0.74, -0.46, 0.72, 20, -2, 1], [-0.48, -0.38, 0.86, 15, 2, 0.94], [-0.27, -0.5, 1.02, 10, -1, 0.9], [0.32, -0.2, 0.98, -10, 1.5, 0.98], [0.56, -0.3, 0.86, -15, -1.5, 1], [0.78, -0.16, 0.76, -20, 2, 1.02]],
  alto: [[-0.42, 0.44, 0.9, 12, 2, 0.62], null, [-0.62, -0.3, 0.85, 14, -3, 0.58], [-0.64, 0.1, 0.92, 12, 2, 0.54], null, [0.63, 0.34, 0.9, -12, 2, 0.6], [0.63, -0.2, 0.85, -14, -2, 0.6], null],
};
const LOGROS: Record<"ancho" | "alto", (Lugar | null)[]> = {
  // campaña, reels, me gusta, venta, mejor anuncio
  ancho: [[0.7, 0.46, 0.8, -18, 1.5, 0.98], [-0.05, 0.1, 1.25, 12, -1.5, 0.98, true], [0.75, -0.24, 0.66, -24, -2, 1], [0.14, -0.56, 0.74, 14, 2, 1], [0.12, 0.66, 1.18, 8, 1, 0.9, true]],
  alto: [[-0.1, 0.62, 0.95, 8, -1.5, 0.78], [-0.42, 0.26, 1.15, 12, 2, 0.6, true], [0.6, 0.36, 0.88, -14, 3, 0.64], [-0.34, -0.02, 0.85, 12, -2, 0.64], null],
};

const mezclar = (a: number, b: number, t: number) => a + (b - a) * t;
const zDe = (d: number, lejos: number) => 1 / (d * (1 - 1 / lejos) + 1 / lejos);
const rad = THREE.MathUtils.degToRad;

const VERT = `varying vec2 n; void main(){ n = position.xy; gl_Position = vec4(position.xy, 1., 1.); }`;
const FRAG = `
precision highp float;
varying vec2 n;
uniform sampler2D T0, T1, TF, TG, TZ;
uniform vec3 cp; uniform mat3 R; uniform vec2 tv; uniform float lejos, capas, tiempo, cerca1, solo;
uniform vec4 r1, hueco; uniform vec2 lod, plano;
const vec2 TT = vec2(${TH.toFixed(6)}, ${TP.toFixed(6)});
vec2 esp(vec2 u){ return clamp(1.-abs(1.-abs(u)), .001, .999); }
/* Capa 0 = la persona (una lámina a su distancia; en C, el canal R).
   Capa 1 = el lugar, con su profundidad alisada. */
float cerca(vec2 u, int c){
  if (c==0 && capas < .5) return plano.x;
  vec4 z = textureLod(TZ, esp(u), 0.); return mix((c==0 || capas < .5 ? z.r : z.g)*(1.-1./lejos)+1./lejos, plano.x, plano.y);
}
vec2 en(vec3 d, float w){ float z = max(1./w, -cp.z+.02); vec3 P = cp + d*((z+cp.z)/(-d.z)); return vec2(P.x, -P.y)/z/TT*.5+.5; }
/* Dónde mira el rayo: se proyecta a la profundidad de ese punto y se corrige
   varias veces, amortiguado. En los bordes estira suave, no corta en diente. */
vec2 cortar(vec3 d, int c){
  vec2 u = en(d, plano.x);
  for(int i=0;i<10;i++) u = mix(u, en(d, cerca(u,c)), .55);
  return u;
}
float dentro(vec2 u, vec4 r, out vec2 q){ q = (u-r.xy)/r.zw; vec2 e = min(q, 1.-q); return smoothstep(0., .07, min(e.x,e.y)); }
vec3 lineal(vec3 c){ return mix(c/12.92, pow((c+.055)/1.055, vec3(2.4)), step(.04045, c)); }
void main(){
  float al = 1.;
  if (hueco.z < 50.) {
    vec2 h = (n-hueco.xy)*vec2(hueco.w, 1.); float an = atan(h.y, h.x), r = length(h);
    r *= 1. + .10*sin(an*2.+.7) + .06*sin(an*3.-1.9+hueco.z*.6);
    al = 1. - smoothstep(hueco.z*.35, hueco.z, r); al = al*al*(3.-2.*al);
    if (al < .002) discard;
  }
  vec3 d = R*vec3(n*tv, -1.); vec2 q, u = cortar(d, 0);
  vec4 c = textureLod(T0, esp(u), lod.x); float k;
  if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) c.a *= capas;
  if (cerca1 > .5) { k = dentro(u, r1, q); if (k > 0.) c = mix(c, textureLod(T1, q, lod.y), k); }
  float a = smoothstep(.06,.94,c.a);
  vec3 col = c.rgb;
  if (solo > .5) { if (a < .003) discard; al *= a; }
  else if (a < .995) {
    vec2 f = cortar(d, 1); vec3 b = textureLod(TF, esp(f), lod.x).rgb;
    if (cerca1 > .5 && capas < .5) { k = dentro(f, r1, q); if (k > 0.) b = mix(b, textureLod(TG, q, lod.y).rgb, k); }
    col = mix(b, c.rgb, a);
  }
  float g = fract(sin(dot(gl_FragCoord.xy + tiempo, vec2(12.9898,78.233)))*43758.5453);
  col += (g-.5)*.014;
  col *= 1. - .10*dot(n*.75, n*.75);
  gl_FragColor = vec4(lineal(clamp(col,0.,1.)), al);
  #include <colorspace_fragment>
}`;

/** matrix3d que lleva una caja de w×h a cuatro puntos de la pantalla. */
function proyectar(w: number, h: number, p: [number, number][]) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const D = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / D, i = (dx1 * dy3 - dx3 * dy1) / D;
  const a = x1 - x0 + g * x1, b = x3 - x0 + i * x3, d = y1 - y0 + g * y1, e = y3 - y0 + i * y3;
  return `matrix3d(${[a / w, d / w, 0, g / w, b / h, e / h, 0, i / h, 0, 0, 1, 0, x0, y0, 0, 1].map((v) => v.toFixed(7)).join(",")})`;
}

export type Textos = { colores: string; letra: string; productos: string; rivales: [string, string][]; campania: [string, string]; reels: string; dias: string; gusta: [string, string]; venta: [string, string]; mejor: [string, string] };
export type Escena = { dibujar(u: number, px: number, py: number, tiempo: number): { chat: string | null }; soltar(): void };

export async function crearEscena(lienzo: HTMLCanvasElement, o: { logos: string[]; textos: Textos; caja: [number, number]; chico: boolean }): Promise<Escena> {
  const rend = new THREE.WebGLRenderer({ canvas: lienzo, antialias: false, powerPreference: "high-performance" });
  rend.toneMapping = THREE.NoToneMapping; rend.autoClear = false;
  const cam = new THREE.PerspectiveCamera(50, 1, 0.005, 60);
  const cargador = new THREE.TextureLoader(), base = DIR + (o.chico ? "m/" : "");
  const tex = async (n: string, datos: boolean) => {
    const t = await cargador.loadAsync(`${base}${n}.webp`);
    t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = !datos; t.premultiplyAlpha = false; t.anisotropy = datos ? 1 : 4;
    t.minFilter = datos ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter; return t;
  };
  const nombres = ["A", "A1", "Af", "Ag", "Az", "C", "C1", "Cf", "Cz", "F", "Ff", "Fz", "G", "Gf", "Gz"];
  const T = Object.fromEntries(await Promise.all(nombres.map(async (n) => [n, await tex(n, n.endsWith("z"))] as const))) as Record<string, THREE.Texture>;
  const [logos, fotos, rivales, meta, nube] = await Promise.all([
    Promise.all(o.logos.map(imagen)), Promise.all(["p3", "p1", "p2"].map((f) => imagen(`${DIR}${f}.webp`))), Promise.all(["comp1", "comp2", "comp3"].map((f) => imagen(`${DIR}${f}.webp`))),
    imagen("/logos/meta.svg"), imagen("/logos/tiendanube.svg"),
    ...["300 60px Outfit", "400 16px Outfit", "500 24px Outfit", "600 13px Outfit"].map((f) => document.fonts?.load(f).catch(() => {})),
  ]) as [HTMLImageElement[], HTMLImageElement[], HTMLImageElement[], HTMLImageElement, HTMLImageElement];

  const uni: Record<string, THREE.IUniform> = {
    T0: { value: T.A }, T1: { value: T.A1 }, TF: { value: T.Cf }, TG: { value: T.Ag }, TZ: { value: T.Az }, cp: { value: new THREE.Vector3() }, R: { value: new THREE.Matrix3() }, tv: { value: new THREE.Vector2() },
    lejos: { value: 8 }, capas: { value: 0 }, tiempo: { value: 0 }, cerca1: { value: 1 }, r1: { value: new THREE.Vector4() }, lod: { value: new THREE.Vector2() }, plano: { value: new THREE.Vector2() }, hueco: { value: new THREE.Vector4(0, 0, 99, 1) },
  };
  const geoF = new THREE.PlaneGeometry(2, 2);
  const capa = (solo: number, orden: number) => {
    const m = new THREE.Mesh(geoF, new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...uni, solo: { value: solo } }, transparent: true, depthTest: false, depthWrite: false }));
    m.frustumCulled = false; m.renderOrder = orden; return m;
  };
  const mundo = new THREE.Scene(), foto = capa(0, -10), persona = capa(1, -4); mundo.add(foto, persona);
  const solaFoto = new THREE.Scene(), fotoB = capa(0, 0); solaFoto.add(fotoB);
  const detras = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
  const comun = { fondo: { value: detras.texture } as THREE.IUniform, res: { value: new THREE.Vector2(1, 1) } as THREE.IUniform };

  const x = o.textos, d = dibujos;
  const poner1 = (p: Panel, orden: number) => { p.renderOrder = orden; mundo.add(p); return p; };
  const iconos = logos.map((im, i) => poner1(crearPanel(120, 120, d.logo(im), comun, { radio: 34, curva: 0.35, niebla: 1.6 }), 10 + i));
  const estilo = [
    crearPanel(290, 172, d.paleta(x.colores), comun), crearPanel(172, 172, d.tipo(x.letra), comun, { radio: 34 }),
    crearPanel(206, 276, d.foto(fotos[0], x.productos), comun), crearPanel(168, 206, d.foto(fotos[1]), comun), crearPanel(150, 184, d.foto(fotos[2]), comun),
    ...rivales.map((im, i) => crearPanel(214, 342, d.rival(im, x.rivales[i][0], x.rivales[i][1]), comun)),
  ].map((p, i) => poner1(p, 20 + i));
  const logros = [
    crearPanel(330, 236, d.campania(x.campania[0], x.campania[1], meta), comun, { curva: 0.3 }), crearPanel(348, 206, d.reels(x.reels, x.dias), comun, { curva: -0.2 }),
    crearPanel(216, 216, d.gusta(x.gusta[0], x.gusta[1]), comun, { radio: 46, curva: 0.35 }), crearPanel(322, 100, d.venta(x.venta[0], x.venta[1], nube), comun, { radio: 50, curva: 0.3 }),
    crearPanel(264, 236, d.mejor(x.mejor[0], x.mejor[1]), comun, { radio: 38 }),
  ].map((p, i) => poner1(p, 30 + i));

  let W = 0, H = 0, asp = 1, tan0 = TP, nitidez = 2, lentos = 0, antes = 0;
  const eul = new THREE.Euler(0, 0, 0, "YXZ"), rot = new THREE.Matrix4(), v = new THREE.Vector3();
  const anclas = Object.fromEntries((Object.keys(TOMAS) as Toma[]).map((k) => {
    const t = TOMAS[k], z = zDe(t.d, t.lejos); return [k, new THREE.Vector3((t.ancla[0] - 0.5) * 2 * TH * z, (0.5 - t.ancla[1]) * 2 * TP * z, -z)];
  })) as Record<Toma, THREE.Vector3>;

  const mChat = () => (asp > 1 ? (0.9 * tan0) / (0.2445 * TP) : Math.min((0.86 * tan0 * asp) / (0.077 * TH), (0.68 * tan0) / (0.2445 * TP)));
  const modo = () => (asp > 1 ? "ancho" : "alto");
  const rigEn = (k: Toma, u: number): Rig => {
    const K = CLAVES[modo()][k];
    const val = (c: Clave): Rig => {
      const t = TOMAS[k], casa = c[2] === "casa";
      return { m: c[1] === "chat" ? mChat() : c[1], sx: casa ? ((t.ancla[0] - 0.5) * 2 * TH) / (tan0 * asp) : (c[2] as number), sy: casa ? ((0.5 - t.ancla[1]) * 2 * TP) / tan0 : c[3], yaw: c[4], pitch: c[5], roll: c[1] === "chat" ? ROLL : 0 };
    };
    let i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++;
    const a = val(K[i]), b = val(K[i + 1]), t = limitar((u - K[i][0]) / (K[i + 1][0] - K[i][0]));
    /* La entrada frena al llegar y la salida de A acelera: el brazo no se detiene en el cruce. */
    const e = k === "A" && i === K.length - 2 ? t * t : i === 0 && k !== "A" ? 1 - (1 - t) ** 3 : t * t * (3 - 2 * t);
    const en = (p: "sx" | "sy" | "yaw" | "pitch" | "roll") => mezclar(a[p], b[p], e);
    return { m: Math.exp(mezclar(Math.log(a.m), Math.log(b.m), e)), sx: en("sx"), sy: en("sy"), yaw: en("yaw"), pitch: en("pitch"), roll: en("roll") };
  };
  /** Pone la cámara; `avance` es cuánto del acercamiento es caminar y cuánto es lente. */
  const poner = (k: Toma, r: Rig) => {
    const A = anclas[k], zp = -A.z, avance = r.m > 1 ? r.m ** TOMAS[k].camina : r.m, dz = zp / avance, tv = (tan0 * avance) / r.m;
    eul.set(rad(r.pitch), rad(r.yaw), rad(r.roll)); rot.makeRotationFromEuler(eul);
    v.set(r.sx * tv * asp * dz, r.sy * tv * dz, -dz).applyMatrix4(rot); cam.position.copy(A).sub(v); cam.quaternion.setFromEuler(eul);
    cam.fov = THREE.MathUtils.radToDeg(Math.atan(tv)) * 2; cam.aspect = asp; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    return { dz, tv };
  };
  const enVista = (nx: number, ny: number, f: number, dz: number, tv: number) => new THREE.Vector3(nx * tv * asp * dz * f, ny * tv * dz * f, -dz * f).applyMatrix4(rot).add(cam.position);

  type Sitio = { a: THREE.Vector3; s: number; gy: number; gz: number; detras: boolean } | null;
  let rutaI: { de: THREE.Vector3; medio: THREE.Vector3; s: number }[] = [], sitiosC: Sitio[] = [], sitiosF: Sitio[] = [];
  const medir = () => {
    const w = lienzo.clientWidth, h = lienzo.clientHeight; if (w === W && h === H) return; W = w; H = h; asp = w / h;
    const pr = Math.min(devicePixelRatio || 1, nitidez, Math.sqrt(9e6 / (w * h))); rend.setPixelRatio(pr); rend.setSize(w, h, false);
    detras.setSize(Math.round((w * pr) / 2), Math.round((h * pr) / 2)); (comun.res.value as THREE.Vector2).set(Math.floor(w * pr), Math.floor(h * pr));
    tan0 = Math.min(TP, TH / asp) * 0.95;
    const ancho = asp > 1, unidad = ancho ? Math.max(820, Math.min(h, w / 1.72)) / Math.min(h, w / 1.72) : 1;
    /* Un px del panel = un px de una pantalla de 900 de alto (o de 390 de ancho en el celular). */
    const px = (c: { tv: number; dz: number }, f: number) => (ancho ? (2 * c.tv * c.dz * f * Math.min(1, w / 1.72 / h)) / 900 / Math.max(1, unidad * 0.98) : (2 * c.tv * asp * c.dz * f) / 390);
    const a = poner("A", rigEn("A", 1.4));
    const I = ancho ? [[-1.15, 0.9, 0.5], [1.2, 0.55, 0.55], [-1.2, -0.1, 0.6], [0.5, 1.25, 0.5], [1.2, -0.6, 0.45], [-0.45, 1.3, 0.6], [1.25, 0.95, 0.7]] : [[-1.4, 0.7, 0.5], [1.4, 0.5, 0.55], [-1.4, 0.1, 0.6], [0.6, 1.2, 0.5], [1.4, -0.1, 0.5], [-0.5, 1.2, 0.6], [1.4, 0.9, 0.7]];
    rutaI = I.map(([i, j, f]) => ({ de: enVista(i, j, f, a.dz, a.tv), medio: enVista(i * 0.5 + 0.12, j * 0.5 + 0.28, f + 0.18, a.dz, a.tv), s: px(a, 0.8) * (ancho ? 1.15 : 0.72) }));
    const sitios = (k: Toma, u: number, L: (Lugar | null)[]) => { const c = poner(k, rigEn(k, u)); return L.map((l) => l && ({ a: enVista(l[0], l[1], l[2], c.dz, c.tv), s: px(c, l[2]) * l[5], gy: rad(l[3]), gz: rad(l[4]), detras: !!l[6] })); };
    sitiosC = sitios("C", 3.6, ESTILO[modo()]); sitiosF = sitios("F", 7.4, LOGROS[modo()]);
  };

  const giro = new THREE.Quaternion(), e2 = new THREE.Euler();
  const toma = (k: Toma, u: number, px: number, py: number, tiempo: number) => {
    const t = TOMAS[k], r = rigEn(k, u), quieta = 1 / Math.max(1, r.m * 0.5);
    r.yaw += (px * 3.2 + Math.sin(tiempo * 0.5) * 0.35) * quieta; r.pitch += (-py * 2 + Math.cos(tiempo * 0.41) * 0.25) * quieta;
    const { tv } = poner(k, r);
    uni.T0.value = T[k]; uni.T1.value = T[`${k}1`] ?? T.A1; uni.TZ.value = T[`${k}z`]; uni.TF.value = T[`${k}f`]; uni.TG.value = T[`${k}g`] ?? T.Ag; uni.cerca1.value = t.r1 ? 1 : 0; uni.capas.value = t.capas ? 1 : 0; uni.lejos.value = t.lejos;
    if (t.r1) uni.r1.value.set(...t.r1);
    /* Muy cerca del ancla la escena se aplana a su distancia: puro acercamiento. */
    uni.plano.value.set(1 / -anclas[k].z, t.capas ? 0 : Math.max(k === "A" ? 0.6 : 0.82, suave(2.2, 4.6, r.m)));
    uni.cp.value.copy(cam.position); uni.R.value.setFromMatrix4(rot); uni.tv.value.set(tv * asp, tv); uni.tiempo.value = tiempo % 10;
    const paso = ((tan0 * asp) / TH / (W * rend.getPixelRatio())) / r.m, l = (x_: THREE.Texture, w: number) => Math.max(0, Math.log2(((x_.image as HTMLImageElement).width * paso) / w) - 0.45);
    uni.lod.value.set(l(T[k], 1), t.r1 ? l(T[`${k}1`], t.r1[2]) : 0);
    return tv;
  };
  const colgar = (m: Panel, S: Sitio, desde: THREE.Vector3 | null, p: number, tiempo: number, i: number) => {
    m.visible = !!S && p > 0.003; if (!m.visible || !S) return false;
    if (desde) m.position.lerpVectors(desde, S.a, p); else { m.position.copy(S.a); m.position.z += (1 - p) * S.s * 260; m.position.y -= (1 - p) * S.s * 60; }
    m.position.y += Math.sin(tiempo * 0.8 + i * 1.9) * S.s * 5;
    m.scale.setScalar(S.s * (desde ? Math.max(0.02, p) : 0.82 + 0.18 * p)); e2.set(Math.sin(tiempo * 0.55 + i) * 0.025, S.gy + Math.sin(tiempo * 0.43 + i * 2) * 0.03, S.gz); m.quaternion.setFromEuler(e2);
    m.material.uniforms.op.value = Math.min(1, p * 1.6); return true;
  };

  return {
    dibujar(u, px, py, tiempo) {
      medir(); if (!W || !H) return { chat: null };
      /* Si la máquina no llega, baja la resolución una sola vez por escalón. */
      const dt = tiempo - antes; antes = tiempo; if (dt < 0.2) { lentos = dt > 0.028 ? lentos + 1 : Math.max(0, lentos - 1); if (lentos > 45 && nitidez > 1) { nitidez = Math.max(1, nitidez - 0.4); lentos = 0; W = 0; medir(); } }
      const orden = (["A", "C", "F", "G"] as Toma[]).filter((k, i, L) => { const sig = L[i + 1] as "C" | "F" | "G" | undefined, yo = k === "A" ? -1 : PASES[k as "C"][0]; return u >= yo && (!sig || u < PASES[sig][1]); });
      rend.setRenderTarget(null); rend.clear();
      let chat: string | null = null;
      orden.forEach((k) => {
        const tv = toma(k, u, px, py, tiempo), P = k === "A" ? null : PASES[k as "C"], e = P ? limitar((u - P[0]) / (P[1] - P[0])) : 1;
        [iconos, estilo, logros].forEach((g) => g.forEach((m) => { m.visible = false; }));
        let hay = false;
        if (k === "A") iconos.forEach((g, i) => {
          const p = limitar((u - 0.72 - i * 0.1) / 0.72); g.visible = p > 0 && p < 1; if (!g.visible) return; hay = true;
          const { de, medio, s } = rutaI[i % rutaI.length], q = p * p * (3 - 2 * p), z = 1 - q;
          g.position.set(0, 0, 0).addScaledVector(de, z * z).addScaledVector(medio, 2 * z * q).addScaledVector(anclas.A, q * q);
          g.scale.setScalar(s * (1 - suave(0.5, 1, p) * 0.97)); e2.set(Math.sin(i + p * 3) * 0.28, Math.cos(i * 1.7 + p * 4) * 0.5, Math.sin(i * 2.1) * 0.2 * z); g.quaternion.copy(cam.quaternion).multiply(giro.setFromEuler(e2));
          g.material.uniforms.op.value = 1 - suave(0.93, 1, p);
        });
        if (k === "C") estilo.forEach((m, i) => { const t = i * 0.05, s = limitar((u - 2.62 - t) / 0.55), p = (1 - (1 - s) ** 3) * (1 - suave(4.12 + t * 0.5, 4.5 + t * 0.5, u)); hay = colgar(m, sitiosC[i], anclas.C, p, tiempo, i) || hay; });
        if (k === "F") logros.forEach((m, i) => { const t = [0, 0.12, 0.24, 0.36, 0.48][i], s = limitar((u - 6.22 - t) / 0.42), p = (1 - (1 - s) ** 3) * (1 - suave(7.85, 8.15, u)); if (sitiosF[i]) m.renderOrder = sitiosF[i]!.detras ? -8 + i * 0.1 : 30 + i; hay = colgar(m, sitiosF[i], null, p, tiempo, i) || hay; });
        persona.visible = k === "F" && hay;
        uni.hueco.value.z = 99;
        if (hay) { rend.setRenderTarget(detras); rend.clear(); rend.render(solaFoto, cam); rend.setRenderTarget(null); }
        if (P && e < 1) {
          /* La toma nueva nace del celular (o de ella) y crece hasta llenar la pantalla. */
          const de = k === "C" ? [0, 0] : k === "F" ? [asp > 1 ? -0.4 : 0, -0.1] : [0.34, -0.1];
          uni.hueco.value.set(mezclar(de[0], 0, e), mezclar(de[1], 0, e), 0.02 + e ** 1.55 * 6.4 * Math.max(1, asp * 0.8), asp);
        }
        rend.render(mundo, cam);
        if (k === "C") {
          const t = TOMAS.C, z = zDe(t.d, t.lejos), inv = cam.matrixWorldInverse;
          chat = proyectar(o.caja[0], o.caja[1], CUADRO.map(([a, b]) => {
            v.set((a - 0.5) * 2 * TH * z, (0.5 - b) * 2 * TP * z, -z).applyMatrix4(inv);
            return [((v.x / -v.z / (tv * asp)) * 0.5 + 0.5) * W, (0.5 - (v.y / -v.z / tv) * 0.5) * H] as [number, number];
          }));
        }
      });
      return { chat };
    },
    soltar() {
      Object.values(T).forEach((t) => t.dispose()); [...iconos, ...estilo, ...logros].forEach(soltarPanel);
      geoF.dispose(); [foto, persona, fotoB].forEach((m) => m.material.dispose()); detras.dispose(); rend.dispose();
    },
  };
}
