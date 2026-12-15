"use client";

import { EMPEZAR_URL, trackEvent } from "@/lib/pixel";
import type { Idioma } from "@/recursos/tipos";

/** «Probar gratis» de las guías: el botón de la landing y el mismo evento que
 *  los demás botones de prueba (Lead · trial_intent), con el nombre de la guía. */
export default function CtaPrueba({ origen, estilo = "oscuro", idioma = "es" }: { origen: string; idioma?: Idioma; estilo?: "oscuro" | "vidrio" | "cabecera" }) {
  const clases = {
    oscuro: "gap-2.5 bg-[#0D1522] px-9 py-4 text-base font-semibold text-white shadow-[0_10px_30px_-8px_rgba(13,21,34,0.45)] hover:-translate-y-0.5",
    vidrio: "gap-2 bg-white/15 px-8 py-3.5 text-base font-semibold text-white shadow-[0_6px_20px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.4)] backdrop-blur-[6px] hover:-translate-y-0.5",
    cabecera: "h-9 bg-[#0D1522] px-5 text-sm font-medium leading-none text-white",
  }[estilo];
  return (
    <a
      href={EMPEZAR_URL}
      onClick={() => trackEvent("Lead", { content_name: `recursos_${origen}`, content_category: "trial_intent" })}
      className={`group inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full transition duration-300 ${clases}`}
    >
      {idioma === "en" ? "Try it free" : "Probar gratis"}
      {estilo !== "cabecera" && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-[2px]"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
      )}
    </a>
  );
}
