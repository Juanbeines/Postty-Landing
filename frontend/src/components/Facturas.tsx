"use client";

/**
 * Facturas — «Compará las facturas»: un mes de marketing, lado a lado.
 *
 * Cuatro impresoras sacan cada una su factura; con el scroll se tacha lo que
 * no hacen, se anota a mano lo que falta y al final quedan apagadas las otras
 * tres y al frente la de Postty. En el celular y la tablet pasan de a una.
 *
 * Todo sale de un solo número (cuánto se scrolleó la sección, suavizado) y se
 * escribe como variable CSS en cada trazo: sin React de por medio.
 *
 * Lo que se afirma de los demás tiene que ser cierto y comprobable. Precios
 * revisados en diciembre de 2026: ChatGPT Plus y Claude Pro US$ 20 por mes;
 * generadores: AdCreative.ai US$ 39 a 249 (Capterra); agencias argentinas:
 * $400.000 a $1.200.000 (dpestudio.com.ar, mindcircus.agency,
 * marketinguno.com.ar); en inglés, US$ 1.500 a 10.000 (Hostinger). El de
 * Postty es el de PRICING_COPY con el regalo.
 *
 * [precios por cliente, 2026-12-22] Las cuatro facturas siguen al tipo de cliente
 * elegido en los precios: el emprendedor se compara con un CM freelance y una
 * agencia; la empresa, con su propio diseñador y editor (uiuxjobsboard nov-2026,
 * avisos de Indeed) y una agencia grande (US$ 1.500 a 5.000); la agencia, con
 * su equipo y con creadores de video UGC (US$ 33 a 230 por video, AG Creators Hub).
 */

import { useEffect, useRef, useState } from "react";
import { useCopy } from "@/i18n/locale";
import { pausarRegalo } from "@/lib/giftDiscount";
import { PRECIO, pesos } from "@/lib/precios";
import type { Segmento } from "@/components/PlanesEquipo";

type Valor = "si" | "no" | "medias" | string;
type Factura = { nombre: string; filas: Valor[]; precio: string[]; nota: string; por: string };
/** Lo que cambia con el tipo de cliente que se eligió arriba, en los precios. */
type Caso = { sub: string; filas: string[]; facturas: Factura[]; antes: string | null; pie: string };

/** En inglés se nombra la moneda: ARS 349,999. */
const ars = (n: number) => `ARS ${pesos(n, "en").slice(1)}`;

const COPY = {
  es: {
    titulo: "Compará las facturas",
    mes: "1 mes de marketing",
    si: "Sí", no: "No", medias: "A medias", total: "Total", por: "Atendido por", sello: "Ya publicado",
    casos: {
      emprendedor: {
        sub: "Un mes de marketing, lado a lado.",
        filas: ["Conoce tu marca", "Mira a tu competencia", "Publica en tus redes", "Lanza en Meta", "Mejora tus ads solo", "Tu primera campaña"],
        facturas: [
          { nombre: "ChatGPT y otras IA", filas: ["medias", "medias", "no", "medias", "no", "La armás vos"], precio: ["US$ 20", "por mes cada una"], nota: "+ todo tu tiempo", por: "vos" },
          { nombre: "Community manager", filas: ["si", "medias", "si", "medias", "no", "Días"], precio: ["$540.000 a", "$1.240.000 por mes"], nota: "+ igual lo coordinás vos", por: "un freelance" },
          { nombre: "Agencia", filas: ["si", "medias", "si", "si", "medias", "Semanas"], precio: ["$400.000 a", "$1.200.000 por mes"], nota: "¿¡todos los meses!?", por: "un ejecutivo" },
          { nombre: "Postty", filas: ["si", "si", "si", "si", "si", "Minutos"], precio: ["$79.999", "por mes"], nota: "y tu finde libre", por: "Postty" },
        ],
        antes: "$159.999",
        pie: "Precios de referencia de diciembre de 2026, sin impuestos ni la inversión en anuncios. Community manager freelance: US$ 325 a 750 por mes (iProUP, Coderhouse), a $1.655 por dólar. Postty: plan Basic con el 50% de regalo.",
      },
      empresa: {
        sub: "Un mes de marketing de tu empresa, lado a lado.",
        filas: ["Conoce tu marca", "Mira a tu competencia", "Videos todas las semanas", "Publica en tus redes", "Lanza y mejora en Meta", "Tu primera campaña"],
        facturas: [
          { nombre: "ChatGPT y otras IA", filas: ["medias", "medias", "medias", "no", "medias", "La armás vos"], precio: ["US$ 20", "por persona al mes"], nota: "+ cada uno por su lado", por: "tu equipo" },
          { nombre: "Diseñador y editor", filas: ["si", "no", "si", "medias", "no", "Falta alguien"], precio: ["$2.000.000 a", "$3.800.000 por mes"], nota: "+ falta quien pauta", por: "tu equipo" },
          { nombre: "Agencia", filas: ["si", "medias", "medias", "si", "medias", "Semanas"], precio: ["$2.500.000 a", "$8.300.000 por mes"], nota: "¿¡todos los meses!?", por: "un ejecutivo" },
          { nombre: "Postty", filas: ["si", "si", "si", "si", "si", "Minutos"], precio: [pesos(PRECIO.empresa.basic), "por mes"], nota: "y tu equipo, enfocado", por: "Postty" },
        ],
        antes: null,
        pie: "Precios de referencia de diciembre de 2026, sin impuestos ni la inversión en anuncios. Diseñador gráfico junior a semi senior: $1.300.000 a $2.300.000 por mes (uiuxjobsboard, noviembre de 2026); editor de video: $700.000 a $1.500.000 (avisos de Indeed); agencia: US$ 1.500 a 5.000 por mes, a $1.655 por dólar. Postty: plan Empresa Basic, hasta 3 personas.",
      },
      agencia: {
        sub: "Un mes de tu agencia, lado a lado.",
        filas: ["Aprende cada marca", "Videos para cada cliente", "Publica en cada cuenta", "Lanza y mejora en Meta", "Mejora los ads solo", "Sumar un cliente"],
        facturas: [
          { nombre: "ChatGPT y otras IA", filas: ["medias", "medias", "no", "medias", "no", "Más horas"], precio: ["US$ 20", "por persona al mes"], nota: "+ las horas de tu equipo", por: "tu equipo" },
          { nombre: "Diseñador y editor", filas: ["si", "medias", "no", "no", "no", "Otro sueldo"], precio: ["$2.000.000 a", "$3.800.000 por mes"], nota: "+ sueldos que no escalan", por: "tu equipo" },
          { nombre: "Creadores de video", filas: ["medias", "si", "no", "no", "no", "Más creadores"], precio: ["US$ 33 a 230", "por cada video"], nota: "× todos los del mes", por: "un creador" },
          { nombre: "Postty", filas: ["si", "si", "si", "si", "si", "Minutos"], precio: [pesos(PRECIO.agencia.basic), "por mes"], nota: "y sumás clientes", por: "Postty" },
        ],
        antes: null,
        pie: "Precios de referencia de diciembre de 2026, sin impuestos ni la inversión en anuncios. Diseñador gráfico junior a semi senior: $1.300.000 a $2.300.000 por mes (uiuxjobsboard, noviembre de 2026); editor de video: $700.000 a $1.500.000 (avisos de Indeed); creadores de video UGC: US$ 33 a 230 por video (AG Creators Hub, noviembre de 2026). Postty: plan Agencia Basic, 5 marcas.",
      },
    } as Record<Segmento, Caso>,
  },
  en: {
    titulo: "Compare the receipts",
    mes: "1 month of marketing",
    si: "Yes", no: "No", medias: "Partly", total: "Total", por: "Served by", sello: "Already live",
    casos: {
      emprendedor: {
        sub: "One month of marketing, side by side.",
        filas: ["Knows your brand", "Watches competitors", "Posts to your socials", "Launches on Meta", "Improves ads itself", "Your first campaign"],
        facturas: [
          { nombre: "ChatGPT & other AI", filas: ["medias", "medias", "no", "medias", "no", "You build it"], precio: ["US$20", "a month each"], nota: "+ all of your time", por: "you" },
          { nombre: "Community manager", filas: ["si", "medias", "si", "medias", "no", "Days"], precio: ["US$325 to", "750 a month"], nota: "+ you still run it", por: "a freelancer" },
          { nombre: "Agency", filas: ["si", "medias", "si", "si", "medias", "Weeks"], precio: ["US$1,500 to", "10,000 a month"], nota: "every month?!", por: "an account manager" },
          { nombre: "Postty", filas: ["si", "si", "si", "si", "si", "Minutes"], precio: ["ARS 79,999", "a month"], nota: "and your weekend back", por: "Postty" },
        ],
        antes: "ARS 159,999",
        pie: "Reference prices from December 2026, before taxes and ad spend. Freelance community manager in Argentina: US$325 to 750 a month (iProUP, Coderhouse). Postty: Basic plan with the 50% gift.",
      },
      empresa: {
        sub: "One month of your company's marketing, side by side.",
        filas: ["Knows your brand", "Watches competitors", "Videos every week", "Posts to your socials", "Runs & improves Meta", "Your first campaign"],
        facturas: [
          { nombre: "ChatGPT & other AI", filas: ["medias", "medias", "medias", "no", "medias", "You build it"], precio: ["US$20", "per person a month"], nota: "+ everyone on their own", por: "your team" },
          { nombre: "Designer & editor", filas: ["si", "no", "si", "medias", "no", "Nobody"], precio: ["US$1,200 to", "2,300 a month"], nota: "+ nobody runs ads", por: "your team" },
          { nombre: "Agency", filas: ["si", "medias", "medias", "si", "medias", "Weeks"], precio: ["US$1,500 to", "5,000 a month"], nota: "every month?!", por: "an account manager" },
          { nombre: "Postty", filas: ["si", "si", "si", "si", "si", "Minutes"], precio: [ars(PRECIO.empresa.basic), "a month"], nota: "and a focused team", por: "Postty" },
        ],
        antes: null,
        pie: "Reference prices from December 2026, before taxes and ad spend. Junior to mid graphic designer in Argentina: ARS 1.3M to 2.3M a month (uiuxjobsboard, November 2026); video editor: ARS 0.7M to 1.5M (Indeed listings); agency: US$1,500 to 5,000 a month. Postty: Company Basic plan, up to 3 people.",
      },
      agencia: {
        sub: "One month of your agency, side by side.",
        filas: ["Learns every brand", "Videos for each client", "Posts to each account", "Runs & improves Meta", "Improves ads itself", "Adding a client"],
        facturas: [
          { nombre: "ChatGPT & other AI", filas: ["medias", "medias", "no", "medias", "no", "More hours"], precio: ["US$20", "per person a month"], nota: "+ your team's hours", por: "your team" },
          { nombre: "Designer & editor", filas: ["si", "medias", "no", "no", "no", "Another salary"], precio: ["US$1,200 to", "2,300 a month"], nota: "+ salaries don't scale", por: "your team" },
          { nombre: "Video creators", filas: ["medias", "si", "no", "no", "no", "More creators"], precio: ["US$33 to 230", "per video"], nota: "× every video", por: "a creator" },
          { nombre: "Postty", filas: ["si", "si", "si", "si", "si", "Minutes"], precio: [ars(PRECIO.agencia.basic), "a month"], nota: "and more clients", por: "Postty" },
        ],
        antes: null,
        pie: "Reference prices from December 2026, before taxes and ad spend. Junior to mid graphic designer in Argentina: ARS 1.3M to 2.3M a month (uiuxjobsboard, November 2026); video editor: ARS 0.7M to 1.5M (Indeed listings); UGC video creators: US$33 to 230 per video (AG Creators Hub, November 2026). Postty: Agency Basic plan, 5 brands.",
      },
    } as Record<Segmento, Caso>,
  },
};

const ROJO = "#E0343C", AZUL = "#1267D6";
const lim = (x: number) => Math.min(1, Math.max(0, x));
const suave = (a: number, b: number, x: number) => { const t = lim((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/** Cuánto queda torcida cada una cuando la impresora la suelta. */
const CAE = [-1.1, 0.8, -0.7, 1.3];

/** Un trazo que el scroll dibuja entre `de` y `a` (0 a 1 dentro de las marcas de su factura). */
const marca = (de: number, dura = 0.1) => ({ "data-marca": `${de},${de + dura}` });

function Tachado({ de }: { de: number }) {
  return (
    <svg {...marca(de)} aria-hidden="true" viewBox="0 0 200 10" preserveAspectRatio="none" className="trazo absolute -inset-x-[2%] top-[18%] h-[64%] w-[104%]">
      <path d="M1 6.2 C 40 3.6, 78 7, 118 5 S 178 3.2, 199 4.6" fill="none" stroke={ROJO} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
    </svg>
  );
}
function Onda({ de }: { de: number }) {
  return (
    <svg {...marca(de)} aria-hidden="true" viewBox="0 0 64 6" preserveAspectRatio="none" className="trazo absolute inset-x-0 -bottom-[0.28em] h-[0.4em] w-full">
      <path d="M0 3 q4 -4 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0" fill="none" stroke={ROJO} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
function Tilde({ de }: { de: number }) {
  return (
    <svg {...marca(de)} aria-hidden="true" viewBox="0 0 20 16" className="trazo-redondo absolute -left-[1.45em] top-[0.05em] h-[1em] w-[1.25em]">
      <path d="M2 9 L7.4 14 L18 2" fill="none" pathLength={1} stroke={AZUL} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Circulo({ de, color }: { de: number; color: string }) {
  return (
    <svg {...marca(de, 0.2)} aria-hidden="true" viewBox="0 0 220 70" preserveAspectRatio="none" className="trazo-redondo pointer-events-none absolute -inset-x-[0.5em] -inset-y-[0.4em] h-[calc(100%+0.8em)] w-[calc(100%+1em)] overflow-visible">
      <path d="M150 7 C 84 -2, 8 10, 6 37 C 4 62, 78 68, 128 65 C 182 62, 216 50, 214 32 C 212 12, 150 4, 92 9" fill="none" pathLength={1} stroke={color} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Papel({ f, i, c, caso }: { f: Factura; i: number; c: (typeof COPY)["es"]; caso: Caso }) {
  const nuestra = i === 3, tinta = nuestra ? AZUL : ROJO, texto = (v: Valor) => (v === "si" ? c.si : v === "no" ? c.no : v === "medias" ? c.medias : v);
  return (
    <div className="factura px-[1.7em] pb-[2em] pt-[1.5em] text-[#2A2B30]">
      <div className="text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {nuestra && <img src="/icon-192.png" alt="" width={40} height={40} className="mx-auto mb-[0.4em] h-[2.5em] w-[2.5em] rounded-[0.65em]" />}
        <h3 className="whitespace-nowrap font-heading text-[1.42em] font-semibold leading-tight tracking-[-0.02em] text-[#0D1522]">{f.nombre}</h3>
        <p className="mt-[0.5em] text-[0.74em] uppercase tracking-[0.04em] text-[#6E6F77]">{c.mes}</p>
      </div>
      <dl className="my-[1.15em] space-y-[0.62em] border-y border-dashed border-[#B9B8B2] py-[1.1em] text-[0.78em] uppercase leading-[1.3]">
        {caso.filas.map((fila, k) => {
          const v = f.filas[k], t = k * 0.1;
          return (
            <div key={fila} className="relative flex items-baseline gap-[0.5em] whitespace-nowrap">
              {v === "si" && <Tilde de={t} />}
              <dt>{fila}</dt>
              <span aria-hidden="true" className="min-w-[0.8em] flex-1 -translate-y-[0.22em] border-b border-dotted border-[#A9A8A2]" />
              <dd className={`relative ${v === "si" || (nuestra && k === 5) ? "font-bold text-[#0D1522]" : "text-[#6E6F77]"}`}>
                {texto(v)}
                {(v === "medias" || (k === 5 && !nuestra)) && <Onda de={t} />}
                {nuestra && k === 5 && <span {...marca(t)} aria-hidden="true" className="trazo absolute -inset-x-[0.2em] -bottom-[0.15em] h-[0.2em] rounded-full" style={{ background: AZUL }} />}
              </dd>
              {v === "no" && <Tachado de={t} />}
            </div>
          );
        })}
      </dl>
      <div className="flex min-h-[8.6em] flex-col items-center text-center">
        <p className="text-[0.74em] uppercase text-[#6E6F77]">{c.total}{nuestra && caso.antes && <> <s className="ml-[0.4em] text-[#8B8C93] decoration-[#E0343C] decoration-2">{caso.antes}</s></>}</p>
        <p className={`relative mt-[0.45em] whitespace-nowrap font-heading font-semibold leading-[1.12] tracking-[-0.03em] text-[#0D1522] ${f.precio[1].length > 12 ? "text-[1.45em]" : "text-[1.75em]"}`}>
          {nuestra && <span {...marca(0.55, 0.15)} aria-hidden="true" className="trazo absolute -inset-x-[0.25em] inset-y-[0.12em] -rotate-1 rounded-[0.2em] bg-[#D6F951]" />}
          <span className="relative">{f.precio[0]}{f.precio[1].length > 12 ? <br /> : " "}{f.precio[1]}</span>
          {i >= 2 && <Circulo de={0.66} color={tinta} />}
        </p>
        <p {...marca(0.8, 0.2)} className="a-mano trazo mt-[0.55em] -rotate-3 whitespace-nowrap text-[1.6em] leading-none" style={{ color: tinta }}>{f.nota}</p>
        {nuestra && (
          <span {...marca(0.88, 0.12)} aria-hidden="true" className="sello mb-[1.5em] mt-[1.3em] inline-block -rotate-3 rounded-[0.35em] border-2 px-[0.6em] py-[0.25em] text-[0.82em] font-bold uppercase tracking-[0.12em]" style={{ color: AZUL, borderColor: AZUL, opacity: "calc(var(--x, 0) * 0.85)", scale: "calc(2 - var(--x, 0))" }}>{c.sello}</span>
        )}
      </div>
      <div className="relative text-center">
        <p className="whitespace-nowrap text-[0.74em] uppercase text-[#6E6F77]">{c.por}: {f.por}</p>
        <div aria-hidden="true" className="factura-barras mt-[0.8em] h-[2.7em] w-full" />
      </div>
    </div>
  );
}

export default function Facturas({ segmento = "emprendedor" }: { segmento?: Segmento }) {
  const c = useCopy(COPY);
  // [precios por cliente] Las facturas comparan contra lo que gasta ESE cliente.
  const caso = c.casos[segmento];
  const seccion = useRef<HTMLElement>(null);
  const [quieto, setQuieto] = useState(false);

  useEffect(() => {
    const sec = seccion.current; if (!sec) return;
    const piezas = [...sec.querySelectorAll<HTMLElement>("[data-factura]")].map((el) => ({
      el, papel: el.querySelector<HTMLElement>("[data-papel]")!, sombra: el.querySelector<HTMLElement>("[data-cae]")!, luz: el.querySelector<HTMLElement>("[data-luz]")!,
      marcas: [...el.querySelectorAll<HTMLElement | SVGElement>("[data-marca]")].map((m) => { const [a, b] = m.dataset.marca!.split(",").map(Number); return { m, a, b, antes: -1 }; }),
    }));
    const escribir = (p: number, chico: boolean) => piezas.forEach(({ el, papel, sombra, luz, marcas }, i) => {
      let sale: number, anota: number, aparte = 0, entra = 1;
      if (chico) { /* de a una: sale, se anota y deja lugar a la próxima */
        const s = p * 4.15 - i; entra = suave(-0.12, 0.02, s); sale = lim((s + 0.02) / 0.34); anota = lim((s - 0.32) / 0.44); aparte = i < 3 ? suave(0.86, 1.02, s) : 0;
      } else { sale = lim((p - 0.02 - i * 0.045) / 0.2); anota = lim((p - 0.25 - i * 0.12) / 0.2); }
      const fin = chico ? 0 : suave(0.86, 0.97, p), nuestra = i === 3, hecho = suave(0.9, 1, sale);
      papel.style.clipPath = sale >= 1 ? "none" : `inset(0 -20% ${((1 - sale) * 100).toFixed(2)}% -20%)`;
      sombra.style.transform = `rotate(${(CAE[i] * hecho).toFixed(2)}deg)`;
      luz.style.background = sale >= 1 ? "#2FBF62" : sale > 0 ? "#FFA928" : "#C9CBD1";
      const o = chico ? entra * (1 - aparte) : nuestra ? 1 : 1 - 0.58 * fin;
      el.style.opacity = o.toFixed(3); el.style.visibility = o < 0.01 ? "hidden" : "visible";
      el.style.transform = chico ? `translate3d(${(-aparte * 70).toFixed(1)}%, 0, 0) rotate(${(-aparte * 9).toFixed(2)}deg)` : `translate3d(0, ${((nuestra ? -1.4 : 0.5) * fin).toFixed(2)}em, 0) scale(${(1 + (nuestra ? 0.05 : -0.03) * fin).toFixed(4)})`;
      marcas.forEach((k) => { const x = suave(k.a, k.b, anota); if (x !== k.antes) { k.antes = x; k.m.style.setProperty("--x", x.toFixed(3)); } });
    });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { escribir(1, false); const r = requestAnimationFrame(() => setQuieto(true)); return () => cancelAnimationFrame(r); }
    let raf = 0, ve = false, p = -1, antes = 0;
    const cuadro = (ahora: number) => {
      raf = 0; const r = sec.getBoundingClientRect(), meta = lim((innerHeight * 0.45 - r.top) / (r.height - innerHeight * 0.62));
      const dt = Math.min(0.05, antes ? (ahora - antes) / 1000 : 0); antes = ahora;
      const sig = p < 0 ? meta : p + (meta - p) * (1 - Math.exp(-dt * 9));
      const listo = Math.abs(meta - sig) < 0.0002; p = listo ? meta : sig; escribir(p, innerWidth < 1024);
      if (ve && !listo) raf = requestAnimationFrame(cuadro); else antes = 0;
    };
    const mover = () => { if (!raf && ve) raf = requestAnimationFrame(cuadro); };
    /* Mientras se comparan, el cartel del regalo espera: no corta por la mitad. */
    const pausa = window.setInterval(() => { if (ve && p > 0.01 && p < 0.995) pausarRegalo(3000); }, 700);
    const io = new IntersectionObserver(([e]) => { ve = e.isIntersecting; mover(); }, { rootMargin: "20% 0px" });
    io.observe(sec); addEventListener("scroll", mover, { passive: true }); addEventListener("resize", mover);
    return () => { clearInterval(pausa); io.disconnect(); cancelAnimationFrame(raf); removeEventListener("scroll", mover); removeEventListener("resize", mover); };
  }, [c, caso]);

  return (
    <section ref={seccion} id="comparacion" className={quieto ? "py-20" : "h-[560svh] lg:h-[330svh]"}>
      <div className={`flex flex-col items-center justify-center overflow-hidden px-4 ${quieto ? "" : "sticky top-0 h-[100svh] pt-[4.5rem]"}`}>
        <h2 className="text-center font-heading text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">{c.titulo}</h2>
        <p className="mt-2 text-center text-base text-[#0D1522]/60 md:text-lg">{caso.sub}</p>
        {/* Todo mide en em: la factura entra entera en cualquier pantalla. */}
        <div className={`relative mt-[1.6em] grid w-full justify-center text-[min(4.3vw,1.74svh,19px)] lg:grid-cols-[repeat(4,21.5em)] lg:gap-x-[0.9em] lg:text-[min(1.1vw,1.8svh,17px)] ${quieto ? "gap-10" : ""}`}>
          {caso.facturas.map((f, i) => (
            <article key={i} data-factura className={`relative w-[21.5em] ${quieto ? "" : "max-lg:col-start-1 max-lg:row-start-1"} ${i === 3 ? "z-10" : ""}`}>
              <div aria-hidden="true" className="relative z-10 h-[1.25em] rounded-full bg-gradient-to-b from-white to-[#ECEDF0] shadow-[0_4px_12px_rgba(13,21,34,0.16),inset_0_1px_0_#fff]">
                <span className="absolute inset-x-[1.1em] top-1/2 h-[0.22em] -translate-y-1/2 rounded-full bg-[#1B1D24]" />
                <span data-luz className="absolute -top-[0.75em] right-[1.1em] h-[0.45em] w-[0.45em] rounded-full" />
              </div>
              <div data-cae className="-mt-[0.6em] px-[0.9em] [transform-origin:50%_0] drop-shadow-[0_14px_16px_rgba(13,21,34,0.16)]">
                <div data-papel style={{ clipPath: "inset(0 -20% 100% -20%)" }}><Papel f={f} i={i} c={c} caso={caso} /></div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-[1.4rem] max-w-[46rem] text-balance text-center text-[11px] leading-snug text-[#0D1522]/60">{caso.pie}</p>
      </div>
    </section>
  );
}
