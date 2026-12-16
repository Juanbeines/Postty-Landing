"use client";

/**
 * ComoFunciona — «¿Cómo funciona?» en una sola toma que se mueve con el scroll.
 *
 * La sección mide varias pantallas y su escenario es sticky: la página queda
 * quieta y el scroll lleva la cámara por el loft (ver comoFuncionaEscena.ts):
 * el plano general → las redes entran al celular → la cámara lo atraviesa →
 * salen la competencia y las tendencias → zoom al chat, donde la persona toca
 * enviar → lo atraviesa otra vez → ella descansa y se apilan los avisos →
 * vuelve al plano general, con la prueba gratis en el centro.
 *
 * Textos, chat, avisos y prueba son HTML. Todo se escribe en el DOM desde un
 * solo requestAnimationFrame, que corre sólo con la sección a la vista. Con
 * «reducir movimiento» o sin WebGL2 se ve la misma historia, quieta.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { useCopy } from "@/i18n/locale";
import TrialInline from "@/components/TrialInline";
import { pausarRegalo } from "@/lib/giftDiscount";
import type { Escena } from "./comoFuncionaEscena";
import { FIN, limitar, suave } from "./comoFuncionaRecorrido";

const COPY = {
  es: {
    titulo: "¿Cómo funciona?",
    pasos: [
      { t: "Conectás tus redes y tu tienda", s: "Postty entra con tu permiso y conoce tu marca." },
      { t: "Postty aprende tu estilo", s: "Mira tus colores y tu tono, estudia a tu competencia y sigue las tendencias." },
      { t: "Publicás con un audio o un clic", s: "Lo pedís en el chat, como se lo pedirías a tu equipo." },
      { t: "Postty aprende qué funcionó", s: "Mejora tus campañas y tus redes mientras vos descansás." },
    ],
    posts: ["Tu competencia", "Tendencia: Navidad", "Tu estilo", "Su mejor reel", "Tendencia: regalos", "Tu competencia"],
    hola: "Hola, ¿qué hacemos hoy?",
    pedido: "Postty, publicá 10 videos y lanzá mi campaña en Meta",
    enviar: "Enviar", toca: "Tocá enviar", enLinea: "En línea",
    hecho: ["10 videos listos, con tu estilo", "Programados en Instagram y TikTok", "Campaña creada en Meta"],
    cierre: "Listo. Descansá, yo me encargo.",
    avisos: [["Campaña publicada", "Meta Ads"], ["10 reels programados", "Instagram y TikTok"], ["+1.000 me gusta", "En tu último reel"], ["Nueva venta", "Llegó desde tu campaña"], ["Encontré tu mejor anuncio", "Ya preparo más como ese"]],
    ahora: "ahora", prueba: "Probalo con tu marca",
  },
  en: {
    titulo: "How does it work?",
    pasos: [
      { t: "Connect your socials and your store", s: "Postty comes in with your permission and gets to know your brand." },
      { t: "Postty learns your style", s: "It reads your colors and tone, studies your competitors and follows the trends." },
      { t: "Publish with a voice note or a click", s: "Ask in the chat, the way you would ask your team." },
      { t: "Postty learns what worked", s: "It improves your campaigns and your socials while you rest." },
    ],
    posts: ["Your competitor", "Trend: Christmas", "Your style", "Their best reel", "Trend: gifts", "Your competitor"],
    hola: "Hi, what are we doing today?",
    pedido: "Postty, publish 10 videos and launch my Meta campaign",
    enviar: "Send", toca: "Tap send", enLinea: "Online",
    hecho: ["10 videos ready, in your style", "Scheduled on Instagram and TikTok", "Campaign created on Meta"],
    cierre: "Done. Relax, I've got this.",
    avisos: [["Campaign published", "Meta Ads"], ["10 reels scheduled", "Instagram and TikTok"], ["+1,000 likes", "On your latest reel"], ["New sale", "It came from your campaign"], ["Found your best ad", "Already making more like it"]],
    ahora: "now", prueba: "Try it with your brand",
  },
};

const LOGOS = ["instagram", "tiendanube", "meta", "tiktok", "mercadolibre", "google-ads", "facebook"].map((l) => `/logos/${l}.svg`);
const FOTOS = ["/como-funciona/t-cafe.webp", "/como-funciona/t-navidad.webp", "/creatives/moda-1.webp", "/como-funciona/t-zapas.webp", "/como-funciona/t-regalos.webp", "/creatives/skincare-1.webp"];
const PUNTOS = ["#1881F1", "#D6F951", "#49D3F8", "#1881F1", "#D6F951", "#1881F1"];

/** Cuándo entra y cuándo sale cada texto, en pantallas de scroll. */
const TIEMPOS: [number, number][] = [[-1, 0.72], [1.0, 1.98], [2.95, 3.95], [4.3, 5.62], [6.5, 7.75]];
const PANTALLA = 62; // svh de scroll por cada «pantalla» del recorrido
const CAJA: [number, number] = [330, 726];
const AUTO = 5; // si nadie tocó enviar, se envía solo acá

/* Íconos de Untitled UI (MIT). */
const ICONO: Record<string, string[]> = {
  megafono: ["M22 8v4m-11.75-6.5H6.8c-1.68 0-2.52 0-3.162.327a3 3 0 0 0-1.311 1.311C2 7.78 2 8.62 2 10.3v1.2c0 .932 0 1.398.152 1.765a2 2 0 0 0 1.083 1.083C3.602 14.5 4.068 14.5 5 14.5v4.25c0 .232 0 .348.01.446a2 2 0 0 0 1.794 1.794c.098.01.214.01.446.01s.348 0 .446-.01a2 2 0 0 0 1.794-1.794c.01-.098.01-.214.01-.446V14.5h.75c1.766 0 3.927.947 5.594 1.856.973.53 1.459.795 1.778.756a.96.96 0 0 0 .691-.411c.187-.261.187-.783.187-1.827V5.126c0-1.044 0-1.566-.187-1.827a.96.96 0 0 0-.691-.411c-.319-.039-.805.226-1.778.756-1.667.91-3.828 1.856-5.594 1.856"],
  play: ["M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10", "M9.5 8.965c0-.477 0-.716.1-.849a.5.5 0 0 1 .364-.199c.166-.012.367.117.769.375l4.72 3.035c.349.224.523.336.583.478a.5.5 0 0 1 0 .39c-.06.142-.234.254-.583.478l-4.72 3.035c-.402.258-.603.387-.769.375a.5.5 0 0 1-.364-.199c-.1-.133-.1-.372-.1-.849z"],
  corazon: ["M11.993 5.136c-2-2.338-5.333-2.966-7.838-.826s-2.858 5.719-.89 8.25c1.635 2.105 6.585 6.544 8.207 7.98.182.162.272.242.378.274a.5.5 0 0 0 .286 0c.106-.032.197-.112.378-.273 1.623-1.437 6.573-5.876 8.208-7.98 1.967-2.532 1.658-6.133-.89-8.251-2.549-2.118-5.84-1.512-7.839.826"],
  bolsa: ["M16 8V6a4 4 0 1 0-8 0v2m-4.4 2.4-.6 6.4c-.171 1.82-.256 2.73.046 3.432a3 3 0 0 0 1.322 1.45C5.044 22 5.958 22 7.785 22h8.43c1.827 0 2.741 0 3.417-.318a3 3 0 0 0 1.322-1.45c.302-.702.217-1.612.046-3.432l-.6-6.4c-.144-1.537-.216-2.305-.562-2.886a3 3 0 0 0-1.292-1.175C17.936 6 17.164 6 15.62 6H8.38c-1.544 0-2.316 0-2.926.339a3 3 0 0 0-1.292 1.175c-.346.58-.418 1.35-.562 2.886"],
  grafico: ["m22 7-7.869 7.869c-.396.396-.594.594-.822.668a1 1 0 0 1-.618 0c-.228-.074-.426-.272-.822-.668L9.13 12.13c-.396-.396-.594-.594-.822-.668a1 1 0 0 0-.618 0c-.228.074-.426.272-.822.668L2 17M22 7h-7m7 0v7"],
  check: ["M20 6 9 17l-5-5"],
  mic: ["M19 10v2a7 7 0 0 1-14 0v-2m7 9v3m-4 0h8M12 15a3 3 0 0 1-3-3V5a3 3 0 1 1 6 0v7a3 3 0 0 1-3 3"],
  flecha: ["M12 19V5m0 0-7 7m7-7 7 7"],
};
const Icono = ({ n, t = 18, g = 2 }: { n: string; t?: number; g?: number }) => (
  <svg width={t} height={t} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={g} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ICONO[n].map((d) => <path key={d} d={d} />)}
  </svg>
);
const AVISO_ICONO = ["megafono", "play", "corazon", "bolsa", "grafico"];
const AVISO_COLOR = ["#1881F1", "#022BB0", "#FF4D6D", "#1F9D6B", "#0D1522"];

const VIDRIO = "bg-white/60 shadow-[0_18px_50px_rgba(60,34,10,0.22),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150";

function Aviso({ i, t, s, ahora }: { i: number; t: string; s: string; ahora: string }) {
  return (
    <div className={`flex items-center gap-3 rounded-[22px] px-4 py-3.5 text-[#0D1522] md:gap-4 md:rounded-[26px] md:px-5 md:py-[18px] ${VIDRIO}`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] text-white md:h-12 md:w-12 md:rounded-2xl" style={{ background: AVISO_COLOR[i] }}>
        <Icono n={AVISO_ICONO[i]} t={21} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-heading text-[16px] font-semibold leading-tight md:text-[20px]">{t}</span>
        <span className="mt-0.5 block truncate text-[13px] font-medium text-[#0D1522]/70 md:text-[15px]">{s}</span>
      </span>
      <span className="self-start pt-0.5 text-[11px] font-medium text-[#0D1522]/55 md:text-[12px]">{ahora}</span>
    </div>
  );
}

function Prueba({ titulo }: { titulo: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/mascot.png" alt="" width={120} height={120} className="mascot-float pointer-events-none absolute left-1/2 top-[-62px] -ml-[60px] h-[120px] w-[120px] drop-shadow-xl" />
      <div className="relative rounded-[28px] bg-white/70 px-5 py-5 text-center shadow-[0_24px_70px_rgba(50,28,8,0.28),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl backdrop-saturate-150 md:px-6 md:py-6">
        <TrialInline titulo={titulo} sub="" abierto />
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
  const apagado = useRef<HTMLDivElement>(null);
  const negro = useRef<HTMLDivElement>(null);
  const textos = useRef<(HTMLDivElement | null)[]>([]);
  const sombras = useRef<(HTMLDivElement | null)[]>([]);
  const avisos = useRef<(HTMLDivElement | null)[]>([]);
  const pila = useRef<HTMLDivElement>(null);
  const prueba = useRef<HTMLDivElement>(null);
  const charla = useRef<HTMLDivElement>(null);
  const [quieto, setQuieto] = useState(false);
  const [paso, setPaso] = useState(0); // 0 sin enviar · 1 enviado · 2…4 confirmaciones · 5 cierre
  const enviado = useRef(false);
  const relojes = useRef<number[]>([]);

  const enviar = useCallback(() => {
    if (enviado.current) return;
    enviado.current = true;
    [0, 900, 1700, 2500, 3300].forEach((ms, i) => relojes.current.push(window.setTimeout(() => setPaso(i + 1), ms)));
  }, []);
  useEffect(() => { const r = relojes.current; return () => r.forEach(clearTimeout); }, []);
  useEffect(() => { const el = charla.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" }); }, [paso]);

  const etiquetas = c.posts;
  useEffect(() => {
    const sec = seccion.current, esc = escena.current, cv = lienzo.current;
    if (!sec || !esc || !cv) return;
    const raiz = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !document.createElement("canvas").getContext("webgl2")) { setQuieto(true); return; }
    let raf = 0, vivo = true, visible = false, pidio = false, u = -1, mx = 0, my = 0, px = 0, py = 0;
    let mundo: Escena | null = null, ultimaPausa = 0;

    const preparar = async () => {
      if (pidio) return; pidio = true;
      try {
        const { crearEscena } = await import("./comoFuncionaEscena");
        const m = await crearEscena(cv, { logos: LOGOS, posts: FOTOS.map((f, i) => [f, etiquetas[i], PUNTOS[i]]), caja: CAJA });
        if (!vivo) { m.soltar(); return; }
        mundo = m;
      } catch (e) { console.warn("[como-funciona]", e); if (vivo) setQuieto(true); }
    };

    const cuadro = (ahora: number) => {
      raf = 0;
      const r = sec.getBoundingClientRect(), alto = esc.offsetHeight, ancho = esc.offsetWidth >= 768;
      const meta = limitar(-r.top / Math.max(1, r.height - alto)) * FIN;
      u = u < 0 || Math.abs(meta - u) > 2.5 ? meta : u + (meta - u) * 0.1;
      if (Math.abs(meta - u) < 0.0005) u = meta;
      px += (mx - px) * 0.05; py += (my - py) * 0.05;
      raiz.toggleAttribute("data-oscuro", r.top < 40 && r.bottom > 40);

      // El cartel del regalo espera: no corta la historia por la mitad.
      if (r.top <= 0 && r.bottom > alto && ahora - ultimaPausa > 1500) { ultimaPausa = ahora; pausarRegalo(); }

      if (mundo) {
        const { tapa, chat } = mundo.dibujar(u, px, py, ahora / 1000);
        cv.style.opacity = "1";
        if (negro.current) negro.current.style.opacity = tapa.toFixed(3);
        const tel = telefono.current;
        if (tel) {
          tel.style.visibility = chat ? "visible" : "hidden";
          if (chat) tel.style.transform = chat;
          tel.style.pointerEvents = u > 4.35 && u < 5.5 ? "auto" : "none";
          if (apagado.current) apagado.current.style.opacity = (1 - suave(2.55, 2.95, u) * (1 - suave(5.42, 5.72, u))).toFixed(3);
        }
      }
      if (u > AUTO && u < 5.8) enviar();

      TIEMPOS.forEach(([a, b], i) => {
        const el = textos.current[i], so = sombras.current[i], entra = suave(a, a + 0.28, u), sale = suave(b - 0.24, b, u), o = entra * (1 - sale);
        if (so) so.style.opacity = o.toFixed(3);
        if (!el) return;
        el.style.opacity = o.toFixed(3); el.style.visibility = o < 0.01 ? "hidden" : "visible";
        el.style.transform = `translate3d(0, ${((1 - entra) * 46 - sale * 46).toFixed(1)}px, 0)`;
      });

      /* Los avisos: cada uno entra arriba y empuja a los anteriores. */
      const salen = suave(7.8, 8.2, u), p = avisos.current.map((_, i) => suave(6.55 + i * 0.22, 6.8 + i * 0.22, u)), H = ancho ? 98 : 74;
      if (pila.current) pila.current.style.transform = ancho ? `rotateY(${(-20 + px * 8).toFixed(2)}deg) rotateX(${(4 - py * 6).toFixed(2)}deg) rotateZ(1.5deg)` : "none";
      avisos.current.forEach((el, i) => {
        if (!el) return;
        const abajo = p.slice(i + 1).reduce((s, v) => s + v, 0), o = p[i] * (1 - salen) * limitar((ancho ? 5 : 3) - abajo);
        el.style.opacity = o.toFixed(3); el.style.visibility = o < 0.01 ? "hidden" : "visible";
        el.style.transform = `translate3d(0, ${(abajo * H - (1 - p[i]) * 50 - salen * 40).toFixed(1)}px, ${(-(1 - p[i]) * 120 - abajo * 14).toFixed(1)}px)`;
      });

      if (prueba.current) {
        const o = suave(8.2, 8.6, u);
        prueba.current.style.opacity = o.toFixed(3); prueba.current.style.visibility = o < 0.01 ? "hidden" : "visible";
        prueba.current.style.transform = `translate3d(0, ${((1 - o) * 60).toFixed(1)}px, 0)`;
        prueba.current.style.pointerEvents = o > 0.6 ? "auto" : "none";
      }
      if (visible) raf = requestAnimationFrame(cuadro);
    };

    const cerca = new IntersectionObserver(([e]) => { if (e.isIntersecting) preparar(); }, { rootMargin: "200% 0px" });
    const ver = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { if (!raf) raf = requestAnimationFrame(cuadro); } else raiz.removeAttribute("data-oscuro");
    });
    cerca.observe(sec); ver.observe(sec);
    const mouse = (e: PointerEvent) => { if (e.pointerType === "mouse") { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; } };
    addEventListener("pointermove", mouse, { passive: true });
    return () => { vivo = false; visible = false; cancelAnimationFrame(raf); cerca.disconnect(); ver.disconnect(); removeEventListener("pointermove", mouse); raiz.removeAttribute("data-oscuro"); mundo?.soltar(); };
  }, [etiquetas, enviar]);

  const letra = "font-heading font-medium tracking-[-0.035em] text-white [text-shadow:0_2px_34px_rgba(50,28,8,.5)]";

  if (quieto) {
    const fotos = ["A", "C", "C", "F"];
    return (
      <section id="como-funciona" className="px-4 py-16 md:py-24">
        <h2 className="text-center font-heading text-4xl font-medium tracking-tight md:text-6xl">{c.titulo}</h2>
        <ol className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
          {c.pasos.map((p, i) => (
            <li key={p.t} className="overflow-hidden rounded-[28px] bg-white/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/como-funciona/${fotos[i]}-foto.webp`} alt="" loading="lazy" className="aspect-video w-full object-cover" />
              <div className="p-6"><h3 className="font-heading text-2xl font-semibold">{p.t}</h3><p className="mt-2 text-[#0D1522]/70">{p.s}</p></div>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-10 max-w-[440px] rounded-[32px] bg-[#8A6A48] px-5 py-10"><Prueba titulo={c.prueba} /></div>
      </section>
    );
  }

  const lugar = [
    "inset-x-5 bottom-[17svh] text-center md:bottom-[13svh]",
    "inset-x-6 bottom-[15svh] md:left-[6%] md:right-auto md:bottom-[9svh] md:w-[46%]",
    "inset-x-6 bottom-[15svh] md:left-[58%] md:right-[4%] md:bottom-auto md:top-1/2 md:mt-[-7rem]",
    "inset-x-6 top-[10svh] md:left-[55%] md:right-[4%] md:top-1/2 md:mt-[-8rem]",
    "inset-x-6 bottom-[15svh] md:left-[6%] md:right-auto md:bottom-[9svh] md:w-[44%]",
  ];
  const abajo = "linear-gradient(to top, rgba(44,25,8,.72), rgba(44,25,8,.38) 30%, rgba(44,25,8,0) 56%)";
  const derecha = "linear-gradient(to left, rgba(44,25,8,.66), rgba(44,25,8,.42) 34%, rgba(44,25,8,0) 62%)";
  const arriba = "linear-gradient(to bottom, rgba(44,25,8,.74), rgba(44,25,8,.4) 24%, rgba(44,25,8,0) 42%)";
  const fondos = [[abajo, abajo], [abajo, abajo], [abajo, derecha], [arriba, derecha], [abajo, abajo]];

  return (
    <section ref={seccion} id="como-funciona" className="relative" style={{ height: `calc(100svh + ${Math.round(FIN * PANTALLA)}svh)` }}>
      <div ref={escena} className="sticky top-0 h-[100svh] overflow-hidden bg-[#B99A78]">
        <div className="absolute inset-0" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/como-funciona/A-foto.webp" alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <canvas ref={lienzo} aria-hidden="true" className="absolute inset-0 h-full w-full" style={{ opacity: 0 }} />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#2C1908]/50 to-transparent" aria-hidden="true" />
        {fondos.map((f, i) => (
          <div key={i} ref={(el) => { sombras.current[i] = el; }} className="pointer-events-none absolute inset-0" style={{ opacity: 0 }} aria-hidden="true">
            <div className="absolute inset-0 md:hidden" style={{ background: f[0] }} /><div className="absolute inset-0 hidden md:block" style={{ background: f[1] }} />
          </div>
        ))}

        {/* El celular de la toma de atrás: HTML proyectado sobre el de la foto. */}
        <div ref={telefono} className="absolute left-0 top-0 origin-top-left select-none" style={{ width: CAJA[0], height: CAJA[1], visibility: "hidden" }}>
          <div className="absolute inset-0 overflow-hidden rounded-[46px] bg-[#0A0D14] p-[9px]">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[38px] bg-[#F4F5F7] text-[#0D1522]">
              <div className="flex items-center gap-2.5 border-b border-black/5 bg-white px-4 pb-3 pt-11">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/mascot.png" alt="" className="h-9 w-9 rounded-full bg-[#E4F3FF] object-contain p-0.5" />
                <div><p className="font-heading text-[16px] font-bold leading-tight tracking-[-0.04em]">Postty</p><p className="text-[11px] font-medium text-[#1F9D6B]">{c.enLinea}</p></div>
              </div>
              <div ref={charla} className="flex flex-1 flex-col gap-2 overflow-hidden px-3 py-4 text-[14.5px] leading-snug">
                <p className="mt-auto w-fit max-w-[84%] rounded-[20px] rounded-bl-md bg-white px-3.5 py-2.5 shadow-sm">{c.hola}</p>
                {paso >= 1 && <p className="burbuja ml-auto w-fit max-w-[86%] rounded-[20px] rounded-br-md bg-[#1881F1] px-3.5 py-2.5 text-white">{c.pedido}</p>}
                {c.hecho.map((h, i) => paso >= i + 2 && (
                  <p key={h} className="burbuja flex w-fit max-w-[94%] items-center gap-2.5 rounded-[20px] rounded-bl-md bg-white px-3.5 py-2.5 font-medium shadow-sm">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D6F951]"><Icono n="check" t={14} g={3} /></span>{h}
                  </p>
                ))}
                {paso >= 1 && paso < 5 && (
                  <p className="flex w-fit gap-1 rounded-[20px] rounded-bl-md bg-white px-4 py-3.5 shadow-sm">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0D1522]/40" style={{ animationDelay: `${i * 0.13}s` }} />)}</p>
                )}
                {paso >= 5 && <p className="burbuja w-fit max-w-[84%] rounded-[20px] rounded-bl-md bg-white px-3.5 py-2.5 shadow-sm">{c.cierre}</p>}
              </div>
              <div className="relative bg-white px-3 pb-6 pt-3">
                <div className="flex items-end gap-2 rounded-[24px] bg-[#F1F2F4] py-1.5 pl-4 pr-1.5">
                  <p className={`min-h-[36px] flex-1 py-2 text-[14px] leading-snug ${paso ? "text-transparent" : ""}`}>{paso ? "." : c.pedido}</p>
                  <span className="mb-2 text-[#0D1522]/45"><Icono n="mic" t={19} /></span>
                  <button type="button" onClick={enviar} disabled={paso > 0} aria-label={c.enviar} className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1881F1] text-white transition active:scale-90 disabled:bg-[#1881F1]/35">
                    {paso === 0 && <span className="absolute inset-0 animate-ping rounded-full bg-[#1881F1]/50" />}
                    <span className="relative"><Icono n="flecha" t={19} g={2.4} /></span>
                  </button>
                </div>
                {paso === 0 && <span className="pointer-events-none absolute -top-8 right-2 rounded-full bg-[#0D1522] px-3.5 py-1.5 text-[12.5px] font-semibold text-white shadow-lg">{c.toca}</span>}
              </div>
              <div ref={apagado} className="pointer-events-none absolute inset-0 bg-[#111B3A]" />
            </div>
          </div>
        </div>

        {lugar.map((l, i) => {
          const p = i ? c.pasos[i - 1] : null;
          return (
            <div key={i} ref={(el) => { textos.current[i] = el; }} className={`pointer-events-none absolute ${l}`} style={{ opacity: i ? 0 : 1 }}>
              {p ? (
                <>
                  <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#D6F951] font-heading text-base font-semibold text-[#0D1522] md:mb-5 md:h-11 md:w-11 md:text-lg">{i}</span>
                  <h3 className={`${letra} text-balance text-[clamp(2.1rem,9.4vw,2.9rem)] leading-[1.02] md:text-[clamp(2.6rem,min(4.7vw,8.6svh),5.2rem)]`}>{p.t}</h3>
                  <p className="mt-3 max-w-[29rem] text-pretty text-[15px] font-medium leading-relaxed text-white [text-shadow:0_1px_16px_rgba(44,25,8,.7)] md:mt-5 md:text-xl">{p.s}</p>
                </>
              ) : (
                <h2 className={`${letra} text-balance text-[clamp(2.9rem,13.5vw,4rem)] leading-none md:text-[clamp(4rem,min(8.4vw,16svh),9rem)]`}>{c.titulo}</h2>
              )}
            </div>
          );
        })}

        <div className="pointer-events-none absolute inset-x-5 top-[12svh] md:inset-x-auto md:right-[5.5%] md:top-[13svh] md:w-[min(30vw,430px)]" style={{ perspective: 1100 }} aria-hidden="true">
          <div ref={pila} className="relative" style={{ transformStyle: "preserve-3d", transformOrigin: "100% 40%" }}>
            {c.avisos.map(([t, s], i) => (
              <div key={t} ref={(el) => { avisos.current[i] = el; }} className="absolute inset-x-0 top-0" style={{ opacity: 0, visibility: "hidden" }}><Aviso i={i} t={t} s={s} ahora={c.ahora} /></div>
            ))}
          </div>
        </div>

        <div ref={negro} className="pointer-events-none absolute inset-0 bg-[#111B3A]" style={{ opacity: 0 }} aria-hidden="true" />

        <div ref={prueba} className="absolute inset-x-5 bottom-[14svh] md:bottom-[7svh]" style={{ opacity: 0, visibility: "hidden" }}><Prueba titulo={c.prueba} /></div>
      </div>
    </section>
  );
}
