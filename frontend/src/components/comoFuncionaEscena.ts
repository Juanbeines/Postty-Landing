/**
 * El espacio 3D de «¿Cómo funciona?» (lo usa ComoFunciona.tsx).
 *
 * Tres tomas de la misma tarde: A (el loft, ella con el celular), C (la cámara
 * detrás del hombro) y F (el mismo plano que A, ya descansando). Cada una
 * viene con su profundidad, y un shader busca, para cada píxel, dónde corta el
 * rayo de la cámara a esa superficie: la cámara se puede correr, girar y
 * avanzar adentro de la foto. Nunca hay un fundido entre tomas: la cámara
 * entra en el celular hasta que lo oscuro llena la pantalla y sale por el
 * otro lado. `A1/A2`, `F1/F2` y `C1` son acercamientos alineados con la toma
 * grande; aparecen solos al acercarse, así el zoom nunca se ablanda.
 *
 * La cámara se describe siempre respecto del celular: `m` cuánto se agranda,
 * `sx, sy` en qué punto de la pantalla queda (-1…1) y `yaw, pitch` desde dónde
 * se lo mira.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { CORTE1, CORTE2, FIN, limitar, suave } from "./comoFuncionaRecorrido";

const DIR = "/como-funciona/";
/** Media apertura (tangente) de la foto: vertical y horizontal. */
const TP = 0.445;
const TH = (TP * 2752) / 1536;

type Toma = "A" | "C" | "F";
type Rig = { m: number; sx: number; sy: number; yaw: number; pitch: number; roll: number };
type Clave = [u: number, m: number | "tapa" | "chat", sx: number | "casa", sy: number, yaw: number, pitch: number];
type Rect = [number, number, number, number];

const TOMAS: Record<Toma, { ancla: [number, number]; d: number; lejos: number; tam: [number, number]; r1: Rect; r2?: Rect; capas?: boolean; camina: number }> = {
  A: { ancla: [0.5062, 0.4713], d: 0.141, lejos: 8, tam: [0.0086, 0.0128], camina: 0.3, r1: [0.385, 0.36, 0.24, 0.24], r2: [0.487, 0.4548, 0.0384, 0.0384] },
  C: { ancla: [0.5022, 0.4965], d: 0.363, lejos: 3.2, tam: [0.06, 0.24], camina: 0.22, r1: [0.36, 0.33, 0.3, 0.3], capas: true },
  F: { ancla: [0.5307, 0.6074], d: 0.247, lejos: 8, tam: [0.0115, 0.012], camina: 0.3, r1: [0.385, 0.4, 0.24, 0.24], r2: [0.51148, 0.5872, 0.0384, 0.0384] },
};
/** Esquinas del vidrio del celular en la toma C: ahí se apoya el chat. */
const ROLL = -6;
const CUADRO: [number, number][] = [[0.481, 0.3709], [0.542, 0.37866], [0.5235, 0.62403], [0.46217, 0.61269]];

const CLAVES: Record<"ancho" | "alto", Record<Toma, Clave[]>> = {
  ancho: {
    A: [[0, 1, "casa", 0, 0, 0], [0.75, 1.05, "casa", 0, -1.5, 0], [1.4, 2.5, 0.24, 0.16, -3, 1], [1.85, 2.9, 0.22, 0.14, 1.5, 0], [CORTE1, "tapa", 0, 0, 0, 0]],
    C: [[CORTE1, "tapa", 0, 0, 0, 0], [3.0, 1.22, -0.14, -0.02, 6, 1.2], [4.0, 1.42, -0.2, 0, -5, -1], [4.55, "chat", -0.36, 0, 0, 0], [5.5, "chat", -0.36, 0, 0, 0], [CORTE2, "tapa", 0, 0, 0, 0]],
    F: [[CORTE2, "tapa", 0, 0, 0, 0], [6.75, 2.45, -0.14, 0.02, -2.5, 0], [7.75, 2.65, -0.16, 0.02, 2, 0], [8.55, 1, "casa", 0, 0, 0], [FIN, 1, "casa", 0, 0, 0]],
  },
  alto: {
    A: [[0, 1, "casa", 0, 0, 0], [0.75, 1.05, "casa", 0, -1.5, 0], [1.4, 1.9, 0, 0.3, -3, 1], [1.85, 2.1, 0, 0.28, 1.5, 0], [CORTE1, "tapa", 0, 0, 0, 0]],
    C: [[CORTE1, "tapa", 0, 0, 0, 0], [3.0, 1.2, 0.05, 0.12, 6, 1], [4.0, 1.35, 0.1, 0.14, -5, -1], [4.55, "chat", 0, -0.27, 0, 0], [5.5, "chat", 0, -0.27, 0, 0], [CORTE2, "tapa", 0, 0, 0, 0]],
    F: [[CORTE2, "tapa", 0, 0, 0, 0], [6.75, 1.7, 0.3, -0.4, -2, 0], [7.75, 1.8, 0.3, -0.4, 2, 0], [8.55, 1, "casa", 0, 0, 0], [FIN, 1, "casa", 0, 0, 0]],
  },
};

const mezclar = (a: number, b: number, t: number) => a + (b - a) * t;
const zDe = (d: number, lejos: number) => 1 / (d * (1 - 1 / lejos) + 1 / lejos);

const VERT = `varying vec2 n; void main(){ n = position.xy; gl_Position = vec4(position.xy, 1., 1.); }`;
const FRAG = `
precision highp float;
varying vec2 n;
uniform sampler2D T0, T1, T2, TF, TG, TZ;
uniform vec3 cp; uniform mat3 R; uniform vec2 tv; uniform float lejos, capas, tiempo, n2;
uniform vec4 r1, r2; uniform vec3 lod; uniform vec2 plano;
const vec2 TT = vec2(${TH.toFixed(6)}, ${TP.toFixed(6)});
vec2 esp(vec2 u){ return clamp(1.-abs(1.-abs(u)), .001, .999); }
/* Capa 0 = la persona (recorte rígido: plano.x en A y F, el canal R en C).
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
  for(int i=0;i<12;i++) u = mix(u, en(d, cerca(u,c)), .55);
  return u;
}
float dentro(vec2 u, vec4 r, out vec2 q){ q = (u-r.xy)/r.zw; vec2 e = min(q, 1.-q); return smoothstep(0., .07, min(e.x,e.y)); }
vec3 lineal(vec3 c){ return mix(c/12.92, pow((c+.055)/1.055, vec3(2.4)), step(.04045, c)); }
void main(){
  vec3 d = R*vec3(n*tv, -1.); vec2 q, u = cortar(d, 0);
  vec4 c = textureLod(T0, esp(u), lod.x);
  float k = dentro(u, r1, q); if (k > 0.) c = mix(c, textureLod(T1, q, lod.y), k);
  if (n2 > .5) { k = dentro(u, r2, q); if (k > 0.) c = mix(c, textureLod(T2, q, lod.z), k); }
  vec3 col = c.rgb;
  float a = smoothstep(.06,.94,c.a);
  if (n2 > .5) a = max(a, dentro(u, r2, q));
  if (a < .995) {
    vec2 f = cortar(d, 1); vec3 b = textureLod(TF, esp(f), lod.x).rgb;
    if (capas < .5) { k = dentro(f, r1, q); if (k > 0.) b = mix(b, textureLod(TG, q, lod.y).rgb, k); }
    col = mix(b, c.rgb, a);
  }
  float g = fract(sin(dot(gl_FragCoord.xy + tiempo, vec2(12.9898,78.233)))*43758.5453);
  col += (g-.5)*.022;
  col *= 1. - .16*dot(n*.75, n*.75);
  gl_FragColor = vec4(lineal(clamp(col,0.,1.)), 1.);
  #include <colorspace_fragment>
}`;

function imagen(src: string) {
  return new Promise<HTMLImageElement>((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = src; });
}

/** La tarjeta de un post, con su etiqueta, dibujada en un canvas. */
async function tarjeta(src: string, etiqueta: string, color: string) {
  const im = await imagen(src), c = document.createElement("canvas"), x = c.getContext("2d")!;
  const W = 480, H = 600, M = 46, P = 74; c.width = W + M * 2; c.height = H + P + M * 2;
  x.shadowColor = "rgba(38,22,8,.42)"; x.shadowBlur = 38; x.shadowOffsetY = 16; x.fillStyle = "#fff";
  x.beginPath(); x.roundRect(M, M, W, H + P, 34); x.fill(); x.shadowColor = "transparent";
  x.save(); x.beginPath(); x.roundRect(M + 12, M + P, W - 24, H - 12, 24); x.clip();
  const e = Math.max((W - 24) / im.width, (H - 12) / im.height), w = im.width * e, h = im.height * e;
  x.drawImage(im, M + W / 2 - w / 2, M + P + (H - 12) / 2 - h / 2, w, h); x.restore();
  x.fillStyle = color; x.beginPath(); x.arc(M + 42, M + P / 2, 13, 0, 7); x.fill();
  x.fillStyle = "#0D1522"; x.font = "600 29px Outfit, sans-serif"; x.textBaseline = "middle"; x.fillText(etiqueta, M + 68, M + P / 2 + 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return { t, a: c.width / c.height };
}

async function logo(src: string) {
  const im = await imagen(src), c = document.createElement("canvas"); c.width = c.height = 256;
  const r = (im.width || 1) / (im.height || 1), w = r > 1 ? 236 : 236 * r, h = r > 1 ? 236 / r : 236;
  c.getContext("2d")!.drawImage(im, 128 - w / 2, 128 - h / 2, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** matrix3d que lleva una caja de w×h a cuatro puntos de la pantalla. */
function proyectar(w: number, h: number, p: [number, number][]) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const D = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / D, i = (dx1 * dy3 - dx3 * dy1) / D;
  const a = x1 - x0 + g * x1, b = x3 - x0 + i * x3, d = y1 - y0 + g * y1, e = y3 - y0 + i * y3;
  return `matrix3d(${[a / w, d / w, 0, g / w, b / h, e / h, 0, i / h, 0, 0, 1, 0, x0, y0, 0, 1].map((v) => v.toFixed(7)).join(",")})`;
}

export type Escena = {
  /** Dibuja el instante `u` del recorrido. Devuelve cuánto tapa lo oscuro. */
  dibujar(u: number, px: number, py: number, tiempo: number): { tapa: number; chat: string | null };
  soltar(): void;
};

export async function crearEscena(lienzo: HTMLCanvasElement, opciones: { logos: string[]; posts: [string, string, string][]; caja: [number, number] }): Promise<Escena> {
  const rend = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: "high-performance" });
  rend.toneMapping = THREE.NoToneMapping; rend.transmissionResolutionScale = 0.5;
  const mundo = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, 0.005, 60);
  const pm = new THREE.PMREMGenerator(rend), amb = new RoomEnvironment(); mundo.environment = pm.fromScene(amb, 0.03).texture; pm.dispose();

  const cargador = new THREE.TextureLoader();
  const tex = async (n: string, datos = false) => {
    const t = await cargador.loadAsync(`${DIR}${n}.webp`);
    t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = !datos; t.premultiplyAlpha = false;
    t.minFilter = datos ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter; return t;
  };
  const nombres = ["A", "A1", "A2", "Af", "Ag", "Az", "C", "C1", "Cf", "Cz", "F", "F1", "F2", "Ff", "Fg", "Fz"];
  const T = Object.fromEntries(await Promise.all(nombres.map(async (n) => [n, await tex(n, n.endsWith("z"))] as const))) as Record<string, THREE.Texture>;
  await document.fonts?.load("600 29px Outfit").catch(() => {});

  const uni: Record<string, THREE.IUniform> = {
    T0: { value: T.A }, T1: { value: T.A1 }, T2: { value: T.A2 }, TF: { value: T.Cf }, TG: { value: T.Ag }, TZ: { value: T.Az }, cp: { value: new THREE.Vector3() }, R: { value: new THREE.Matrix3() },
    tv: { value: new THREE.Vector2() }, lejos: { value: 8 }, capas: { value: 0 }, tiempo: { value: 0 }, n2: { value: 1 }, r1: { value: new THREE.Vector4() }, r2: { value: new THREE.Vector4() }, lod: { value: new THREE.Vector3() }, plano: { value: new THREE.Vector2() },
  };
  const foto = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: uni, depthTest: false, depthWrite: false }));
  foto.frustumCulled = false; foto.renderOrder = -10; mundo.add(foto);

  const geoV = new RoundedBoxGeometry(1, 1, 0.3, 6, 0.15);
  const vidrio = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 1, roughness: 0.1, thickness: 0.35, ior: 1.32, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.75, attenuationColor: new THREE.Color(0xeaf6ff), attenuationDistance: 2.5, specularIntensity: 0.9 });
  const geoP = new THREE.PlaneGeometry(1, 1);
  const iconos = await Promise.all(opciones.logos.map(async (s) => {
    const g = new THREE.Group(); g.add(new THREE.Mesh(geoV, vidrio));
    const l = new THREE.Mesh(geoP, new THREE.MeshBasicMaterial({ map: await logo(s), transparent: true, depthWrite: false })); l.scale.setScalar(0.56); l.position.z = 0.17; l.renderOrder = 5; g.add(l);
    g.visible = false; mundo.add(g); return g;
  }));
  const posts = await Promise.all(opciones.posts.map(async ([s, e, c]) => {
    const { t, a } = await tarjeta(s, e, c), m = new THREE.Mesh(geoP, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    m.userData.a = a; m.visible = false; mundo.add(m); return m;
  }));

  let W = 0, H = 0, asp = 1, tan0 = TP;
  const eul = new THREE.Euler(0, 0, 0, "YXZ"), rot = new THREE.Matrix4(), v = new THREE.Vector3();
  const anclas = Object.fromEntries((Object.keys(TOMAS) as Toma[]).map((k) => {
    const t = TOMAS[k], z = zDe(t.d, t.lejos); return [k, new THREE.Vector3((t.ancla[0] - 0.5) * 2 * TH * z, (0.5 - t.ancla[1]) * 2 * TP * z, -z)];
  })) as Record<Toma, THREE.Vector3>;

  const mChat = () => (asp > 1 ? (0.88 * tan0) / (0.25 * TP) : Math.min((0.84 * tan0 * asp) / (0.08 * TH), (0.63 * tan0) / (0.25 * TP)));
  const tapaDe = (k: Toma) => { const [w, h] = TOMAS[k].tam; return Math.max(1.25 * Math.max((tan0 * asp) / (w * TH), tan0 / (h * TP)), k === "C" ? mChat() * 3 : 0); };
  const rigEn = (k: Toma, u: number): Rig => {
    const K = CLAVES[asp > 1 ? "ancho" : "alto"][k];
    const val = (c: Clave): Rig => {
      const t = TOMAS[k];
      const m = c[1] === "tapa" ? tapaDe(k) : c[1] === "chat" ? mChat() : c[1];
      const casa = c[2] === "casa";
      return { m, sx: casa ? ((t.ancla[0] - 0.5) * 2 * TH) / (tan0 * asp) : (c[2] as number), sy: casa ? ((0.5 - t.ancla[1]) * 2 * TP) / tan0 : c[3], yaw: c[4], pitch: c[5], roll: c[1] === "chat" ? ROLL : 0 };
    };
    let i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++;
    const a = val(K[i]), b = val(K[i + 1]), t = limitar((u - K[i][0]) / (K[i + 1][0] - K[i][0]));
    /* Entrar y salir del celular: la velocidad no se frena en el cruce. */
    const e = K[i + 1][1] === "tapa" ? t * t * (2 - t) : K[i][1] === "tapa" ? 1 - (1 - t) ** 2 * (1 + t) : t * t * (3 - 2 * t);
    const en = (p: "sx" | "sy" | "yaw" | "pitch" | "roll") => mezclar(a[p], b[p], e);
    return { m: Math.exp(mezclar(Math.log(a.m), Math.log(b.m), e)), sx: en("sx"), sy: en("sy"), yaw: en("yaw"), pitch: en("pitch"), roll: en("roll") };
  };
  /** Pone la cámara; `avance` es cuánto del acercamiento es caminar y cuánto es lente. */
  const poner = (k: Toma, r: Rig) => {
    const A = anclas[k], zp = -A.z, avance = r.m > 1 ? r.m ** TOMAS[k].camina : r.m, dz = zp / avance, tv = (tan0 * avance) / r.m;
    eul.set(THREE.MathUtils.degToRad(r.pitch), THREE.MathUtils.degToRad(r.yaw), THREE.MathUtils.degToRad(r.roll)); rot.makeRotationFromEuler(eul);
    v.set(r.sx * tv * asp * dz, r.sy * tv * dz, -dz).applyMatrix4(rot); cam.position.copy(A).sub(v); cam.quaternion.setFromEuler(eul);
    cam.fov = THREE.MathUtils.radToDeg(Math.atan(tv)) * 2; cam.aspect = asp; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    return { dz, tv };
  };
  /** Un punto del mundo, dicho como «a esta altura de la pantalla y a esta distancia». */
  const enVista = (nx: number, ny: number, f: number, dz: number, tv: number) => new THREE.Vector3(nx * tv * asp * dz * f, ny * tv * dz * f, -dz * f).applyMatrix4(rot).add(cam.position);

  let rutaI: { de: THREE.Vector3; medio: THREE.Vector3; s: number }[] = [], rutaP: { a: THREE.Vector3; s: number; r: number }[] = [];
  const medir = () => {
    const w = lienzo.clientWidth, h = lienzo.clientHeight; if (w === W && h === H) return; W = w; H = h; asp = w / h;
    rend.setPixelRatio(Math.min(devicePixelRatio || 1, w < 768 ? 2 : 1.6)); rend.setSize(w, h, false);
    tan0 = Math.min(TP, TH / asp) * 0.95;
    const ancho = asp > 1, a = poner("A", rigEn("A", 1.45));
    const I = ancho ? [[-1.15, 0.9, 0.5], [1.2, 0.55, 0.55], [-1.2, -0.1, 0.6], [0.5, 1.25, 0.5], [1.2, -0.6, 0.45], [-0.45, 1.3, 0.6], [1.25, 0.95, 0.7]] : [[-1.4, 0.7, 0.5], [1.4, 0.5, 0.55], [-1.4, 0.1, 0.6], [0.6, 1.2, 0.5], [1.4, -0.1, 0.5], [-0.5, 1.2, 0.6], [1.4, 0.9, 0.7]];
    const lado = a.tv * a.dz * (ancho ? 0.3 : 0.24);
    rutaI = I.map(([x, y, f]) => ({ de: enVista(x, y, f, a.dz, a.tv), medio: enVista(x * 0.5 + 0.12, y * 0.5 + 0.28, f + 0.18, a.dz, a.tv), s: lado }));
    const c = poner("C", rigEn("C", 3.45));
    const P = ancho ? [[-0.5, 0.56, 0.62, 5], [-0.02, 0.66, 1.15, -3], [0.36, 0.56, 0.8, 4], [0.74, 0.62, 1.05, -5], [-0.62, -0.45, 0.6, -6], [0.0, -0.66, 0.72, 6]] : [[-0.62, 0.66, 0.75, 5], [0.05, 0.72, 1.1, -3], [0.66, 0.6, 0.8, 4], [-0.66, 0.16, 0.7, -5], [0.72, 0.08, 0.75, 6]];
    rutaP = P.map(([x, y, f, r]) => ({ a: enVista(x, y, f, c.dz, c.tv), s: c.tv * c.dz * f * (ancho ? 0.56 : 0.34), r }));
  };

  const quat = new THREE.Quaternion(), giro = new THREE.Quaternion(), e2 = new THREE.Euler();
  return {
    dibujar(u, px, py, tiempo) {
      medir(); if (!W || !H) return { tapa: 0, chat: null };
      const k: Toma = u < CORTE1 ? "A" : u < CORTE2 ? "C" : "F", t = TOMAS[k], r = rigEn(k, u);
      const quieta = 1 / Math.max(1, r.m * 0.5), tp = tapaDe(k);
      r.yaw += (px * 3.2 + Math.sin(tiempo * 0.5) * 0.35) * quieta; r.pitch += (-py * 2 + Math.cos(tiempo * 0.41) * 0.25) * quieta;
      const { dz, tv } = poner(k, r);
      uni.T0.value = T[k]; uni.T1.value = T[`${k}1`]; uni.T2.value = T[`${k}2`] ?? T.A2; uni.TZ.value = T[`${k}z`]; uni.TF.value = T[`${k}f`]; uni.TG.value = T[`${k}g`] ?? T.Ag; uni.n2.value = t.r2 ? 1 : 0; uni.capas.value = t.capas ? 1 : 0; uni.lejos.value = t.lejos;
      uni.r1.value.set(...t.r1); if (t.r2) uni.r2.value.set(...t.r2);
      /* Muy cerca del celular la escena se aplana a su distancia: puro acercamiento. */
      uni.plano.value.set(1 / -anclas[k].z, t.capas ? 0 : suave(1.7, 4.2, r.m));
      uni.cp.value.copy(cam.position); uni.R.value.setFromMatrix4(rot); uni.tv.value.set(tv * asp, tv); uni.tiempo.value = tiempo % 10;
      const paso = ((tan0 * asp) / TH / (W * rend.getPixelRatio())) / r.m, l = (n: number, w: number) => Math.max(0, Math.log2((n * paso) / w) - 0.35);
      const an = (x: THREE.Texture) => (x.image as HTMLImageElement).width;
      uni.lod.value.set(l(an(T[k]), 1), l(an(T[`${k}1`]), t.r1[2]), t.r2 ? l(an(T[`${k}2`]), t.r2[2]) : 0);

      iconos.forEach((g, i) => {
        const p = limitar((u - 0.78 - i * 0.1) / 0.72); g.visible = k === "A" && p > 0 && p < 1; if (!g.visible) return;
        const { de, medio, s } = rutaI[i % rutaI.length], e = p * p * (3 - 2 * p), q = 1 - e;
        g.position.set(0, 0, 0).addScaledVector(de, q * q).addScaledVector(medio, 2 * q * e).addScaledVector(anclas.A, e * e);
        g.scale.setScalar(s * (1 - suave(0.5, 1, p) * 0.96)); e2.set(Math.sin(i + p * 3) * 0.28, Math.cos(i * 1.7 + p * 4) * 0.5, Math.sin(i * 2.1) * 0.2 * q); g.quaternion.copy(cam.quaternion).multiply(giro.setFromEuler(e2));
      });
      posts.forEach((m, i) => {
        const R = rutaP[i], sale = suave(2.72 + i * 0.05, 3.18 + i * 0.05, u), vuelve = suave(3.92 + i * 0.03, 4.3 + i * 0.03, u), p = sale * (1 - vuelve);
        m.visible = k === "C" && !!R && p > 0.002; if (!m.visible) return;
        m.position.lerpVectors(anclas.C, R.a, p); m.position.y += Math.sin(tiempo * 0.9 + i * 1.9) * R.s * 0.025;
        m.scale.set(R.s * m.userData.a * p, R.s * p, 1); e2.set(Math.sin(tiempo * 0.6 + i) * 0.03, (R.a.x < anclas.C.x ? 0.22 : -0.16) * p, THREE.MathUtils.degToRad(R.r)); m.quaternion.copy(quat.identity()).multiply(giro.setFromEuler(e2));
      });
      rend.render(mundo, cam);

      let chat: string | null = null;
      if (k === "C") {
        const z = zDe(t.d, t.lejos), inv = cam.matrixWorldInverse;
        chat = proyectar(opciones.caja[0], opciones.caja[1], CUADRO.map(([a, b]) => {
          v.set((a - 0.5) * 2 * TH * z, (0.5 - b) * 2 * TP * z, -z).applyMatrix4(inv);
          return [((v.x / -v.z / (tv * asp)) * 0.5 + 0.5) * W, (0.5 - (v.y / -v.z / tv) * 0.5) * H] as [number, number];
        }));
      }
      const lm = Math.log(r.m / tp);
      void dz; return { tapa: suave(Math.log(k === "C" ? 0.42 : 0.2), Math.log(0.8), lm), chat };
    },
    soltar() {
      Object.values(T).forEach((x) => x.dispose()); posts.forEach((m) => { m.material.map?.dispose(); m.material.dispose(); });
      geoV.dispose(); geoP.dispose(); vidrio.dispose(); foto.geometry.dispose(); (foto.material as THREE.Material).dispose(); mundo.environment?.dispose(); rend.dispose();
    },
  };
}
