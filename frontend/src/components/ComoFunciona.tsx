"use client";

/**
 * ComoFunciona — «¿Cómo funciona?» en una sola toma que se mueve con el scroll.
 *
 * La escena no entra con un corte: aparece adentro de la página, con un borde
 * suave que crece hasta llenar la pantalla. Desde ahí la sección mide varias
 * pantallas y su escenario es sticky: la página queda quieta y el scroll lleva
 * la cámara por el loft (ver comoFuncionaEscena.ts): las redes entran al
 * celular → su estilo a un lado y la competencia al otro → el chat, donde el
 * pedido se dicta y se envía → ella se va y quedan los logros, en vidrio → la
 * prueba gratis en el centro.
 *
 * Textos, chat y prueba son HTML; los paneles de vidrio viven en la escena.
 * Todo se escribe en el DOM desde un solo requestAnimationFrame, que corre sólo
 * con la sección a la vista. Con «reducir movimiento» o sin WebGL2 se ve la
 * misma historia, quieta.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { useCopy } from "@/i18n/locale";
import TrialInline from "@/components/TrialInline";
import { pausarRegalo } from "@/lib/giftDiscount";
import ComoFuncionaChat, { Pulpo, type FaseChat } from "./ComoFuncionaChat";
import type { Escena } from "./comoFuncionaEscena";
import { FIN, limitar, suave } from "./comoFuncionaRecorrido";

const COPY = {
  es: {
    titulo: "¿Cómo funciona?",
    pasos: [
      { t: "Conectás tus redes y tu tienda", s: "Postty entra con tu permiso y conoce tu marca." },
      { t: "Aprende tu estilo", t2: "Analiza a tu competencia", s: "Tus colores, tu letra y tus productos.", s2: "Qué publican y qué les funciona." },
      { t: "Publicás con un audio o un clic", s: "Se lo decís al chat, como a alguien de tu equipo." },
      { t: "Postty aprende qué funcionó", s: "Y mejora tus campañas y tus redes mientras vos hacés otra cosa." },
    ],
    chat: { vacio: "¿Qué hacemos hoy?", pedido: "Postty, publicá 10 reels y lanzá mi campaña en Meta", enviar: "Enviar", listo: "Listo, ya está" },
    escena: {
      colores: "Tus colores", letra: "Tu letra", productos: "Tus productos",
      rivales: [["Tu competencia", "Activo hace 4 meses"], ["Tu competencia", "Su promo: 2x1"], ["Tu competencia", "Su mejor titular"]] as [string, string][],
      campania: ["Campaña publicada", "Meta Ads"] as [string, string], reels: "10 reels programados", dias: "LMMJVSD", gusta: ["+1.000", "me gusta"] as [string, string],
      venta: ["Nueva venta", "Llegó desde tu campaña"] as [string, string], mejor: ["Tu mejor anuncio", "Ya preparo más así"] as [string, string],
    },
    prueba: "Probá Postty gratis con tu marca",
  },
  en: {
    titulo: "How does it work?",
    pasos: [
      { t: "Connect your socials and your store", s: "Postty comes in with your permission and gets to know your brand." },
      { t: "It learns your style", t2: "It studies your competitors", s: "Your colors, your type and your products.", s2: "What they post and what works for them." },
      { t: "Publish with a voice note or a click", s: "Tell the chat, like you would tell someone on your team." },
      { t: "Postty learns what worked", s: "And improves your campaigns and socials while you do something else." },
    ],
    chat: { vacio: "What are we doing today?", pedido: "Postty, publish 10 reels and launch my Meta campaign", enviar: "Send", listo: "Done, it's live" },
    escena: {
      colores: "Your colors", letra: "Your type", productos: "Your products",
      rivales: [["Your competitor", "Running for 4 months"], ["Your competitor", "Their offer: 2 for 1"], ["Your competitor", "Their best headline"]] as [string, string][],
      campania: ["Campaign published", "Meta Ads"] as [string, string], reels: "10 reels scheduled", dias: "MTWTFSS", gusta: ["+1,000", "likes"] as [string, string],
      venta: ["New sale", "It came from your campaign"] as [string, string], mejor: ["Your best ad", "Making more like it"] as [string, string],
    },
    prueba: "Try Postty free with your brand",
  },
};

const LOGOS = ["instagram", "tiendanube", "meta", "tiktok", "mercadolibre", "google-ads", "facebook"].map((l) => `/logos/${l}.svg`);
/** Cuándo entra y cuándo sale cada texto, en pantallas de scroll. */
const TIEMPOS: [number, number][] = [[-1, 0.7], [0.98, 2.15], [2.95, 4.3], [4.5, 6.1], [6.4, 8.05]];
const PANTALLA = 62; // svh de scroll por cada «pantalla» del recorrido
const CAJA: [number, number] = [360, 801];

/** El borde con el que la escena aparece adentro de la página (e: 0 nada, 1 toda). */
function portal(e: number) {
  const b = (x: number, y: number, rx: number, ry: number) => `radial-gradient(${(rx * e + 46 * Math.min(1, e * 5)).toFixed(1)}% ${(ry * e + 2).toFixed(1)}% at ${x}% ${y}%, #000 ${(e * e * 74).toFixed(1)}%, rgba(0,0,0,.5) ${(34 + e * 46).toFixed(1)}%, transparent 100%)`;
  return [b(50, 106 - e * 36, 130, 168), b(26, 112 - e * 24, 80, 120), b(78, 110 - e * 30, 78, 138)].join(",");
}

function Prueba({ titulo }: { titulo: string }) {
  return (
    <div className="mx-auto w-full max-w-[560px] text-center">
      <h3 className="mx-auto max-w-[12ch] text-balance font-heading text-[clamp(2.2rem,9.4vw,3rem)] font-medium leading-[1.02] tracking-[-0.035em] text-white [text-shadow:0_2px_34px_rgba(50,28,8,.6)] md:max-w-none md:text-[clamp(2.4rem,min(4vw,7svh),4.2rem)]">{titulo}</h3>
      <div className="relative mx-auto mt-[104px] max-w-[440px]">
        <Pulpo ancho={172} alto={76} />
        <div className="vidrio-claro relative z-10 rounded-[32px] p-4 md:p-5"><TrialInline titulo={titulo} sub="" abierto /></div>
      </div>
    </div>
  );
}

export default function ComoFunciona() {
  const c = useCopy(COPY);
  const seccion = useRef<HTMLElement>(null);
  const escena = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const telefono = useRef<HTMLDivElement>(null);
  const textos = useRef<(HTMLDivElement | null)[]>([]);
  const sombras = useRef<(HTMLDivElement | null)[]>([]);
  const prueba = useRef<HTMLDivElement>(null);
  const [quieto, setQuieto] = useState(false);
  const [fase, setFase] = useState<FaseChat>("espera");
  const faseAhora = useRef<FaseChat>("espera");
  const lugarU = useRef(0);
  const viaje = useRef(0);

  const ponerFase = useCallback((f: FaseChat) => { faseAhora.current = f; setFase(f); }, []);
  /** Después de enviar, el scroll sigue solo hasta los logros (cualquier gesto lo corta). */
  const seguir = useCallback(() => {
    const sec = seccion.current; if (!sec || viaje.current) return;
    const tramo = (sec.offsetHeight - innerHeight) / FIN, desde = scrollY, hasta = sec.getBoundingClientRect().top + scrollY + tramo * 7.15;
    if (hasta <= desde) return;
    const t0 = performance.now(), dura = 2300;
    const cortar = () => { cancelAnimationFrame(viaje.current); viaje.current = 0; ["wheel", "touchstart", "pointerdown"].forEach((e) => removeEventListener(e, cortar)); };
    ["wheel", "touchstart", "pointerdown"].forEach((e) => addEventListener(e, cortar, { passive: true }));
    const paso = (t: number) => { const k = limitar((t - t0) / dura), e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; scrollTo({ top: desde + (hasta - desde) * e, behavior: "instant" as ScrollBehavior }); if (k < 1) viaje.current = requestAnimationFrame(paso); else cortar(); };
    viaje.current = requestAnimationFrame(paso);
  }, []);
  const enviar = useCallback(() => {
    if (faseAhora.current === "enviado" || faseAhora.current === "espera") return;
    ponerFase("enviado");
    window.setTimeout(() => { if (lugarU.current > 4.3 && lugarU.current < 6) seguir(); }, 1000);
  }, [ponerFase, seguir]);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || lugarU.current < 4.5 || lugarU.current > 6) return;
      if ((e.target as HTMLElement | null)?.closest?.("input,textarea,button,a")) return;
      e.preventDefault(); enviar();
    };
    addEventListener("keydown", tecla); return () => removeEventListener("keydown", tecla);
  }, [enviar]);

  const textosEscena = c.escena;
  useEffect(() => {
    const sec = seccion.current, esc = escena.current, cv = lienzo.current;
    if (!sec || !esc || !cv) return;
    const raiz = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !document.createElement("canvas").getContext("webgl2")) { setQuieto(true); return; }
    let raf = 0, vivo = true, visible = false, pidio = false, u = -1, mx = 0, my = 0, px = 0, py = 0, marco = "";
    let mundo: Escena | null = null, ultimaPausa = 0;

    const preparar = async () => {
      if (pidio) return; pidio = true;
      try {
        const { crearEscena } = await import("./comoFuncionaEscena");
        const m = await crearEscena(cv, { logos: LOGOS, textos: textosEscena, caja: CAJA, chico: innerWidth < 768 });
        if (!vivo) { m.soltar(); return; }
        mundo = m;
      } catch (e) { console.warn("[como-funciona]", e); if (vivo) setQuieto(true); }
    };

    const cuadro = (ahora: number) => {
      raf = 0;
      const r = sec.getBoundingClientRect(), alto = innerHeight, altoE = esc.offsetHeight;
      const meta = limitar(-r.top / Math.max(1, r.height - altoE)) * FIN;
      u = u < 0 || Math.abs(meta - u) > 2.5 ? meta : u + (meta - u) * (viaje.current ? 0.3 : 0.1);
      if (Math.abs(meta - u) < 0.0005) u = meta;
      lugarU.current = u;
      px += (mx - px) * 0.05; py += (my - py) * 0.05;

      /* Entrar: la escena ya está quieta detrás y se abre. Salir: se desvanece por abajo. */
      const entra = limitar(1 - r.top / alto), sale = limitar(1 - r.bottom / alto), abriendo = r.top > 0;
      const m = abriendo ? portal(limitar((entra - 0.12) / 0.88) ** 1.5) : sale > 0 ? `radial-gradient(150% ${(320 - 205 * suave(0, 0.7, sale)).toFixed(1)}% at 50% 0%, #000 52%, transparent 100%)` : "none";
      if (m !== marco) { marco = m; esc.style.maskImage = m; esc.style.setProperty("-webkit-mask-image", m); }
      esc.style.position = r.bottom > altoE ? "fixed" : "sticky"; esc.style.pointerEvents = abriendo ? "none" : "auto";
      esc.style.visibility = entra <= 0.12 ? "hidden" : "visible";
      raiz.toggleAttribute("data-oscuro", entra > 0.86 && r.bottom > 60);

      // El cartel del regalo espera: no corta la historia por la mitad.
      if (entra > 0.4 && r.bottom > alto && ahora - ultimaPausa > 1500) { ultimaPausa = ahora; pausarRegalo(); }

      if (mundo) {
        const { chat } = mundo.dibujar(u, px, py, ahora / 1000);
        cv.style.opacity = "1";
        const tel = telefono.current;
        if (tel) {
          const o = chat ? suave(2.45, 2.85, u) * (1 - suave(5.98, 6.2, u)) : 0;
          tel.style.visibility = o > 0.01 ? "visible" : "hidden"; tel.style.opacity = o.toFixed(3);
          if (chat) tel.style.transform = chat;
          tel.style.pointerEvents = u > 4.5 && u < 5.95 ? "auto" : "none";
        }
      }
      if (u > 4.72 && u < 5.9 && faseAhora.current === "espera") ponerFase("graba");
      if (u > 5.9 && faseAhora.current !== "enviado") ponerFase("enviado");

      TIEMPOS.forEach(([a, b], i) => {
        const el = textos.current[i], so = sombras.current[i], en = suave(a, a + 0.3, u), sa = suave(b - 0.26, b, u), o = (i ? en : suave(0.55, 0.96, entra)) * (1 - sa);
        if (so) so.style.opacity = o.toFixed(3);
        if (!el) return;
        el.style.opacity = o.toFixed(3); el.style.visibility = o < 0.01 ? "hidden" : "visible";
        el.style.transform = `translate3d(0, ${((1 - en) * 46 - sa * 46).toFixed(1)}px, 0)`;
      });

      if (prueba.current) {
        const o = suave(8.75, 9.2, u);
        prueba.current.style.opacity = o > 0.995 ? "1" : o.toFixed(3); prueba.current.style.visibility = o < 0.01 ? "hidden" : "visible";
        prueba.current.style.transform = o > 0.995 ? "none" : `translate3d(0, ${((1 - o) * 60).toFixed(1)}px, 0)`;
        prueba.current.style.pointerEvents = o > 0.6 ? "auto" : "none";
      }
      if (visible) raf = requestAnimationFrame(cuadro);
    };

    const cerca = new IntersectionObserver(([e]) => { if (e.isIntersecting) preparar(); }, { rootMargin: "200% 0px" });
    const ver = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { if (!raf) raf = requestAnimationFrame(cuadro); } else { raiz.removeAttribute("data-oscuro"); esc.style.visibility = "hidden"; }
    });
    cerca.observe(sec); ver.observe(sec);
    const mouse = (e: PointerEvent) => { if (e.pointerType === "mouse") { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; } };
    addEventListener("pointermove", mouse, { passive: true });
    return () => { vivo = false; visible = false; cancelAnimationFrame(raf); cerca.disconnect(); ver.disconnect(); removeEventListener("pointermove", mouse); raiz.removeAttribute("data-oscuro"); mundo?.soltar(); };
  }, [textosEscena, ponerFase]);

  const letra = "font-heading font-medium tracking-[-0.035em] text-white [text-shadow:0_2px_34px_rgba(50,28,8,.5)]";
  const bajada = "text-pretty font-medium leading-relaxed text-white [text-shadow:0_1px_16px_rgba(44,25,8,.75)]";

  if (quieto) {
    const fotos = ["A", "C", "C", "G"];
    return (
      <section id="como-funciona" className="px-4 py-16 md:py-24">
        <h2 className="text-center font-heading text-4xl font-medium tracking-tight md:text-6xl">{c.titulo}</h2>
        <ol className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
          {c.pasos.map((p, i) => (
            <li key={p.t} className="overflow-hidden rounded-[28px] bg-white/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/como-funciona/${fotos[i]}-foto.webp`} alt="" loading="lazy" className="aspect-video w-full object-cover" />
              <div className="p-6"><h3 className="font-heading text-2xl font-semibold">{p.t}{p.t2 ? `. ${p.t2}` : ""}</h3><p className="mt-2 text-[#0D1522]/70">{p.s} {p.s2}</p></div>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-10 max-w-[620px] rounded-[32px] bg-[#8A6A48] px-5 py-12"><Prueba titulo={c.prueba} /></div>
      </section>
    );
  }

  const numero = (n: number, al = "") => <span aria-hidden="true" className={`block font-heading font-light leading-[0.74] tracking-[-0.06em] text-[#D6F951] text-[clamp(5.2rem,23vw,7rem)] md:text-[clamp(6rem,min(11vw,20svh),13rem)] ${al}`}>{n}</span>;
  const t1 = `${letra} text-balance text-[clamp(2.1rem,9.4vw,2.9rem)] leading-[1.02] md:text-[clamp(2.4rem,min(4.3vw,8svh),4.8rem)]`;
  const t2 = `${letra} text-balance text-[clamp(1.5rem,6.6vw,2rem)] leading-[1.04] md:text-[clamp(1.9rem,min(3vw,5.6svh),3.4rem)]`;
  const abajo = "linear-gradient(to top, rgba(44,25,8,.72), rgba(44,25,8,.36) 32%, rgba(44,25,8,0) 60%)";
  const izquierda = "linear-gradient(to right, rgba(44,25,8,.66), rgba(44,25,8,.36) 30%, rgba(44,25,8,0) 58%)";
  const derecha = "linear-gradient(to left, rgba(44,25,8,.62), rgba(44,25,8,.38) 34%, rgba(44,25,8,0) 62%)";
  const arriba = "linear-gradient(to bottom, rgba(44,25,8,.7), rgba(44,25,8,.36) 26%, rgba(44,25,8,0) 48%)";
  const fondos = [[abajo, abajo], [abajo, abajo], [arriba, arriba], [arriba, derecha], [abajo, izquierda]];
  const ref = (i: number) => (el: HTMLDivElement | null) => { textos.current[i] = el; };
  const [p1, p2, p3, p4] = c.pasos;

  return (
    <section ref={seccion} id="como-funciona" className="pointer-events-none relative z-10" style={{ height: `calc(100svh + ${Math.round(FIN * PANTALLA)}svh)` }}>
      <div ref={escena} className="sticky inset-x-0 top-0 h-[100svh] w-full overflow-hidden bg-[#B99A78]" style={{ visibility: "hidden" }}>
        <div className="absolute inset-0" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/como-funciona/A-foto.webp" alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <canvas ref={lienzo} aria-hidden="true" className="absolute inset-0 h-full w-full" style={{ opacity: 0 }} />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#2C1908]/40 to-transparent" aria-hidden="true" />
        {fondos.map((f, i) => (
          <div key={i} ref={(el) => { sombras.current[i] = el; }} className="pointer-events-none absolute inset-0" style={{ opacity: 0, mixBlendMode: "multiply" }} aria-hidden="true">
            <div className="absolute inset-0 md:hidden" style={{ background: f[0] }} /><div className="absolute inset-0 hidden md:block" style={{ background: f[1] }} />
          </div>
        ))}

        {/* La pantalla del celular: HTML proyectado sobre la de la foto. */}
        <div ref={telefono} className="absolute left-0 top-0 origin-top-left select-none" style={{ width: CAJA[0], height: CAJA[1], visibility: "hidden" }}>
          <ComoFuncionaChat fase={fase} setFase={ponerFase} alEnviar={enviar} c={c.chat} />
        </div>

        <div ref={ref(0)} className="pointer-events-none absolute inset-x-5 bottom-[17svh] text-center md:bottom-[13svh]">
          <h2 className={`${letra} text-balance text-[clamp(2.9rem,13.5vw,4rem)] leading-none md:text-[clamp(4rem,min(8.4vw,16svh),9rem)]`}>{c.titulo}</h2>
        </div>
        <div ref={ref(1)} className="pointer-events-none absolute inset-x-6 bottom-[13svh] md:left-[5%] md:right-auto md:bottom-[8svh] md:flex md:items-end md:gap-8" style={{ opacity: 0 }}>
          {numero(1, "mb-5 md:mb-1")}
          <div className="md:max-w-[34rem]"><h3 className={t1}>{p1.t}</h3><p className={`mt-3 text-[15px] md:text-xl ${bajada}`}>{p1.s}</p></div>
        </div>
        <div ref={ref(2)} className="pointer-events-none absolute inset-x-6 top-[10svh] md:inset-x-[5%] md:top-[9svh]" style={{ opacity: 0 }}>
          <div className="flex items-start gap-5 md:justify-between">
            <div className="flex items-start gap-5 md:w-[34%] md:gap-7">{numero(2)}
              <div><h3 className={t2}>{p2.t}<span className="md:sr-only"><br />{p2.t2}</span></h3><p className={`mt-2 hidden text-lg md:block ${bajada}`}>{p2.s}</p></div>
            </div>
            <div className="hidden md:block md:w-[31%] md:pt-[6svh]"><p aria-hidden="true" className={t2}>{p2.t2}</p><p className={`mt-2 text-lg ${bajada}`}>{p2.s2}</p></div>
          </div>
        </div>
        <div ref={ref(3)} className="pointer-events-none absolute inset-x-6 top-[9svh] flex items-start gap-5 md:left-[52%] md:right-[5%] md:top-1/2 md:mt-[-12rem] md:block" style={{ opacity: 0 }}>
          {numero(3, "md:mb-8")}
          <div><h3 className={t1}>{p3.t}</h3><p className={`mt-4 hidden max-w-[28rem] text-xl md:block ${bajada}`}>{p3.s}</p></div>
        </div>
        <div ref={ref(4)} className="pointer-events-none absolute inset-x-6 bottom-[10svh] md:left-[5%] md:right-auto md:bottom-auto md:top-1/2 md:mt-[-12rem] md:w-[37%]" style={{ opacity: 0 }}>
          {numero(4, "mb-4 md:mb-8")}
          <h3 className={t1}>{p4.t}</h3><p className={`mt-3 max-w-[27rem] text-[15px] md:mt-5 md:text-xl ${bajada}`}>{p4.s}</p>
        </div>

        <div ref={prueba} className="absolute inset-0 flex items-center justify-center px-5 pt-[4svh]" style={{ opacity: 0, visibility: "hidden" }}><Prueba titulo={c.prueba} /></div>
      </div>
    </section>
  );
}
