/**
 * Una toma de la película, atada al scroll.
 *
 * Tiene que andar en cualquier aparato, así que hay tres versiones: la de 2K,
 * una liviana (720p, un sexto de lo que pesa) y fotos sueltas, que no usan el
 * chip de video. Se arranca con la que el aparato promete aguantar
 * (`nivelInicial`) y, si en vivo no llega, se baja sola a la siguiente sin
 * cortar lo que se ve. Nunca se vuelve a subir.
 *
 * Buscar cuadros en un <video> (`currentTime`) es lento en los celulares: en
 * iPhone cada salto tarda varios cuadros de pantalla y se ve trabado. Por eso
 * acá los cuadros se decodifican a mano: un índice hecho de antemano
 * (comoFuncionaIndice.ts) dice dónde está cada uno adentro del archivo y van
 * directo al chip de video (WebCodecs). Cada pocos hay uno clave, así ir para
 * atrás o saltar cuesta poco, y se puede mirar mientras baja. Donde la película
 * va lenta hay más cuadros por segundo (`mapa`): siempre hay uno nuevo para
 * mostrar.
 *
 * Sin WebCodecs van las fotos. `en()` dice qué
 * cuadro se está viendo de verdad (en segundos): con ése se ubican los vidrios
 * y el chat, para que nada se despegue de la imagen.
 */
import * as THREE from "three";
import { FOTOS, FOTOS_POR_SEGUNDO, INDICES, type Indice } from "./comoFuncionaIndice";

export type Tramo = { tex: () => THREE.Texture; listo: () => boolean; en: () => number; /** Ya se bajó lo que hace falta para mostrar lo pedido. */ puede: () => boolean; pedir: () => void; ir: (s: number) => void; soltar: () => void };
/** A qué ritmo van escritos los cuadros en el archivo (no es a cuál se muestran). */
const FPS = 48;
type Mapa = Indice["mapa"];
/** Qué cuadro toca en cada segundo de la película, con decimales, y al revés. */
const cuadroEn = (m: Mapa, s: number) => { let i = m.length - 1; while (i > 0 && s < m[i][1]) i--; return m[i][0] + (s - m[i][1]) * m[i][2]; };
const segundoDe = (m: Mapa, n: number) => { let i = m.length - 1; while (i > 0 && n < m[i][0]) i--; return m[i][1] + (n - m[i][0]) / m[i][2]; };

/** Qué versión se usa: 0 = 2K, 1 = liviana, 2 = fotos. La comparten las dos tomas. */
export type Nivel = { valor: number };

/** Con cuál arrancar, según lo que el aparato dice de sí mismo. */
export async function nivelInicial(chico: boolean): Promise<number> {
  if (typeof VideoDecoder === "undefined") return 2;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
  const red = nav.connection, tactil = matchMedia("(pointer: coarse)").matches, apple = /iPhone|iPad|Macintosh/.test(nav.userAgent);
  if (red?.saveData || /2g|3g/.test(red?.effectiveType ?? "")) return 1;
  if ((nav.deviceMemory ?? 8) <= 4 || (!apple && (nav.hardwareConcurrency || 8) <= 4)) return 1;
  // Las tablets Android: pantalla de compu con chip de celular.
  if (tactil && !chico && !apple) return 1;
  try {
    const x = INDICES[chico ? "m/toma1-v3" : "toma1-v3"];
    const r = await nav.mediaCapabilities.decodingInfo({ type: "file", video: { contentType: `video/mp4; codecs="${x.codec}"`, width: x.w, height: x.h, bitrate: chico ? 5e6 : 16e6, framerate: 60 } });
    if (!r.supported || !r.smooth || (tactil && !r.powerEfficient)) return 1;
  } catch { /* no sabe contestar: se mide en vivo */ }
  return 0;
}

/** Cuánto puede quedar atrás la imagen (en segundos de película) y por cuánto tiempo antes de bajar de versión. */
const ATRASO = 0.3, PACIENCIA = 0.9;

export function crearTramo(dir: string, m: "" | "m/", toma: "toma1" | "toma2", nivel: Nivel): Tramo {
  const hacer = (n: number): Tramo => {
    if (n >= 2) return conFotos(`${dir}${m}${toma}-fotos.bin`, FOTOS[m + toma]);
    const nombre = n ? `${toma}-l` : toma === "toma1" ? "toma1-v3" : "toma2-48";
    return conDecodificador(`${dir}${m}${nombre}.mp4`, INDICES[m + nombre], () => bajarA(n + 1));
  };
  let es = nivel.valor, motor = hacer(es), viene: Tramo | null = null, seg = 0, pedido = false, vivo = true, tarde = 0, antes = 0;
  const bajarA = (n: number) => { if (n <= 2) nivel.valor = Math.max(nivel.valor, n); };
  return {
    // La que venía queda a la vista hasta que la nueva tenga algo para mostrar.
    tex: () => motor.tex(), listo: () => motor.listo(), en: () => motor.en(), puede: () => motor.puede(),
    pedir() { pedido = true; (viene ?? motor).pedir(); },
    ir(s) {
      if (!vivo) return; const salto = Math.abs(s - seg) > 0.08; seg = s;
      if (nivel.valor > es) { es = nivel.valor; viene?.soltar(); viene = hacer(es); if (pedido) viene.pedir(); tarde = 0; }
      motor.ir(seg); viene?.ir(seg);
      if (viene?.listo()) { motor.soltar(); motor = viene; viene = null; }
      /* Ya bajó y aun así la imagen no llega: este aparato no puede con esta versión.
         En medio de un dedazo cuenta poco: ahí cualquiera queda un instante atrás. */
      const ahora = performance.now(), dt = Math.min(0.1, (ahora - antes) / 1000); antes = ahora;
      const v = viene ?? motor; tarde = v.puede() && (!v.listo() || Math.abs(v.en() - s) > ATRASO) ? tarde + dt * (salto ? 0.25 : 1) : Math.max(0, tarde - dt / 2);
      if (tarde > PACIENCIA) { tarde = 0; bajarA(es + 1); }
    },
    soltar() { vivo = false; motor.soltar(); viene?.soltar(); },
  };
}

const preparar = <T extends THREE.Texture>(t: T) => { t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.flipY = true; return t; };

function conDecodificador(src: string, x: Indice, fallar: () => void): Tramo {
  const tex = preparar(new THREE.VideoFrameTexture()), N = x.tam.length, M = x.mapa, clave = new Int32Array(N), donde = new Array<number>(N);
  x.tam.reduce((a, t, i) => { donde[i] = a; return a + t; }, x.desde);
  for (let i = 0, j = 0; i < N; i++) { if (x.claves[j + 1] === i) j++; clave[i] = x.claves[j]; }
  const config: VideoDecoderConfig = { codec: x.codec, codedWidth: x.w, codedHeight: x.h, description: Uint8Array.from(atob(x.config), (c) => c.charCodeAt(0)), optimizeForLatency: true };
  let datos: Uint8Array | null = null, bajado = 0, pedido = false, vivo = true, dec: VideoDecoder | null = null, fallas = 0;
  /* `quiero`: el que toca ahora. `dado`: el último pedido al decodificador.
     `cola`: los ya listos que esperan su momento. Se pide un poco por adelantado:
     así cada cuadro sale justo en su refresco y no cuando el chip termina. */
  let quiero = 0, fAntes = 0, dado = -1, visto = -1, desdeClave = true, piso = 0, llego = 0, guardado: VideoFrame | null = null;
  let cola: { i: number; f: VideoFrame }[] = [];
  const corte = new AbortController(), vaciar = () => { cola.forEach((c) => c.f.close()); cola = []; };

  /* Los cuadros abiertos salen de un pozo chico (en algunos Android, cuatro): uno
     que ya no sirve y queda guardado tranca al decodificador para siempre. */
  const sirve = (i: number) => i <= dado && (quiero < visto ? i >= piso : i > visto);

  const armar = () => {
    const d = new VideoDecoder({
      output(f) {
        if (!vivo || d !== dec) { f.close(); return; }
        const i = Math.round((f.timestamp * FPS) / 1e6); llego = performance.now();
        if (!sirve(i)) { f.close(); return; }
        // Sólo el más nuevo de los que ya pasaron: los de atrás no se van a ver.
        cola = cola.filter((c) => { const va = sirve(c.i) && (c.i > quiero || i > quiero || c.i > i); if (!va) c.f.close(); return va; });
        cola.push({ i, f });
      },
      error() { if (d !== dec || !vivo) return; dec = null; vaciar(); if (++fallas > 3) fallar(); },
    });
    d.configure(config); dec = d; desdeClave = true; dado = -1; vaciar();
  };
  // Subido a la placa, el cuadro se libera: el decodificador tiene pocos.
  tex.onUpdate = () => { guardado?.close(); guardado = null; };
  /** Muestra el último listo que no se pase de `n`. Yendo para atrás, los de paso (desde el clave) no se ven. */
  const mostrar = (n: number) => {
    cola = cola.filter((c) => { const va = sirve(c.i); if (!va) c.f.close(); return va; });
    let mejor = -1; for (const { i } of cola) if (i <= n && i > mejor) mejor = i;
    if (mejor >= 0 && mejor !== visto) {
      guardado?.close(); guardado = null; visto = mejor; const sigue: typeof cola = [];
      for (const c of cola) { if (c.i === mejor && !guardado) guardado = c.f; else if (c.i > mejor) sigue.push(c); else c.f.close(); }
      cola = sigue; if (guardado) tex.setFrame(guardado);
    }
  };

  return {
    tex: () => tex, listo: () => visto >= 0, en: () => segundoDe(M, Math.max(0, visto)), puede: () => !!datos && donde[quiero] + x.tam[quiero] <= bajado,
    pedir() {
      if (pedido) return; pedido = true;
      (async () => {
        if (!(await VideoDecoder.isConfigSupported(config)).supported) return fallar();
        const r = await fetch(src, { signal: corte.signal }); if (!r.ok || !r.body) throw new Error(String(r.status));
        const b = new Uint8Array(x.bytes), lector = r.body.getReader(); datos = b; bajado = 0; const t0 = performance.now();
        for (;;) { const { done, value } = await lector.read(); if (done || !vivo) break; if (bajado + value.length > b.length) return fallar(); b.set(value, bajado); bajado += value.length;
          // Conexión lenta: a este paso tardaría más que la película. Mejor la liviana.
          const t = (performance.now() - t0) / 1000; if (x.bytes > 5e6 && t > 1.5 && (t * b.length) / bajado > 14) { corte.abort(); return fallar(); } }
      })().catch((e) => { if (!vivo) return; console.warn("[como-funciona] tramo", src, e); datos = null; window.setTimeout(() => { pedido = false; }, 6000); });
    },
    ir(s) {
      /* Si viene avanzando parejo, sigue parejo: redondear cada vez repetía uno
         y salteaba el siguiente. */
      const f = Math.min(N - 1, Math.max(0, cuadroEn(M, s))), era = quiero, sigue = quiero + Math.round(f - fAntes);
      fAntes = f; quiero = Math.abs(f - sigue) < 0.8 ? Math.min(N - 1, Math.max(0, sigue)) : Math.round(f);
      if (!datos) return;
      const bajo = (i: number) => donde[i] + x.tam[i] <= bajado;
      let n = quiero; while (n > 0 && !bajo(n)) n--;
      if (!bajo(n)) return;
      if (!dec || dec.state === "closed") armar();
      const d = dec!, paso = quiero - era;
      let hasta = n; const tope = paso < 0 ? n : Math.min(N - 1, n + Math.min(7, 2 + Math.max(1, paso) * 2)); while (hasta < tope && bajo(hasta + 1)) hasta++;
      const esta = n === visto || cola.some((c) => c.i === n), enCamino = !desdeClave && n <= dado && n > Math.max(visto, piso - 1);
      let a = dado + 1;
      if (!(esta || enCamino || (!desdeClave && n > dado && (n - dado <= 12 || clave[n] <= dado)))) { a = clave[n]; piso = n; llego = performance.now(); } else if (desdeClave) a = hasta + 1;
      if (a <= hasta && d.decodeQueueSize <= 12) {
        for (let i = a; i <= hasta; i++) d.decode(new EncodedVideoChunk({ type: clave[i] === i ? "key" : "delta", timestamp: Math.round((i * 1e6) / FPS), data: datos.subarray(donde[i], donde[i] + x.tam[i]) }));
        dado = hasta; desdeClave = false;
      }
      mostrar(n);
      /* Algunos decodificadores retienen los últimos: si no queda nada en camino y no llegan, se los pide. */
      if (visto !== n && !desdeClave && d.decodeQueueSize === 0 && performance.now() - llego > 180) { llego = performance.now(); desdeClave = true; d.flush().catch(() => {}); }
    },
    soltar() { vivo = false; corte.abort(); if (dec && dec.state !== "closed") dec.close(); dec = null; vaciar(); guardado?.close(); guardado = null; datos = null; tex.dispose(); },
  };
}

/** La misma película en fotos, ocho por segundo: no necesita ningún chip de video. */
function conFotos(src: string, tam: number[]): Tramo {
  const tex = preparar(new THREE.Texture()), N = tam.length, donde: number[] = []; const total = tam.reduce((a, t, i) => { donde[i] = a; return a + t; }, 0);
  let datos: Uint8Array | null = null, bajado = 0, pedido = false, vivo = true, quiero = 0, visto = -1;
  const listas = new Map<number, HTMLImageElement>(), abriendo = new Set<number>(), corte = new AbortController();
  const hay = (i: number) => !!datos && donde[i] + tam[i] <= bajado;
  const abrir = (i: number) => {
    if (i < 0 || i >= N || !hay(i) || listas.has(i) || abriendo.has(i) || abriendo.size > 2) return;
    abriendo.add(i); const im = new Image(), url = URL.createObjectURL(new Blob([datos!.slice(donde[i], donde[i] + tam[i])], { type: "image/webp" })); im.src = url;
    im.decode().then(() => { if (vivo) listas.set(i, im); }).catch(() => {}).finally(() => { abriendo.delete(i); URL.revokeObjectURL(url); });
  };
  return {
    tex: () => tex, listo: () => visto >= 0, en: () => Math.max(0, visto) / FOTOS_POR_SEGUNDO, puede: () => hay(quiero),
    pedir() {
      if (pedido) return; pedido = true;
      (async () => {
        const r = await fetch(src, { signal: corte.signal }); if (!r.ok || !r.body) throw new Error(String(r.status));
        const b = new Uint8Array(total), lector = r.body.getReader(); datos = b; bajado = 0;
        for (;;) { const { done, value } = await lector.read(); if (done || !vivo || bajado + value.length > total) break; b.set(value, bajado); bajado += value.length; }
      })().catch((e) => { if (!vivo) return; console.warn("[como-funciona] fotos", src, e); datos = null; window.setTimeout(() => { pedido = false; }, 6000); });
    },
    ir(s) {
      const n = Math.min(N - 1, Math.max(0, Math.round(s * FOTOS_POR_SEGUNDO))), va = n < quiero ? -1 : 1; quiero = n;
      let q = n; while (q > 0 && !hay(q)) q--;
      abrir(q); abrir(q + va); abrir(q + 2 * va);
      let mejor = visto; for (const i of listas.keys()) if (mejor < 0 || Math.abs(i - q) < Math.abs(mejor - q)) mejor = i;
      if (mejor !== visto && mejor >= 0) { visto = mejor; tex.image = listas.get(mejor)!; tex.needsUpdate = true; }
      for (const i of listas.keys()) if (listas.size > 8 && i !== visto && Math.abs(i - q) > 3) listas.delete(i);
    },
    soltar() { vivo = false; corte.abort(); listas.clear(); datos = null; tex.dispose(); },
  };
}
