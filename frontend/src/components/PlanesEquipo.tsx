"use client";

/**
 * Precios por tipo de cliente (Juan, 2026-12-22).
 *
 * Arriba de las tarjetas, un selector con tres clientes: Emprendedor, Empresa y
 * Agencia. Emprendedor muestra las tarjetas de siempre (Gratis, Basic, Pro, en
 * Landing.tsx). Empresa y Agencia muestran Basic, Pro y Flex; la tarjeta Flex
 * se da vuelta y se vuelve la calculadora: posts, carruseles y videos con su
 * duración (y cuántas marcas, en Agencia), con el precio por mes al toque.
 *
 * Los créditos son los de la app: una imagen = 4, un segundo de video = 2 (lo
 * que la landing promete desde el 16/12), un carrusel = 5 imágenes.
 *
 * El botón abre el pago de Mercado Pago (la app recibe `?plan=empresa-basic` y
 * el servidor calcula el precio). Lo que pasa de MAXIMO_MERCADO_PAGO no se puede
 * pagar solo: ahí el botón lleva a la agenda (#agenda).
 *
 * Los precios viven en `lib/precios.ts`.
 */

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState, useSyncExternalStore, type ComponentType, type SVGProps } from "react";
import {
  ArrowLeft,
  Briefcase02,
  Building07,
  ArrowRight,
  CalendarCheck01,
  Calculator,
  Image01 as ImageIcon,
  LayersThree01,
  Minus,
  Plus,
  Users01,
  Rocket02,
  VideoRecorder as VideoIcon,
} from "@untitledui/icons";
import { BadgeDescuento } from "@/components/BadgeDescuento";
import { useCopy, useLocale } from "@/i18n/locale";
import { trackEvent, useCheckoutEquipoUrl } from "@/lib/pixel";
import { BAJA_DE_LANZAMIENTO, FLEX, MAXIMO_MERCADO_PAGO, PERSONA_EXTRA, PRECIO } from "@/lib/precios";

export type Segmento = "emprendedor" | "empresa" | "agencia";
type SegmentoEquipo = Exclude<Segmento, "emprendedor">;
type IconType = ComponentType<SVGProps<SVGSVGElement> & { className?: string }>;

/* ── Los números (una sola fuente para tarjetas y calculadora) ───────────── */

const CREDITOS_IMAGEN = 4;
/** Segundo de video con Happy Wan a 720p: lo mismo que cobra la app (Juan, 2026-12-22). */
const CREDITOS_SEGUNDO_VIDEO = 3;
const CARDS_POR_CARRUSEL = 5;
const VIDEO_REFERENCIA_S = 10;

interface Plan {
  id: "basic" | "pro";
  precio: number;
  creditos: number;
  marcas: number;
  personas: number;
  /** La mezcla de referencia: videos de 10 s + imágenes. Va cargada a video (~90 % de los
   *  créditos): todos quieren video y hay que mostrar que entran muchos (Juan, 2026-12-22). */
  mezclaVideos: number;
}

const PLANES: Record<SegmentoEquipo, [Plan, Plan]> = {
  empresa: [
    { id: "basic", precio: PRECIO.empresa.basic, creditos: 1000, marcas: 1, personas: 3, mezclaVideos: 30 },
    { id: "pro", precio: PRECIO.empresa.pro, creditos: 2500, marcas: 1, personas: 8, mezclaVideos: 80 },
  ],
  agencia: [
    { id: "basic", precio: PRECIO.agencia.basic, creditos: 2000, marcas: 5, personas: 5, mezclaVideos: 60 },
    // Más marcas y créditos que la Basic por el mismo escalón: por marca sale más barato.
    { id: "pro", precio: PRECIO.agencia.pro, creditos: 6000, marcas: 15, personas: 12, mezclaVideos: 180 },
  ],
};

/** El mínimo de créditos de la Flex: fijo en Empresa, por marca en Agencia. */
const creditosMinimos = (segmento: SegmentoEquipo, marcas: number) =>
  FLEX[segmento].creditosMin * (segmento === "agencia" ? marcas : 1);

/** Las personas que trae la Flex sin costo: Empresa 3; Agencia 1 por marca, mínimo 2. */
export function personasIncluidas(segmento: SegmentoEquipo, marcas: number): number {
  return segmento === "agencia" ? Math.max(2, marcas) : 3;
}

const creditosPorVideo = (segundos: number) => segundos * CREDITOS_SEGUNDO_VIDEO;
const VIDEO_10S = creditosPorVideo(VIDEO_REFERENCIA_S);

function mezclaDe(plan: Plan) {
  const imagenes = Math.floor((plan.creditos - plan.mezclaVideos * VIDEO_10S) / CREDITOS_IMAGEN);
  return {
    videos: plan.mezclaVideos,
    imagenes,
    soloVideos: Math.floor(plan.creditos / VIDEO_10S),
    soloImagenes: Math.floor(plan.creditos / CREDITOS_IMAGEN),
  };
}

interface Pedido {
  marcas: number;
  posts: number;
  carruseles: number;
  videos: number;
  duracion: number;
  /** null = las incluidas (sigue a las marcas hasta que la persona lo toque). */
  personas: number | null;
}

/** Nunca menos que las incluidas (Juan, 2026-12-22): si el plan ya trae 4, el
 *  mínimo es 4, también cuando se suman marcas después de tocar personas. */
function personasDe(segmento: SegmentoEquipo, p: Pedido): number {
  const incluidas = personasIncluidas(segmento, p.marcas);
  return Math.max(incluidas, p.personas ?? incluidas);
}

export function creditosDelPedido(p: Pedido): number {
  return (
    p.posts * CREDITOS_IMAGEN +
    p.carruseles * CARDS_POR_CARRUSEL * CREDITOS_IMAGEN +
    p.videos * creditosPorVideo(p.duracion)
  );
}

/** Los créditos que se cobran y se entregan: los pedidos o el mínimo. */
export const creditosDeFlex = (segmento: SegmentoEquipo, p: Pedido) =>
  Math.max(creditosMinimos(segmento, p.marcas), creditosDelPedido(p));

export function precioFlex(segmento: SegmentoEquipo, p: Pedido): number {
  const f = FLEX[segmento];
  const marcas = segmento === "agencia" ? Math.max(f.marcasMin, p.marcas) : 1;
  const extra = Math.max(0, personasDe(segmento, p) - personasIncluidas(segmento, marcas));
  const bruto = f.fijo + f.porMarca * marcas + creditosDeFlex(segmento, p) * f.porCredito + extra * PERSONA_EXTRA;
  return Math.round(bruto / 1000) * 1000;
}

/* ── Textos ──────────────────────────────────────────────────────────────── */

const COPY = {
  es: {
    selector: { emprendedor: "Emprendedor", empresa: "Empresa", agencia: "Agencia" },
    bajada: {
      empresa: "Para el equipo de marketing de una marca: todos trabajan sobre la misma cuenta.",
      agencia: "Para agencias: cada cliente con su marca, su Instagram y su Meta, desde una sola cuenta.",
    },
    perMonth: "/mes",
    off: (n: number) => `${n}% OFF`,
    hasta: (fecha: string) => `hasta el ${fecha}`,
    recomendado: "Recomendado",
    comprar: "Empezar ahora",
    demo: "Agendá una demo",
    plan: { basic: "Basic", pro: "Pro", flex: "Flex" },
    blurb: {
      empresa: {
        basic: "El equipo de marketing, con el contenido y las campañas de un mes en una tarde",
        pro: "Para equipos grandes que publican todos los días",
      },
      agencia: {
        basic: "Tus primeros clientes, cada uno con su estilo",
        pro: "Para agencias que manejan muchas marcas a la vez",
      },
    },
    creditosTotal: (c: string) => `${c} créditos por mes, que equivalen a:`,
    videos: (n: string) => `${n} videos`,
    videosSub: "de 10 segundos cada uno",
    imagenes: (n: string) => `${n} imágenes`,
    mix: (v: string, i: string) => `Combinalos como quieras: ${v} videos o ${i} imágenes.`,
    compartidos: "Los créditos se reparten entre todas las marcas.",
    marcas: (n: number) => (n === 1 ? "1 marca" : `Hasta ${n} marcas`),
    // Cada persona ocupa un lugar, aunque trabaje en varias marcas (Juan, 2026-12-22).
    personas: (n: number, s: SegmentoEquipo) =>
      s === "agencia" ? `Hasta ${n} personas, en las marcas que quieras` : `Hasta ${n} personas del equipo`,
    featuresBase: {
      empresa: ["Publicación automática en Instagram y Meta", "Optimización de campañas de Meta"],
      agencia: ["Cada marca con su Instagram y su Meta", "Optimización de campañas de cada cliente"],
    },
    plus: (base: string) => `Todo lo de ${base}, más:`,
    featuresPro: ["Modelos Pro de IA para video", "Soporte prioritario"],
    flex: {
      precio: "A tu medida",
      blurb: "Elegís cuánto contenido necesitás por mes y ves el precio al instante",
      abrir: "Armá el tuyo",
      puntos: ["Posts, carruseles y videos", "La duración de cada video", "Las personas de tu equipo", "Pagás sólo lo que usás"],
      titulo: "Armá tu plan",
      volver: "Volver",
      marcas: "Marcas",
      posts: "Posts",
      carruseles: "Carruseles",
      carruselesSub: "de 5 imágenes",
      videos: "Videos",
      duracion: (s: number) => `Cada video dura ${s} segundos`,
      porMes: "Por mes",
      porMesAgencia: "Por mes, entre todas las marcas",
      personas: "Personas",
      incluidas: (n: number, precio: string) => `${n} incluidas, cada una más suma ${precio}`,
      resumen: (c: string, n: number) => `${c} créditos por mes · ${n} ${n === 1 ? "persona" : "personas"}`,
      minimo: (c: string, resto: string) => `La Flex arranca en ${c} créditos por mes: te quedan ${resto} para lo que quieras.`,
      conviene: (plan: string, precio: string) => `Con esto te conviene ${plan}: ${precio} por mes.`,
    },
  },
  en: {
    selector: { emprendedor: "Solo founder", empresa: "Company", agencia: "Agency" },
    bajada: {
      empresa: "For the marketing team of one brand: everyone works on the same account.",
      agencia: "For agencies: every client with its own brand, Instagram and Meta, from one account.",
    },
    perMonth: "ARS/mo",
    comprar: "Get started",
    off: (n: number) => `${n}% OFF`,
    hasta: (fecha: string) => `until ${fecha}`,
    recomendado: "Recommended",
    demo: "Book a demo",
    plan: { basic: "Basic", pro: "Pro", flex: "Flex" },
    blurb: {
      empresa: {
        basic: "Your marketing team gets a month of content and campaigns in an afternoon",
        pro: "For large teams that publish every day",
      },
      agencia: {
        basic: "Your first clients, each one with its own style",
        pro: "For agencies running many brands at once",
      },
    },
    creditosTotal: (c: string) => `${c} credits a month, which add up to:`,
    videos: (n: string) => `${n} videos`,
    videosSub: "10 seconds each",
    imagenes: (n: string) => `${n} images`,
    mix: (v: string, i: string) => `Mix them however you like: ${v} videos or ${i} images.`,
    compartidos: "Credits are shared across all brands.",
    marcas: (n: number) => (n === 1 ? "1 brand" : `Up to ${n} brands`),
    personas: (n: number, s: SegmentoEquipo) =>
      s === "agencia" ? `Up to ${n} people, on any of your brands` : `Up to ${n} team members`,
    featuresBase: {
      empresa: ["Automatic publishing to Instagram and Meta", "Meta campaign optimization"],
      agencia: ["Each brand with its own Instagram and Meta", "Campaign optimization for every client"],
    },
    plus: (base: string) => `Everything in ${base}, plus:`,
    featuresPro: ["Pro AI video models", "Priority support"],
    flex: {
      precio: "Made to fit",
      blurb: "Choose how much content you need a month and see the price instantly",
      abrir: "Build your own",
      puntos: ["Posts, carousels and videos", "The length of each video", "Your team members", "Pay only for what you use"],
      titulo: "Build your plan",
      volver: "Back",
      marcas: "Brands",
      posts: "Posts",
      carruseles: "Carousels",
      carruselesSub: "5 images each",
      videos: "Videos",
      duracion: (s: number) => `Each video lasts ${s} seconds`,
      porMes: "Per month",
      porMesAgencia: "Per month, across all brands",
      personas: "People",
      incluidas: (n: number, precio: string) => `${n} included, each extra adds ${precio}`,
      resumen: (c: string, n: number) => `${c} credits a month · ${n} ${n === 1 ? "person" : "people"}`,
      minimo: (c: string, resto: string) => `Flex starts at ${c} credits a month: you have ${resto} left for anything else.`,
      conviene: (plan: string, precio: string) => `For this, ${plan} is the better deal: ${precio} a month.`,
    },
  },
};

function useFormato() {
  const locale = useLocale();
  const nf = useMemo(() => new Intl.NumberFormat(locale === "es" ? "es-AR" : "en-US"), [locale]);
  return {
    numero: (n: number) => nf.format(n),
    precio: (n: number) => `$${nf.format(n)}`,
  };
}

/* ── El selector de cliente ──────────────────────────────────────────────── */

const ICONOS: Record<Segmento, IconType> = {
  emprendedor: Rocket02,
  empresa: Building07,
  agencia: Briefcase02,
};

export function SegmentoSelector({ value, onChange }: { value: Segmento; onChange: (s: Segmento) => void }) {
  const t = useCopy(COPY);
  return (
    <div className="flex justify-center">
      {/* Todo el carril es clickeable y lleva la mano (Juan, 2026-12-22): el borde y
          los huecos entre opciones no eran botón y ahí salía la flecha. Un click
          en el carril elige la opción más cercana. */}
      <div
        role="tablist"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          const botones = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("button")];
          const distancia = (b: HTMLButtonElement) => {
            const r = b.getBoundingClientRect();
            return e.clientX < r.left ? r.left - e.clientX : e.clientX > r.right ? e.clientX - r.right : 0;
          };
          botones.sort((x, y) => distancia(x) - distancia(y))[0]?.click();
        }}
        className="inline-flex cursor-pointer select-none items-center gap-0.5 rounded-full bg-[#0D1522]/[0.05] p-1 sm:gap-1 [&_*]:cursor-pointer"
      >
        {(["emprendedor", "empresa", "agencia"] as const).map((opcion) => {
          const elegido = value === opcion;
          const Icono = ICONOS[opcion];
          return (
            <button
              key={opcion}
              type="button"
              role="tab"
              aria-selected={elegido}
              onClick={() => onChange(opcion)}
              className={`relative z-10 flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1.5 text-[0.78rem] font-semibold transition-colors sm:gap-2 sm:px-5 sm:py-2.5 sm:text-base ${
                elegido ? "text-[#0D1522]" : "text-[#0D1522]/55 hover:text-[#0D1522]/80"
              }`}
            >
              {elegido && (
                <motion.span
                  layoutId="segmento-thumb"
                  className="pointer-events-none absolute inset-0 rounded-full border border-white/60 bg-white/75 shadow-[0_4px_16px_rgba(13,21,34,0.08),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl backdrop-saturate-150"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center">
                <motion.span
                  key={elegido ? `${opcion}-on` : `${opcion}-off`}
                  initial={false}
                  animate={
                    elegido
                      ? { scale: [1, 1.35, 0.9, 1.08, 1], rotate: [0, -14, 10, -4, 0], y: [0, -4, 0, -1, 0] }
                      : { scale: 1, rotate: 0, y: 0 }
                  }
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className={`flex size-[1.4rem] items-center justify-center rounded-full transition-colors sm:size-7 ${
                    elegido ? "bg-[#D6F951]" : "bg-transparent"
                  }`}
                >
                  <Icono className="size-[0.85rem] sm:size-[1.05rem]" />
                </motion.span>
              </span>
              <span className="relative z-10">{t.selector[opcion]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Piezas de las tarjetas ──────────────────────────────────────────────── */

function Tilde() {
  return (
    <div className="flex h-[1.15rem] w-[1.15rem] shrink-0 items-center justify-center rounded-full bg-[#D6F951]">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0D1522" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </div>
  );
}

function Mascota({ visible }: { visible: boolean }) {
  return (
    <motion.div
      animate={{ y: visible ? 0 : 50, opacity: visible ? 1 : 0 }}
      initial={false}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="pointer-events-none absolute left-1/2 top-0 z-0 -translate-x-1/2"
      style={{ width: 120, height: 120, marginTop: -55 }}
    >
      <Image src="/mascot-360.webp" alt="" width={120} height={120} className="drop-shadow-xl" />
    </motion.div>
  );
}

function BloqueCreditos({ plan, vivo }: { plan: Plan; vivo: boolean }) {
  const t = useCopy(COPY);
  const f = useFormato();
  const m = mezclaDe(plan);
  const texto = vivo ? "text-white" : "text-[#0D1522]";
  const suave = vivo ? "text-white/75" : "text-[#0D1522]/55";
  return (
    <div
      className={`mt-6 rounded-2xl border p-[0.94rem] backdrop-blur-md ${
        vivo ? "border-white/15 bg-white/10" : "border-white/60 bg-white/40"
      }`}
    >
      <p className={`text-center text-[0.78rem] font-medium ${vivo ? "text-white/90" : "text-[#0D1522]/75"}`}>
        {t.creditosTotal(f.numero(plan.creditos))}
      </p>
      <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-x-2.5">
        <div className={`flex flex-col items-center text-center ${texto}`}>
          <VideoIcon className="size-[18px]" />
          <p className="mt-1.5 font-heading text-[0.82rem] font-semibold leading-snug">{t.videos(f.numero(m.videos))}</p>
          <p className={`mt-0.5 text-balance text-[0.68rem] leading-snug ${suave}`}>{t.videosSub}</p>
        </div>
        <span className={`font-heading text-[1.1rem] font-semibold ${vivo ? "text-white/60" : "text-[#0D1522]/45"}`}>+</span>
        <div className={`flex flex-col items-center text-center ${texto}`}>
          <ImageIcon className="size-[18px]" />
          <p className="mt-1.5 font-heading text-[0.82rem] font-semibold leading-snug">{t.imagenes(f.numero(m.imagenes))}</p>
        </div>
      </div>
      <p
        className={`mt-3 border-t pt-2.5 text-center text-[0.7rem] leading-snug ${
          vivo ? "border-white/15 text-white/80" : "border-[#0D1522]/[0.07] text-[#0D1522]/60"
        }`}
      >
        {t.mix(f.numero(m.soloVideos), f.numero(m.soloImagenes))}
        {plan.marcas > 1 && <> {t.compartidos}</>}
      </p>
    </div>
  );
}

function ListaFeatures({ items, vivo, titulo }: { items: string[]; vivo: boolean; titulo?: string }) {
  return (
    <div
      className={`mt-3 rounded-2xl border p-[0.94rem] backdrop-blur-md ${
        vivo ? "border-white/15 bg-white/10" : "border-white/60 bg-white/40"
      }`}
    >
      {titulo && <p className="pb-[0.55rem] text-[0.78rem] font-semibold text-[#0D1522]/55">{titulo}</p>}
      {items.map((feat, i) => (
        <div
          key={feat}
          className={`flex items-center justify-between gap-3 py-[0.6rem] ${
            i < items.length - 1 ? (vivo ? "border-b border-white/10" : "border-b border-[#0D1522]/[0.06]") : ""
          }`}
        >
          <span className={`text-[0.78rem] font-medium ${vivo ? "text-white/90" : "text-[#0D1522]/75"}`}>{feat}</span>
          <Tilde />
        </div>
      ))}
    </div>
  );
}

/** El evento del píxel de los botones de compra, igual que Basic y Pro. */
function medirCompra(segmento: SegmentoEquipo, nivel: "basic" | "pro" | "flex", valor: number) {
  trackEvent("Lead", {
    content_name: `pricing_${segmento}_${nivel}_checkout`,
    content_category: "checkout_intent",
    content_ids: [`plan_${segmento}_${nivel}`],
    content_type: "product",
    value: valor,
    currency: "ARS",
  });
}

/** La fecha de fin de la baja de lanzamiento mientras está vigente; si no, null. */
function fechaDeLaBaja(locale: "es" | "en"): string | null {
  const { hasta } = BAJA_DE_LANZAMIENTO;
  if (!hasta) return null;
  const fin = new Date(`${hasta}T23:59:59-03:00`);
  if (Date.now() > fin.getTime()) return null;
  return fin.toLocaleDateString(locale === "es" ? "es-AR" : "en-US", {
    day: "numeric", month: "long", timeZone: "America/Argentina/Buenos_Aires",
  });
}

const sinAvisos = () => () => {};

/** En el HTML publicado es null: es fijo y no sabe qué día es. */
function useBajaVigente(): string | null {
  const locale = useLocale();
  return useSyncExternalStore(sinAvisos, () => fechaDeLaBaja(locale), () => null);
}

/* ── Tarjeta de un plan fijo ─────────────────────────────────────────────── */

function TarjetaPlan({ segmento, plan, activa }: { segmento: SegmentoEquipo; plan: Plan; activa: boolean }) {
  const t = useCopy(COPY);
  const f = useFormato();
  const vivo = plan.id === "basic";
  const pagoUrl = useCheckoutEquipoUrl(segmento, plan.id);
  const sePaga = plan.precio <= MAXIMO_MERCADO_PAGO;
  const baja = useBajaVigente();
  const antes = plan.id === "basic" && baja ? BAJA_DE_LANZAMIENTO.antes[segmento] : null;
  const features =
    plan.id === "basic"
      ? [t.marcas(plan.marcas), t.personas(plan.personas, segmento), ...t.featuresBase[segmento]]
      : [...(segmento === "agencia" ? [t.marcas(plan.marcas)] : []), t.personas(plan.personas, segmento), ...t.featuresPro];
  return (
    <>
      <Mascota visible={activa} />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: vivo ? 0 : 0.08 }}
        className={
          vivo
            ? "relative z-10 rounded-3xl p-[1.53rem] text-white shadow-[0_12px_40px_rgba(24,129,241,0.35)]"
            : "relative z-10 rounded-3xl border border-white/70 bg-white/55 p-[1.53rem] shadow-[0_4px_32px_rgba(0,0,0,0.06)] backdrop-blur-xl"
        }
        style={vivo ? { background: "linear-gradient(160deg, #1881F1, #49D3F8)" } : undefined}
      >
        {/* Redondeado para abajo: nunca promete más de lo que baja. */}
        {antes && <BadgeDescuento texto={t.off(Math.floor((1 - plan.precio / antes) * 100))} />}
        {/* Con el badge en la esquina, «Recomendado» va pegado al nombre. */}
        <div className={`flex items-center ${antes ? "gap-3" : "justify-between gap-2"}`}>
          <h3 className={`font-heading text-[2rem] font-medium ${vivo ? "text-white" : "text-[#0D1522]"}`}>
            {t.plan[plan.id]}
          </h3>
          {segmento === "agencia" && plan.id === "basic" && (
            <span className="rounded-full bg-[#D6F951] px-3 py-1 text-[0.72rem] font-semibold text-[#0D1522]">{t.recomendado}</span>
          )}
        </div>
        {antes && baja && (
          <p className="mt-2 flex flex-wrap items-baseline gap-2">
            <s className="text-[1.12rem] font-semibold text-white/65 decoration-2">{f.precio(antes)}</s>
            <span className="text-[0.78rem] font-medium text-white/80">{t.hasta(baja)}</span>
          </p>
        )}
        <div className={`flex items-baseline gap-2 ${antes ? "" : "mt-2"}`}>
          <span
            className={`font-heading text-[2.4rem] font-semibold tracking-tight ${vivo ? "" : "text-[#0D1522]"}`}
            style={
              vivo
                ? {
                    background: "linear-gradient(135deg, #b5ff00, #eeff64)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }
                : undefined
            }
          >
            {f.precio(plan.precio)}
          </span>
          <span className={`text-[0.78rem] font-medium ${vivo ? "text-white/65" : "text-[#0D1522]/50"}`}>{t.perMonth}</span>
        </div>
        <p className={`mt-3 text-[0.78rem] leading-relaxed ${vivo ? "text-white/85" : "text-[#0D1522]/65"}`}>
          {t.blurb[segmento][plan.id]}
        </p>
        <a
          href={sePaga ? pagoUrl : "#agenda"}
          onClick={sePaga ? () => medirCompra(segmento, plan.id, plan.precio) : undefined}
          className={
            vivo
              ? "mt-6 block w-full rounded-full py-[0.66rem] text-center text-[0.78rem] font-semibold text-[#0D1522] transition hover:shadow-lg hover:brightness-105"
              : "mt-6 block w-full rounded-full bg-[#0D1522]/[0.06] py-[0.66rem] text-center text-[0.78rem] font-semibold text-[#0D1522] transition hover:bg-[#0D1522]/[0.10]"
          }
          style={vivo ? { background: "linear-gradient(135deg, #b5ff00, #eeff64)" } : undefined}
        >
          {sePaga ? t.comprar : t.demo}
        </a>
        <BloqueCreditos plan={plan} vivo={vivo} />
        <ListaFeatures
          items={features}
          vivo={vivo}
          titulo={plan.id === "pro" ? t.plus(`${t.plan.basic}`) : undefined}
        />
      </motion.div>
    </>
  );
}

/* ── Flex: la tarjeta que se vuelve calculadora ─────────────────────────── */

function Contador({
  icono: Icono,
  label,
  sub,
  valor,
  min,
  max,
  onChange,
}: {
  icono: IconType;
  label: string;
  sub?: string;
  valor: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  const boton =
    "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/70 bg-white/70 text-[#0D1522] shadow-[0_2px_8px_rgba(13,21,34,0.06)] transition hover:bg-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-35";
  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0D1522]/[0.05] text-[#0D1522]">
          <Icono className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="text-[0.82rem] font-semibold leading-tight text-[#0D1522]">{label}</p>
          {sub && <p className="text-[0.68rem] leading-tight text-[#0D1522]/50">{sub}</p>}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" aria-label={`- ${label}`} className={boton} disabled={valor <= min} onClick={() => onChange(Math.max(min, valor - 1))}>
          <Minus className="size-4" />
        </button>
        <span className="w-8 text-center font-heading text-[1rem] font-semibold tabular-nums text-[#0D1522]">{valor}</span>
        <button type="button" aria-label={`+ ${label}`} className={boton} disabled={valor >= max} onClick={() => onChange(Math.min(max, valor + 1))}>
          <Plus className="size-4" />
        </button>
      </div>
    </div>
  );
}

/** Deslizador de vidrio: carril glass y la parte recorrida en el degradé azul
 *  de la marca. El input nativo queda encima, invisible, para el mouse, el
 *  dedo y el teclado. */
function Deslizador({
  valor,
  min,
  max,
  step,
  onChange,
  label,
}: {
  valor: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  label: string;
}) {
  const pct = (valor - min) / (max - min);
  // El centro del pulgar va de 10px a (ancho - 10px), igual que el nativo.
  const posicion = `calc(10px + (100% - 20px) * ${pct})`;
  return (
    <div className="relative mt-2 h-6">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={valor}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="peer absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
      />
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#1881F1]/[0.07] to-white/70 shadow-[inset_0_1px_3px_rgba(13,21,34,0.16),0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md backdrop-saturate-150" />
      <div
        className="pointer-events-none absolute left-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full shadow-[0_2px_10px_rgba(24,129,241,0.35)]"
        style={{ width: posicion, background: "linear-gradient(90deg, #1881F1, #49D3F8)" }}
      />
      <div
        className="pointer-events-none absolute top-1/2 z-10 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/90 bg-white/75 shadow-[0_4px_14px_rgba(13,21,34,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl backdrop-saturate-150 transition-shadow peer-focus-visible:shadow-[0_0_0_3px_rgba(24,129,241,0.35),0_4px_14px_rgba(13,21,34,0.18)]"
        style={{ left: posicion }}
      />
    </div>
  );
}

const PEDIDO_INICIAL: Record<SegmentoEquipo, Pedido> = {
  empresa: { marcas: 1, posts: 15, carruseles: 4, videos: 8, duracion: 15, personas: null },
  agencia: { marcas: 3, posts: 36, carruseles: 12, videos: 24, duracion: 15, personas: null },
};

function Calculadora({ segmento, onVolver }: { segmento: SegmentoEquipo; onVolver: () => void }) {
  const t = useCopy(COPY);
  const f = useFormato();
  const [p, setP] = useState<Pedido>(PEDIDO_INICIAL[segmento]);
  const set = (k: keyof Pedido) => (v: number) => setP((prev) => ({ ...prev, [k]: v }));

  const creditos = creditosDeFlex(segmento, p);
  const libres = creditos - creditosDelPedido(p);
  const precio = precioFlex(segmento, p);
  const incluidas = personasIncluidas(segmento, p.marcas);
  const personas = personasDe(segmento, p);
  const pagoUrl = useCheckoutEquipoUrl(segmento, "flex", { marcas: p.marcas, creditos, personas });
  const sePaga = precio <= MAXIMO_MERCADO_PAGO;
  const conviene = PLANES[segmento]
    .filter(
      (plan) =>
        creditos <= plan.creditos &&
        personas <= plan.personas &&
        (segmento !== "agencia" || p.marcas <= plan.marcas) &&
        plan.precio < precio,
    )
    .sort((a, b) => a.precio - b.precio)[0];

  return (
    <div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onVolver}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0D1522]/[0.05] px-3 py-1.5 text-[0.75rem] font-semibold text-[#0D1522]/70 transition hover:bg-[#0D1522]/[0.09]"
        >
          <ArrowLeft className="size-3.5" />
          {t.flex.volver}
        </button>
        <span className="flex size-8 items-center justify-center rounded-full bg-[#D6F951] text-[#0D1522]">
          <Calculator className="size-4" />
        </span>
      </div>
      <h3 className="mt-4 font-heading text-[1.6rem] font-medium leading-tight text-[#0D1522]">{t.flex.titulo}</h3>
      <p className="mt-1 text-[0.72rem] text-[#0D1522]/55">
        {segmento === "agencia" ? t.flex.porMesAgencia : t.flex.porMes}
      </p>

      <div className="mt-3 divide-y divide-[#0D1522]/[0.06] rounded-2xl border border-white/60 bg-white/40 px-[0.94rem] backdrop-blur-md">
        {segmento === "agencia" && (
          <Contador icono={Building07} label={t.flex.marcas} valor={p.marcas} min={FLEX.agencia.marcasMin} max={50} onChange={set("marcas")} />
        )}
        <Contador
          icono={Users01}
          label={t.flex.personas}
          sub={t.flex.incluidas(incluidas, f.precio(PERSONA_EXTRA))}
          valor={personas}
          min={incluidas}
          max={100}
          onChange={set("personas")}
        />
        <Contador icono={ImageIcon} label={t.flex.posts} valor={p.posts} min={0} max={300} onChange={set("posts")} />
        <Contador
          icono={LayersThree01}
          label={t.flex.carruseles}
          sub={t.flex.carruselesSub}
          valor={p.carruseles}
          min={0}
          max={150}
          onChange={set("carruseles")}
        />
        <div className="py-1">
          <Contador icono={VideoIcon} label={t.flex.videos} valor={p.videos} min={0} max={150} onChange={set("videos")} />
          <div className="pb-2.5 pl-[2.6rem]">
            <p className="text-[0.72rem] font-medium text-[#0D1522]/65">{t.flex.duracion(p.duracion)}</p>
            <Deslizador
              valor={p.duracion}
              min={5}
              max={90}
              step={5}
              onChange={set("duracion")}
              label={t.flex.duracion(p.duracion)}
            />
          </div>
        </div>
      </div>

      <div
        className="mt-3 rounded-2xl p-[0.94rem] text-white shadow-[0_10px_30px_rgba(24,129,241,0.3)]"
        style={{ background: "linear-gradient(160deg, #1881F1, #49D3F8)" }}
      >
        <div className="flex items-baseline gap-2">
          <motion.span
            key={precio}
            initial={{ opacity: 0.4, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="font-heading text-[2.2rem] font-semibold tracking-tight"
            style={{
              background: "linear-gradient(135deg, #b5ff00, #eeff64)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {f.precio(precio)}
          </motion.span>
          <span className="text-[0.78rem] font-medium text-white/70">{t.perMonth}</span>
        </div>
        <p className="mt-1 text-[0.72rem] text-white/85">{t.flex.resumen(f.numero(creditos), personas)}</p>
        {libres > 0 && (
          <p className="mt-2 rounded-xl bg-white/15 px-3 py-2 text-[0.72rem] font-medium leading-snug text-white">
            {t.flex.minimo(f.numero(creditos), f.numero(libres))}
          </p>
        )}
        {conviene && (
          <p className="mt-2 rounded-xl bg-white/15 px-3 py-2 text-[0.72rem] font-medium leading-snug text-white">
            {t.flex.conviene(t.plan[conviene.id], f.precio(conviene.precio))}
          </p>
        )}
      </div>

      <a
        href={sePaga ? pagoUrl : "#agenda"}
        onClick={sePaga ? () => medirCompra(segmento, "flex", precio) : undefined}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#0D1522] py-[0.7rem] text-center text-[0.8rem] font-semibold text-white transition hover:bg-[#0D1522]/90"
      >
        {!sePaga && <CalendarCheck01 className="size-4" />}
        {sePaga ? t.comprar : t.demo}
        {sePaga && <ArrowRight className="size-4" />}
      </a>
    </div>
  );
}

function TarjetaFlex({ segmento, activa }: { segmento: SegmentoEquipo; activa: boolean }) {
  const t = useCopy(COPY);
  const [abierta, setAbierta] = useState(false);
  return (
    <>
      <Mascota visible={activa && !abierta} />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.16 }}
        className="relative z-10 [perspective:1400px]"
      >
        <AnimatePresence mode="wait" initial={false}>
          {!abierta ? (
            <motion.div
              key="frente"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeInOut" }}
              className="rounded-3xl border border-white/70 bg-white/55 p-[1.53rem] shadow-[0_4px_32px_rgba(0,0,0,0.06)] backdrop-blur-xl"
            >
              <h3 className="font-heading text-[2rem] font-medium text-[#0D1522]">{t.plan.flex}</h3>
              <div className="mt-2 font-heading text-[2.4rem] font-semibold tracking-tight text-[#0D1522]">
                {t.flex.precio}
              </div>
              <p className="mt-3 text-[0.78rem] leading-relaxed text-[#0D1522]/65">{t.flex.blurb}</p>
              <button
                type="button"
                onClick={() => setAbierta(true)}
                className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0D1522] py-[0.66rem] text-center text-[0.78rem] font-semibold text-white transition hover:bg-[#0D1522]/90"
              >
                <Calculator className="size-4" />
                {t.flex.abrir}
              </button>
              <ListaFeatures items={t.flex.puntos} vivo={false} />
            </motion.div>
          ) : (
            <motion.div
              key="calculadora"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeInOut" }}
              className="rounded-3xl border border-white/70 bg-white/65 p-[1.3rem] shadow-[0_8px_40px_rgba(13,21,34,0.10)] backdrop-blur-xl"
            >
              <Calculadora segmento={segmento} onVolver={() => setAbierta(false)} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

/* ── Las tres tarjetas de Empresa o Agencia ─────────────────────────────── */

export function PlanesEquipo({ segmento }: { segmento: SegmentoEquipo }) {
  const t = useCopy(COPY);
  const [hover, setHover] = useState<"basic" | "pro" | "flex" | null>(null);
  const activa = hover ?? "basic";
  const [basic, pro] = PLANES[segmento];
  return (
    <div>
      <p className="mx-auto mt-6 max-w-[60ch] text-balance text-center text-[0.95rem] text-[#0D1522]/65">
        {t.bajada[segmento]}
      </p>
      <div
        key={segmento}
        className="relative mx-auto mt-16 grid items-start gap-[1.5rem] lg:max-w-[1200px] lg:grid-cols-3"
      >
        <div className="relative self-start lg:mt-2" onMouseEnter={() => setHover("basic")} onMouseLeave={() => setHover(null)}>
          <TarjetaPlan segmento={segmento} plan={basic} activa={activa === "basic"} />
        </div>
        <div className="relative self-start lg:mt-14" onMouseEnter={() => setHover("pro")} onMouseLeave={() => setHover(null)}>
          <TarjetaPlan segmento={segmento} plan={pro} activa={activa === "pro"} />
        </div>
        <div className="relative self-start lg:mt-14" onMouseEnter={() => setHover("flex")} onMouseLeave={() => setHover(null)}>
          <TarjetaFlex segmento={segmento} activa={activa === "flex"} />
        </div>
      </div>
    </div>
  );
}
