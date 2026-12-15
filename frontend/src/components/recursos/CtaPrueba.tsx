"use client";

import { EMPEZAR_URL, trackEvent } from "@/lib/pixel";

/** «Probar gratis» de las guías: el mismo evento que los demás botones de
 *  prueba de la landing (Lead · trial_intent), con el nombre de la guía. */
export default function CtaPrueba({ origen, className = "" }: { origen: string; className?: string }) {
  return (
    <a
      href={EMPEZAR_URL}
      onClick={() => trackEvent("Lead", { content_name: `recursos_${origen}`, content_category: "trial_intent" })}
      className={`inline-flex items-center justify-center rounded-full bg-[#0D1522] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_30px_-8px_rgba(13,21,34,0.45)] transition hover:-translate-y-0.5 ${className}`}
    >
      Probar gratis con mi marca
    </a>
  );
}
