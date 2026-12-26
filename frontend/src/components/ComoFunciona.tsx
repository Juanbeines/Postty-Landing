"use client";

/**
 * ComoFunciona — «¿Cómo funciona?» en una sola toma que se mueve con el scroll.
 *
 * La escena no entra con un corte: aparece adentro de la página, con un borde
 * suave que crece hasta llenar la pantalla. Desde ahí la sección mide varias
 * pantallas y su escenario es sticky: la película anda siempre sola y el scroll
 * la adelanta o la vuelve (ver comoFuncionaEscena.ts): las redes entran al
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
import { FIN, HASTA, TRAMOS, limitar, suave } from "./comoFuncionaRecorrido";

const COPY = {
  es: {
    titulo: "¿Cómo funciona?",
    pasos: [
      { t: "Conectás tus redes y tu tienda", s: "Postty entra con tu permiso y conoce tu marca." },
      { t: "Aprende tu estilo", t2: "Analiza tu competencia", corto: "Aprende tu estilo y mira a tu competencia", s: "Tus colores, tu audiencia y tus productos.", s2: "Qué publican y qué les funciona." },
      { t: "Publicás con un audio o un clic", s: "Se lo decís al chat, como a alguien de tu equipo." },
      { t: "Postty aprende qué funcionó", s: "Y mejora tus campañas y tus redes mientras vos te dedicás a tu negocio." },
    ],
    chat: { vacio: "¿Qué hacemos hoy?", pedido: "Postty, publicá 10 reels y lanzá mi campaña en Meta", enviar: "Enviar", listo: "Listo. Programé los 10 reels y tu campaña ya está en Meta.", aviso: "Te aviso cómo rinden tus nuevos posteos." },
    ias: "También por WhatsApp o desde la IA que uses",
    escena: {
      pantalla: "chat-es", colores: "Tus colores", letra: "Tu tipografía", letras: ["Principal", "Secundaria"] as [string, string], productos: "Tus productos", posteos: "Tus posteos",
      rivales: [["Su posteo número 1", "Lo que más les rinde"], ["Sus promos", "2x1 y cuotas sin interés"], ["Su anuncio destacado", "Activo hace 4 meses"]] as [string, string][],
      campania: ["Campaña publicada", "Meta Ads"] as [string, string], reels: "10 reels programados", dias: "LMMJVSD", gusta: ["+1.000", "me gusta"] as [string, string],
      venta: ["Nueva venta", "Llegó desde tu campaña"] as [string, string], mejor: ["Tu mejor anuncio", "Ya preparo más así"] as [string, string],
    },
    prueba: "Probá Postty gratis con tu marca",
  },
  en: {
    titulo: "How does it work?",
    pasos: [
      { t: "Connect your socials and your store", s: "Postty comes in with your permission and gets to know your brand." },
      { t: "It learns your style", t2: "It studies your competitors", corto: "It learns your style and watches your competitors", s: "Your colors, your audience and your products.", s2: "What they post and what works for them." },
      { t: "Publish with a voice note or a click", s: "Tell the chat, like you would tell someone on your team." },
      { t: "Postty learns what worked", s: "And improves your campaigns and socials while you run your business." },
    ],
    chat: { vacio: "What are we doing today?", pedido: "Postty, publish 10 reels and launch my Meta campaign", enviar: "Send", listo: "Done. The 10 reels are scheduled and your campaign is on Meta.", aviso: "I'll let you know how your new posts do." },
    ias: "Also on WhatsApp or from the AI you already use",
    escena: {
      pantalla: "chat-en", colores: "Your colors", letra: "Your type", letras: ["Primary", "Secondary"] as [string, string], productos: "Your products", posteos: "Your posts",
      rivales: [["Their number 1 post", "What works best"], ["Their offers", "2 for 1, installments"], ["Their top ad", "Running for 4 months"]] as [string, string][],
      campania: ["Campaign published", "Meta Ads"] as [string, string], reels: "10 reels scheduled", dias: "MTWTFSS", gusta: ["+1,000", "likes"] as [string, string],
      venta: ["New sale", "It came from your campaign"] as [string, string], mejor: ["Your best ad", "Making more like it"] as [string, string],
    },
    prueba: "Try Postty free with your brand",
  },
};

const LOGOS = ["instagram", "tiendanube", "meta", "tiktok", "mercadolibre", "google-ads", "facebook"].map((l) => `/logos/${l}.svg`);
/** Cuándo entra y cuándo sale cada texto, en pantallas de scroll. */
const TIEMPOS: [number, number][] = [[-1, 0.7], [0.95, 2.12], [3.72, 5.15], [5.3, 6.52], [7.05, 9.55]];
const IAS: [string, string][] = [["whatsapp", "WhatsApp"], ["claude", "Claude"], ["gemini", "Gemini"], ["openai", "GPT"], ["grok", "Grok"]];
const PANTALLA = 72; // svh de scroll por cada «pantalla» del recorrido
/** El botón «Probar» del encabezado: salta derecho a la prueba gratis del final.
 *  La sección escucha el aviso y sabe dónde queda; sin ella, cae al ancla. */
const PROBAR = "postty:ir-a-la-prueba";
export function irALaPrueba() {
  const ev = new Event(PROBAR, { cancelable: true });
  if (dispatchEvent(ev)) document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth" });
}
const CAJA: [number, number] = [360, 794];

/** Al irse, la escena sube a la mitad de la velocidad de la página (el borde con el que entra y sale lo dibuja la escena). */
const SUBE = 0.5;

function Prueba({ titulo }: { titulo: string }) {
  return (
    <div className="mx-auto w-full max-w-[560px] text-center">
      <h3 style={{ opacity: "var(--ve, 1)" }} className="mx-auto max-w-[12ch] text-balance font-heading text-[clamp(2.2rem,9.4vw,3rem)] font-medium leading-[1.02] tracking-[-0.035em] text-white [text-shadow:0_0_2px_rgba(44,25,8,.28),0_1px_18px_rgba(44,25,8,.42)] md:max-w-none md:text-[clamp(2.4rem,min(4vw,7svh),4.2rem)]">{titulo}</h3>
      <div className="relative mx-auto mt-[104px] max-w-[440px]">
        <div style={{ opacity: "var(--ve, 1)" }}><Pulpo ancho={172} alto={76} /></div>
        <div style={{ opacity: "var(--ve, 1)" }} className="vidrio-claro vidrio-prueba relative z-10 rounded-[32px] p-4 md:p-5"><TrialInline titulo={titulo} sub="" abierto /></div>
      </div>
    </div>
  );
}

export default function ComoFunciona() {
  const c = useCopy(COPY);
  const seccion = useRef<HTMLElement>(null);
  const escena = useRef<HTMLDivElement>(null);
  const zona = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const foto = useRef<HTMLDivElement>(null);
  const telefono = useRef<HTMLDivElement>(null);
  const textos = useRef<(HTMLDivElement | null)[]>([]);
  const prueba = useRef<HTMLDivElement>(null);
  const [quieto, setQuieto] = useState(false);
  const [fase, setFase] = useState<FaseChat>("espera");
  const faseAhora = useRef<FaseChat>("espera");
  const lugarU = useRef(0);

  const ponerFase = useCallback((f: FaseChat) => { faseAhora.current = f; setFase(f); }, []);
  const enviar = useCallback(() => {
    if (faseAhora.current === "enviado" || faseAhora.current === "espera") return;
    ponerFase("enviado");
  }, [ponerFase]);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || lugarU.current < 5.3 || lugarU.current > TRAMOS.F[0]) return;
      if ((e.target as HTMLElement | null)?.closest?.("input,textarea,button,a")) return;
      e.preventDefault(); enviar();
    };
    addEventListener("keydown", tecla); return () => removeEventListener("keydown", tecla);
  }, [enviar]);

  const textosEscena = c.escena;
  useEffect(() => {
    const sec = seccion.current, esc = escena.current, cv = lienzo.current, zon = zona.current;
    if (!sec || !esc || !cv || !zon) return;
    const raiz = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !document.createElement("canvas").getContext("webgl2")) { setQuieto(true); return; }
    let raf = 0, vivo = true, visible = false, pidio = false, u = -1, hayFoto = true;
    let mundo: Escena | null = null, ultimaPausa = 0;
    /* La película no se para nunca: avanza a su ritmo y, si nadie mueve la
       página, la página la acompaña. `pos` es el lugar exacto, aparte del scroll:
       el navegador lo redondea a píxeles y con eso la película temblaría. Con el
       dedo apoyado o en plena inercia al scroll no se lo toca: se lo alcanza después. */
    let pos = 0, medida = 0, vel = 0, antes = 0, ultimoY = scrollY, mano = -1e9, baja = true, dedo = false, cargando = 0, entrando = 0, resto = 0, marcha = 0, refresco = 1 / 60;
    const conDedo = (e: TouchEvent) => { dedo = e.touches.length > 0; if (!dedo) mano = performance.now(); };
    const DEDO = ["touchstart", "touchend", "touchcancel"] as const;
    DEDO.forEach((e) => addEventListener(e, conDedo, { passive: true }));
    /* Un clic (el menú lleva a otra parte con scroll suave), una tecla o la rueda: no se le pisa el arranque. */
    const conGesto = () => { mano = Math.max(mano, performance.now() + 200); }, GESTO = ["wheel", "pointerdown", "click", "keydown"] as const;
    GESTO.forEach((e) => addEventListener(e, conGesto, { passive: true }));
    const escribe = () => !!document.activeElement?.matches("input,textarea");
    const llevar = (px: number) => { if (Math.abs(px) < 0.5) return 0; const y = scrollY; scrollTo({ top: y + px, behavior: "instant" as ScrollBehavior }); ultimoY = scrollY; return ultimoY - y; };
    const inclinados = [...esc.querySelectorAll<HTMLElement>("[data-eje]")];

    const preparar = async () => {
      if (pidio) return; pidio = true;
      try {
        const { crearEscena } = await import("./comoFuncionaEscena");
        const m = await crearEscena(cv, { logos: LOGOS, textos: textosEscena, caja: CAJA, chico: innerWidth < 768, chat: textosEscena.pantalla });
        if (vivo) await m.calentar();
        if (!vivo) { m.soltar(); return; }
        mundo = m;
      } catch (e) { console.warn("[como-funciona]", e); if (vivo) setQuieto(true); }
    };

    /* Oculta de verdad: con sólo `visibility`, un hijo que se marcó visible (la
       prueba, el chat) seguía a la vista encima de la sección siguiente. */
    const mostrar = (si: boolean) => { esc.style.visibility = si ? "visible" : "hidden"; esc.style.opacity = si ? "1" : "0"; esc.inert = !si; };

    const cuadro = (ahora: number) => {
      raf = 0;
      /* `alto` es lo que se ve con las barras del navegador a la vista; la
         escena mide más y cubre también lo que aparece cuando se esconden. */
      if (innerHeight > esc.offsetHeight) esc.style.height = `${innerHeight}px`;
      const r = sec.getBoundingClientRect(), alto = zon.offsetHeight, parte = alto / esc.offsetHeight;
      /* El tiempo avanza de a refrescos enteros de la pantalla: con el reloj
         crudo, que tiembla, la película repite un cuadro y saltea el otro. */
      const pasaron = antes ? (ahora - antes) / 1000 : 0; antes = ahora;
      if (pasaron > 0.004 && pasaron < 0.03) refresco += (pasaron - refresco) * 0.04;
      const dt = Math.min(0.05, pasaron ? Math.max(1, Math.round(pasaron / refresco)) * refresco : 0);
      const movio = scrollY - ultimoY; ultimoY = scrollY;
      if (Math.abs(movio) > 0.5) { mano = ahora; baja = movio > 0; }
      const suelta = !dedo && ahora - mano > 140 && !escribe(), tramo = Math.max(1, r.height - alto) / FIN, lugar = -r.top / tramo;
      const aMano = Math.abs(movio) > 0.5 ? movio / tramo : 0;
      if (r.top > 0.5) {
        /* A medio abrir: termina de entrar sola, salvo que se esté yendo para arriba. */
        pos = 0; if (suelta && baja && r.top < alto * 0.5) { entrando += Math.min(r.top, alto * 0.45 * dt); entrando -= llevar(entrando); } else entrando = 0;
      } else {
        pos = medida !== tramo || lugar > HASTA ? Math.max(0, lugar) : pos + aMano; medida = tramo;
        /* Mientras baja la película, espera (un máximo de 4 s). */
        cargando = mundo?.atrasada() ? cargando + dt : 0;
        const anda = !!mundo && !escribe() && pos < HASTA && (cargando < 0.15 || cargando > 4) && (baja || suelta);
        marcha = Math.max(0, Math.min(1, marcha + (anda ? dt / 0.35 : -dt / 0.12)));
        if (mundo && marcha && pos < HASTA) pos = Math.min(HASTA, pos + mundo.ritmo(pos) * marcha * dt);
        pos = Math.max(0, pos);
        if (suelta && pos <= HASTA) llevar((pos - lugar) * tramo);
      }
      /* Lo que se mueve con la mano llega con un resorte sin rebote (`resto` es
         lo que falta); lo que avanza sola va exacto, sin pasar por él. */
      const meta = limitar(pos, 0, FIN);
      resto = u < 0 || Math.abs(aMano) > 6 ? 0 : limitar(resto + aMano, meta - FIN, meta);
      if (resto || vel) {
        const w = 7, b = vel + w * resto, k = Math.exp(-w * dt), tope = 1.9 + 2 * Math.max(0, Math.abs(resto) - 1), v = (vel - w * b * dt) * k;
        if (Math.abs(v) > tope) { vel = Math.sign(v) * tope; resto += vel * dt; } else { resto = (resto + b * dt) * k; vel = v; }
        if (Math.abs(resto) < 0.0004 && Math.abs(vel) < 0.002) resto = vel = 0;
      }
      u = limitar(meta - resto, 0, FIN);

      /* Entrar: la escena ya está quieta detrás y se abre. Salir: se desvanece por abajo. */
      const entra = limitar(1 - r.top / alto), sale = limitar(1 - r.bottom / alto), abriendo = r.top > 0;
      esc.style.position = "fixed"; esc.style.transform = sale > 0 ? `translate3d(0, ${(-sale * SUBE * alto).toFixed(1)}px, 0)` : "none";
      esc.style.pointerEvents = abriendo ? "none" : "auto";
      mostrar(entra > 0.12 && sale < 1);
      raiz.toggleAttribute("data-oscuro", entra > 0.86 && sale < 0.5);

      // El cartel del regalo espera: no corta la historia por la mitad.
      if (entra > 0.4 && r.bottom > alto && ahora - ultimaPausa > 1500) { ultimaPausa = ahora; pausarRegalo(); }

      /* Hasta que la película llega, la foto: aparece y se va con un fundido. */
      if (hayFoto && foto.current) foto.current.style.opacity = (suave(0.12, 0.9, entra) * (1 - sale)).toFixed(3);
      /* `ve`: el lugar que muestra la imagen. Los textos van con ella, no con el scroll. */
      let ve = Math.min(u, 0.6);
      if (mundo) {
        const { chat, ejes, u: visto } = mundo.dibujar(u, parte, ahora / 1000, abriendo ? limitar((entra - 0.12) / 0.88) ** 1.5 : 1, sale);
        ve = visto;
        if (hayFoto && foto.current) { hayFoto = false; foto.current.style.display = "none"; }
        /* Los textos del paso 2 van en el plano de los paneles; el del 3, paralelo al celular. En pantallas chicas, derechos. */
        const ancha = innerWidth >= 768, v = mundo.version();
        inclinados.forEach((el) => {
          const lado = el.dataset.eje as "izq" | "der" | "tel"; let t = "none";
          if (ancha && lado === "tel") { if (ejes.tel) t = `matrix(${ejes.tel.map((n) => n.toFixed(4)).join(",")},0,0)`; }
          else if (ancha) { if (el.dataset.v === String(v)) return; el.dataset.v = String(v); const p = el.parentElement!; t = mundo!.enPlano(lado as "izq" | "der", p.offsetLeft + el.offsetLeft, p.offsetTop + el.offsetTop, el.offsetWidth, el.offsetHeight) ?? "none"; el.style.transformOrigin = "0 0"; }
          else el.dataset.v = "";
          if (el.style.transform !== t) el.style.transform = t;
        });
        cv.style.opacity = "1";
        const tel = telefono.current;
        if (tel) {
          const o = chat?.o ?? 0;
          tel.style.visibility = o > 0.01 ? "visible" : "hidden"; tel.style.opacity = o.toFixed(3);
          if (chat) tel.style.transform = chat.m;
          tel.style.pointerEvents = ve > 5.3 && ve < TRAMOS.F[0] ? "auto" : "none";
        }
      }
      lugarU.current = ve;
      /* El chat empieza de cero cada vez que se llega desde arriba. */
      if (ve < 5.1 && faseAhora.current !== "espera") ponerFase("espera");
      if (ve > 5.54 && ve < TRAMOS.F[0] - 0.05 && faseAhora.current === "espera") ponerFase("graba");
      if (ve > TRAMOS.F[0] - 0.05 && faseAhora.current !== "enviado") ponerFase("enviado");

      TIEMPOS.forEach(([a, b], i) => {
        const el = textos.current[i], en = suave(a, a + 0.3, ve), sa = suave(b - 0.26, b, ve), o = (i ? en : suave(0.55, 0.96, entra)) * (1 - sa) * (1 - suave(9.55, 9.75, u));
        if (!el) return;
        el.style.opacity = o.toFixed(3); el.style.visibility = o < 0.01 ? "hidden" : "visible";
        el.style.transform = `translate3d(0, ${((1 - en) * 46 - sa * 46).toFixed(1)}px, 0)`;
      });

      if (prueba.current) {
        const o = suave(TRAMOS.G[1] - 0.14, TRAMOS.G[1] + 0.1, u) * (1 - suave(0, 0.3, sale));
        /* Cada parte con su opacidad: si se apaga el conjunto, el vidrio se queda sin nada que esmerilar y se ve pelado. */
        prueba.current.style.setProperty("--ve", o > 0.995 ? "1" : o.toFixed(3)); prueba.current.style.visibility = o < 0.01 ? "hidden" : "visible";
        prueba.current.style.transform = o > 0.995 ? "none" : `translate3d(0, ${((1 - o) * 60).toFixed(1)}px, 0)`;
        prueba.current.style.pointerEvents = o > 0.6 ? "auto" : "none";
      }
      if (visible) raf = requestAnimationFrame(cuadro);
    };

    /* En el celular la sección ya está "cerca" apenas abre la página, y bajar la
       película le sacaba la red al inicio: espera un rato o al primer gesto. */
    let espera = 0;
    const yaMismo = () => { clearTimeout(espera); ["scroll", "touchstart", "wheel", "keydown"].forEach((e) => removeEventListener(e, yaMismo)); if (vivo) preparar(); };
    const cerca = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || pidio || espera) return;
      if (scrollY > 40) { preparar(); return; }
      espera = window.setTimeout(yaMismo, 2500);
      ["scroll", "touchstart", "wheel", "keydown"].forEach((n) => addEventListener(n, yaMismo, { passive: true }));
    }, { rootMargin: "200% 0px" });
    const ver = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { if (!raf) { antes = 0; ultimoY = scrollY; raf = requestAnimationFrame(cuadro); } } else { raiz.removeAttribute("data-oscuro"); mostrar(false); }
    });
    /* «Probar» del encabezado: un salto derecho al final del recorrido, con la prueba puesta. */
    const aLaPrueba = (e: Event) => {
      e.preventDefault(); preparar();
      const r = sec.getBoundingClientRect(), tramo = Math.max(1, r.height - zon.offsetHeight) / FIN;
      scrollTo({ top: scrollY + r.top + HASTA * tramo, behavior: "instant" as ScrollBehavior });
    };
    addEventListener(PROBAR, aLaPrueba);
    cerca.observe(sec); ver.observe(sec);
    return () => { removeEventListener(PROBAR, aLaPrueba); vivo = false; visible = false; cancelAnimationFrame(raf); cerca.disconnect(); clearTimeout(espera); ["scroll", "touchstart", "wheel", "keydown"].forEach((e) => removeEventListener(e, yaMismo)); ver.disconnect(); DEDO.forEach((e) => removeEventListener(e, conDedo)); GESTO.forEach((e) => removeEventListener(e, conGesto)); raiz.removeAttribute("data-oscuro"); mundo?.soltar(); };
  }, [textosEscena, ponerFase]);

  /* Sin película (movimiento reducido o sin WebGL): «Probar» baja a la caja de la prueba. */
  useEffect(() => {
    if (!quieto) return;
    const ir = (e: Event) => { e.preventDefault(); document.getElementById("prueba-gratis")?.scrollIntoView({ behavior: "smooth", block: "center" }); };
    addEventListener(PROBAR, ir); return () => removeEventListener(PROBAR, ir);
  }, [quieto]);

  /* Sin fondos oscuros sobre la foto: el texto se sostiene con una sombra pegada a la letra. */
  const sombra = "[text-shadow:0_0_2px_rgba(44,25,8,.28),0_1px_18px_rgba(44,25,8,.42)]";
  const letra = `font-heading font-medium tracking-[-0.035em] text-white ${sombra}`;
  const bajada = `text-pretty font-medium leading-relaxed text-white ${sombra}`;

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
        <div id="prueba-gratis" className="mx-auto mt-10 max-w-[620px] scroll-mt-24 rounded-[32px] bg-[#8A6A48] px-5 py-12"><Prueba titulo={c.prueba} /></div>
      </section>
    );
  }

  const ref = (i: number) => (el: HTMLDivElement | null) => { textos.current[i] = el; };
  const [p1, p2, p3, p4] = c.pasos;
  const grande = "text-[clamp(1.75rem,8vw,2.5rem)] md:text-[clamp(2.2rem,min(3.9vw,7.2svh),4.4rem)]", mediano = "text-[clamp(1.35rem,5.9vw,1.8rem)] md:text-[clamp(1.8rem,min(2.8vw,5.2svh),3.1rem)]";
  /* El número mide lo mismo que las dos líneas del título: arranca donde arranca
     la primera y apoya donde apoya la segunda. */
  const paso = (n: number, t: React.ReactNode, b: React.ReactNode, tam = grande) => (
    <div className={`flex items-start gap-[0.42em] ${tam}`}>
      <span aria-hidden="true" className="mt-[0.053em] block shrink-0 font-heading text-[2.457em] font-light leading-[0.7] tracking-[-0.05em] text-[#D6F951]">{n}</span>
      <div><h3 className={`${letra} text-balance text-[1em] leading-[1.02]`}>{t}</h3>{b}</div>
    </div>
  );

  return (
    <section ref={seccion} id="como-funciona" className="pointer-events-none relative z-10" style={{ height: `calc(100svh + ${Math.round(FIN * PANTALLA)}svh)` }}>
      <div ref={escena} className="sticky inset-x-0 top-0 h-[100lvh] w-full overflow-hidden" style={{ visibility: "hidden" }}>
        <div ref={foto} className="absolute inset-0" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <picture>
            {/* Más angosto que 9:16, el recorte de celular es el mismo encuadre y ya lo baja la película. */}
            <source media="(max-aspect-ratio: 9/16)" srcSet="/como-funciona/m/A-foto.webp" />
            <img src="/como-funciona/A-foto.webp" alt="" loading="lazy" className="h-full w-full object-cover" />
          </picture>
        </div>
        <canvas ref={lienzo} aria-hidden="true" className="absolute inset-0 h-full w-full" style={{ opacity: 0 }} />
        {/* La pantalla del celular: HTML proyectado sobre la de la película. */}
        <div ref={telefono} className="absolute left-0 top-0 origin-top-left select-none [mask-image:url(/como-funciona/m/pantalla.webp)] [mask-size:100%_100%] md:[mask-image:url(/como-funciona/pantalla.webp)]" style={{ width: CAJA[0], height: CAJA[1], visibility: "hidden" }}>
          <ComoFuncionaChat fase={fase} setFase={ponerFase} alEnviar={enviar} c={c.chat} />
        </div>

        {/* Los textos, en lo que se ve siempre. */}
        <div ref={zona} className="pointer-events-none absolute inset-x-0 top-0 h-[100svh]">
        <div ref={ref(0)} className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 text-center">
          <h2 className={`${letra} text-balance text-[clamp(2.3rem,10.5vw,3.2rem)] leading-none md:text-[clamp(2.8rem,min(4.9vw,9svh),5.6rem)]`}>{c.titulo}</h2>
        </div>
        <div ref={ref(1)} className="pointer-events-none absolute inset-x-6 bottom-[15svh] md:left-[5%] md:right-auto md:bottom-[11svh] md:w-[44%]" style={{ opacity: 0 }}>
          {paso(1, p1.t, <p className={`mt-3 text-[15px] md:mt-4 md:text-xl ${bajada}`}>{p1.s}</p>)}
        </div>
        <div ref={ref(2)} className="pointer-events-none absolute inset-x-6 top-[max(12svh,92px)] md:left-[6.5%] md:right-[4.5%] md:top-[11.5svh] md:flex md:justify-between" style={{ opacity: 0 }}>
          <div className="md:w-[36%]" data-eje="izq">{paso(2, <><span className="md:hidden">{p2.corto}</span><span className="hidden md:inline">{p2.t}<span className="sr-only">. {p2.t2}</span></span></>, <p className={`mt-2 hidden text-lg md:block ${bajada}`}>{p2.s}</p>, mediano)}</div>
          <div className={`hidden md:block md:w-max md:max-w-[36%] ${mediano}`} data-eje="der"><p aria-hidden="true" className={`${letra} whitespace-nowrap leading-[1.02]`}>{p2.t2}</p><p className={`mt-2 text-lg ${bajada}`}>{p2.s2}</p></div>
        </div>
        <div ref={ref(3)} className="pointer-events-none absolute inset-x-6 bottom-[9svh] md:bottom-auto md:left-[57%] md:right-[3%] md:top-1/2 md:mt-[-11rem]" style={{ opacity: 0 }}>
          {/* Paralelo al celular. */}
          <div data-eje="tel">
          {paso(3, p3.t, (
            <div className="md:max-w-[26rem]">
              <p className={`mt-4 hidden text-xl md:block ${bajada}`}>{p3.s}</p>
              <p className={`sr-only md:not-sr-only md:mt-8 md:text-[17px] md:leading-snug ${bajada}`}>{c.ias}</p>
              {/* Dos arriba, tres abajo, al mismo ancho que el texto. */}
              <ul className="mt-2 flex gap-2 md:mt-4 md:grid md:grid-cols-6 md:gap-2.5">
                {IAS.map(([f, n], i) => (
                  <li key={f} className={`vidrio-claro flex h-9 w-9 items-center justify-center gap-2.5 rounded-full text-[17px] font-medium tracking-normal text-white md:h-[3.25rem] md:w-auto ${i < 2 ? "md:col-span-3" : "md:col-span-2"} ${sombra}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/logos/${f}.svg`} alt="" width={22} height={22} className="h-[18px] w-[18px] brightness-0 invert md:h-[22px] md:w-[22px]" /><span className="sr-only md:not-sr-only">{n}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          </div>
        </div>
        <div ref={ref(4)} className="pointer-events-none absolute inset-x-6 bottom-[11svh] md:left-[5%] md:right-auto md:bottom-[10svh] md:w-[40%]" style={{ opacity: 0 }}>
          {paso(4, p4.t, <p className={`mt-3 max-w-[25rem] text-[15px] md:mt-5 md:text-xl ${bajada}`}>{p4.s}</p>)}
        </div>

        <div ref={prueba} className="absolute inset-0 flex items-center justify-center px-5 pt-[4svh]" style={{ visibility: "hidden" }}><Prueba titulo={c.prueba} /></div>
        </div>
      </div>
    </section>
  );
}
