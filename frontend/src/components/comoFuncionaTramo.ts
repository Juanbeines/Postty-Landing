/**
 * Una toma de la película, atada al scroll.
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
 * Sin WebCodecs, o si falla, queda el <video> de siempre. `en()` dice qué
 * cuadro se está viendo de verdad (en segundos): con ése se ubican los vidrios
 * y el chat, para que nada se despegue de la imagen.
 */
import * as THREE from "three";
import type { Indice } from "./comoFuncionaIndice";

export type Tramo = { tex: () => THREE.Texture; listo: () => boolean; en: () => number; pedir: () => void; ir: (s: number) => void; soltar: () => void };
/** A qué ritmo van escritos los cuadros en el archivo (no es a cuál se muestran). */
const FPS = 48;
type Mapa = Indice["mapa"];
/** Qué cuadro toca en cada segundo de la película, con decimales, y al revés. */
const cuadroEn = (m: Mapa, s: number) => { let i = m.length - 1; while (i > 0 && s < m[i][1]) i--; return m[i][0] + (s - m[i][1]) * m[i][2]; };
const segundoDe = (m: Mapa, n: number) => { let i = m.length - 1; while (i > 0 && n < m[i][0]) i--; return m[i][1] + (n - m[i][0]) / m[i][2]; };

export function crearTramo(src: string, indice: Indice): Tramo {
  if (typeof VideoDecoder === "undefined") return conVideo(src, indice.mapa);
  let motor: Tramo | null = null, seg = 0, pedido = false, vivo = true;
  const cambiar = () => { if (!vivo) return; motor?.soltar(); motor = conVideo(src, indice.mapa); if (pedido) motor.pedir(); motor.ir(seg); };
  motor = conDecodificador(src, indice, cambiar);
  return {
    tex: () => motor!.tex(), listo: () => motor!.listo(), en: () => motor!.en(),
    pedir() { pedido = true; motor!.pedir(); }, ir(s) { seg = s; motor!.ir(s); }, soltar() { vivo = false; motor!.soltar(); },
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
  let quiero = 0, fAntes = 0, dado = -1, visto = -1, desdeClave = true, piso = 0, espera = 0, guardado: VideoFrame | null = null;
  let cola: { i: number; f: VideoFrame }[] = [];
  const corte = new AbortController(), vaciar = () => { cola.forEach((c) => c.f.close()); cola = []; };

  const armar = () => {
    const d = new VideoDecoder({
      output(f) {
        if (!vivo || d !== dec) { f.close(); return; }
        cola.push({ i: Math.round((f.timestamp * FPS) / 1e6), f });
        if (cola.length > 10) cola.shift()!.f.close();
      },
      error() { if (d !== dec || !vivo) return; dec = null; vaciar(); if (++fallas > 3) fallar(); },
    });
    d.configure(config); dec = d; desdeClave = true; dado = -1; vaciar();
  };
  // Subido a la placa, el cuadro se libera: el decodificador tiene pocos.
  tex.onUpdate = () => { guardado?.close(); guardado = null; };
  /** Muestra el último listo que no se pase de `n`. Yendo para atrás, los de paso (desde el clave) no se ven. */
  const mostrar = (n: number) => {
    let mejor = -1; const atras = n < visto;
    for (const { i } of cola) if (i <= n && i > mejor && (atras ? i >= piso : i > visto)) mejor = i;
    if (mejor >= 0 && mejor !== visto) {
      guardado?.close(); guardado = null; visto = mejor; const sigue: typeof cola = [];
      for (const c of cola) { if (c.i === mejor && !guardado) guardado = c.f; else if (c.i > mejor) sigue.push(c); else c.f.close(); }
      cola = sigue; if (guardado) tex.setFrame(guardado);
    }
  };

  return {
    tex: () => tex, listo: () => visto >= 0, en: () => segundoDe(M, Math.max(0, visto)),
    pedir() {
      if (pedido) return; pedido = true;
      (async () => {
        if (!(await VideoDecoder.isConfigSupported(config)).supported) return fallar();
        const r = await fetch(src, { signal: corte.signal }); if (!r.ok || !r.body) throw new Error(String(r.status));
        const b = new Uint8Array(x.bytes), lector = r.body.getReader(); datos = b; bajado = 0;
        for (;;) { const { done, value } = await lector.read(); if (done || !vivo) break; if (bajado + value.length > b.length) return fallar(); b.set(value, bajado); bajado += value.length; }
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
      if (!(esta || enCamino || (!desdeClave && n > dado && (n - dado <= 12 || clave[n] <= dado)))) { a = clave[n]; piso = n; espera = 0; } else if (desdeClave) a = hasta + 1;
      if (a <= hasta && d.decodeQueueSize <= 12) {
        for (let i = a; i <= hasta; i++) d.decode(new EncodedVideoChunk({ type: clave[i] === i ? "key" : "delta", timestamp: Math.round((i * 1e6) / FPS), data: datos.subarray(donde[i], donde[i] + x.tam[i]) }));
        dado = hasta; desdeClave = false;
      }
      mostrar(n);
      /* Algunos decodificadores retienen los últimos: se los pide. */
      if (visto === n || desdeClave) espera = 0; else if (++espera > 8) { espera = 0; desdeClave = true; d.flush().catch(() => {}); }
    },
    soltar() { vivo = false; corte.abort(); if (dec && dec.state !== "closed") dec.close(); dec = null; vaciar(); guardado?.close(); guardado = null; datos = null; tex.dispose(); },
  };
}

function conVideo(src: string, M: Mapa): Tramo {
  const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.preload = "auto"; v.disablePictureInPicture = true;
  const tex = preparar(new THREE.VideoTexture(v));
  let pedido = false, url = "", quiero = 0, visto = 0, hay = false, vivo = true, cebado = false;
  const buscar = () => { if (!v.seeking && v.duration && Math.abs(v.currentTime - quiero) > 0.012) v.currentTime = quiero; };
  v.addEventListener("seeked", () => { hay = true; visto = segundoDe(M, Math.floor(v.currentTime * FPS + 0.02)); tex.needsUpdate = true; buscar(); });
  v.addEventListener("loadeddata", () => { v.currentTime = Math.max(0.001, quiero); });
  // iOS no decodifica hasta un gesto: el primer toque lo ceba.
  const cebar = () => { if (cebado || !url) return; cebado = true; v.play().then(() => v.pause()).catch(() => { cebado = false; }); };
  addEventListener("touchend", cebar, { passive: true });
  return {
    tex: () => tex, listo: () => hay, en: () => visto,
    pedir() {
      if (pedido) return; pedido = true;
      fetch(src).then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status))))).then((b) => { if (!vivo) return; url = URL.createObjectURL(b); v.src = url; v.load(); }).catch((e) => { console.warn("[como-funciona] tramo", src, e); window.setTimeout(() => { pedido = false; }, 6000); });
    },
    ir(s) { quiero = Math.max(0.001, (cuadroEn(M, s) + 0.5) / FPS); if (v.duration) { quiero = Math.min(v.duration - 0.03, quiero); buscar(); } },
    soltar() { vivo = false; removeEventListener("touchend", cebar); v.removeAttribute("src"); v.load(); if (url) URL.revokeObjectURL(url); tex.dispose(); },
  };
}
