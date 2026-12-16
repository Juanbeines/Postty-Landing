/**
 * Una toma de la película, atada al scroll.
 *
 * El video se baja entero (blob) y se recorre cuadro por cuadro: va codificado
 * con un cuadro clave cada muy pocos, así cada salto se resuelve al toque hacia
 * adelante y hacia atrás. `en()` dice qué cuadro se está viendo de verdad (en segundos): con
 * ése se ubican los vidrios y el chat, para que nada se despegue del cuadro.
 */
import * as THREE from "three";

export type Tramo = { tex: THREE.Texture; listo: () => boolean; en: () => number; pedir: () => void; ir: (s: number) => void; soltar: () => void };

export function crearTramo(src: string): Tramo {
  const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.preload = "auto"; v.disablePictureInPicture = true;
  const tex = new THREE.VideoTexture(v); tex.colorSpace = THREE.NoColorSpace; tex.generateMipmaps = false; tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.flipY = true;
  let pedido = false, url = "", quiero = 0, visto = 0, hay = false, vivo = true, cebado = false;
  const buscar = () => { if (!v.seeking && v.duration && Math.abs(v.currentTime - quiero) > 0.012) v.currentTime = quiero; };
  v.addEventListener("seeked", () => { hay = true; visto = Math.floor(v.currentTime * 24 + 0.02) / 24; tex.needsUpdate = true; buscar(); });
  v.addEventListener("loadeddata", () => { v.currentTime = Math.max(0.001, quiero); });
  // iOS no decodifica hasta un gesto: el primer toque lo ceba.
  const cebar = () => { if (cebado || !url) return; cebado = true; v.play().then(() => v.pause()).catch(() => { cebado = false; }); };
  addEventListener("touchend", cebar, { passive: true });
  return {
    tex, listo: () => hay, en: () => visto,
    pedir() {
      if (pedido) return; pedido = true;
      fetch(src).then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status))))).then((b) => { if (!vivo) return; url = URL.createObjectURL(b); v.src = url; v.load(); }).catch((e) => { console.warn("[como-funciona] tramo", src, e); window.setTimeout(() => { pedido = false; }, 6000); });
    },
    ir(s) { quiero = Math.max(0.001, s); if (v.duration) { quiero = Math.min(v.duration - 0.03, quiero); buscar(); } },
    soltar() { vivo = false; removeEventListener("touchend", cebar); v.removeAttribute("src"); v.load(); if (url) URL.revokeObjectURL(url); tex.dispose(); },
  };
}
