"use client";

/**
 * Pie — el final de la página, en bloques oscuros pegados al cierre: cómo
 * hablarnos (mail, WhatsApp, Instagram), el menú y las guías.
 *
 * Tiene que conservar: el evento `footer_whatsapp` (no tocar el payload), los
 * links de las guías (los leen los buscadores), privacidad y términos, y la
 * nota de YouTube y de IA (AboutPostty), que Google pide a la vista.
 */

import { useEffect, useRef } from "react";
import AboutPostty from "@/components/AboutPostty";
import { localePath } from "@/i18n/config";
import { useCopy, useLocale } from "@/i18n/locale";
import { trackEvent } from "@/lib/pixel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const COPY = {
  es: {
    hablar: "Hablá con nosotros", escribinos: "Escribinos", lema: "Contenido y Ads para tu marca.",
    menu: "Menú", links: [["#como-funciona", "Cómo funciona"], ["#pricing", "Precios"], ["#comparacion", "Compará"], ["#equipo", "El equipo"], ["#faq", "Preguntas"], ["/recursos/", "Guías"]] as [string, string][],
    aprende: "Aprendé", privacidad: "Política de privacidad", terminos: "Términos de servicio", derechos: "Todos los derechos reservados.", hecha: "Página web desarrollada por",
  },
  en: {
    hablar: "Talk to us", escribinos: "Say hello", lema: "Content and Ads for your brand.",
    menu: "Menu", links: [["#como-funciona", "How it works"], ["#pricing", "Pricing"], ["#comparacion", "Compare"], ["#equipo", "The team"], ["#faq", "FAQ"]] as [string, string][],
    aprende: "Learn", privacidad: "Privacy policy", terminos: "Terms of service", derechos: "All rights reserved.", hecha: "Website developed by",
  },
};

const BLOQUE = "rounded-[30px] bg-[#0E1420] p-6 text-white md:rounded-[36px] md:p-9";
const PILL = "group inline-flex h-14 flex-1 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-white/[0.08] px-5 text-[16px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition duration-300 hover:bg-white hover:text-[#0D1522] sm:flex-none sm:px-6";
const FINO = "text-white/60 transition hover:text-white";

export default function Pie({ aprende, abrirLegal }: { aprende: [string, string][]; abrirLegal: (cual: "privacy" | "tyc") => void }) {
  const c = useCopy(COPY), locale = useLocale();
  const pie = useRef<HTMLElement>(null);
  /* Con el pie detrás, la cabecera pasa a letra blanca. */
  useEffect(() => {
    const el = pie.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => document.documentElement.toggleAttribute("data-oscuro", e.isIntersecting), { rootMargin: "-44px 0px -90% 0px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <footer ref={pie} id="pie" className="px-2.5 pb-2.5 md:px-3.5 md:pb-3.5">
      <div className="grid gap-2.5 lg:grid-cols-2">
        <div className={`${BLOQUE} flex flex-col`}>
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/[0.08] px-3.5 py-1.5 text-[13px] font-medium text-white/80">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#D6F951] shadow-[0_0_10px_rgba(214,249,81,0.8)]" />{c.hablar}
          </p>
          <p className="mt-10 text-sm text-white/60 md:mt-14">{c.escribinos}</p>
          <a href="mailto:soporte@posttyai.com" className="mt-1.5 w-fit font-heading text-[clamp(1.65rem,7.4vw,2.2rem)] font-medium leading-tight tracking-[-0.03em] transition hover:text-[#D6F951] md:text-[clamp(2.1rem,3.4vw,3.1rem)]">soporte@posttyai.com</a>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a href={buildWhatsAppUrl(locale)} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("Lead", { content_name: "footer_whatsapp", content_category: "contacto_whatsapp" })} className={PILL}>
              <span aria-hidden="true" className="h-6 w-6 bg-[#25D366] [mask:url(/logos/whatsapp.svg)_center/contain_no-repeat]" />WhatsApp
            </a>
            <a href="https://www.instagram.com/posttyai/" target="_blank" rel="noopener noreferrer" className={PILL}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/instagram.svg" alt="" width={24} height={24} className="h-6 w-6" />@posttyai
            </a>
          </div>
          <div className="mt-12 flex items-baseline gap-3 lg:mt-auto lg:pt-14">
            <span className="font-heading text-2xl font-extrabold tracking-[-0.08em]">Postty</span>
            <span className="text-sm text-white/60">{c.lema}</span>
          </div>
        </div>

        <div className={`${BLOQUE} flex flex-col`}>
          <p className="text-sm text-white/60">{c.menu}</p>
          <nav className="mb-9 mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 md:mt-5 md:gap-y-3">
            {c.links.map(([href, texto]) => (
              <a key={href} href={href} className="w-fit font-heading text-[clamp(1.25rem,5.6vw,1.6rem)] font-medium tracking-[-0.025em] transition hover:text-[#D6F951] md:text-[28px]">{texto}</a>
            ))}
          </nav>
          <div className="mt-auto border-t border-white/10 pt-6">
            <p className="text-sm text-white/60">{c.aprende}</p>
            <ul className="mt-3 grid gap-x-6 gap-y-2 text-[15px] sm:grid-cols-2">
              {aprende.map(([href, texto]) => <li key={href}><a href={href} className="text-white/80 transition hover:text-[#D6F951]">{texto}</a></li>)}
            </ul>
          </div>
        </div>

        <div className={`${BLOQUE} lg:col-span-2`}>
          {/* YouTube y uso responsable de la IA: Google lo pide a la vista en la home */}
          <AboutPostty />
          <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 text-[13px] text-white/60 lg:flex-row lg:items-center lg:justify-between">
            <p>© {new Date().getFullYear()} Postty. {c.derechos}</p>
            <p className="flex flex-wrap gap-x-5 gap-y-1">
              <a href={localePath(locale, "/privacy/")} onClick={(e) => { e.preventDefault(); abrirLegal("privacy"); }} className={FINO}>{c.privacidad}</a>
              <a href={localePath(locale, "/terms/")} onClick={(e) => { e.preventDefault(); abrirLegal("tyc"); }} className={FINO}>{c.terminos}</a>
            </p>
            <p>{c.hecha} <a href="mailto:dario@ellosduermen.com.ar" className={FINO}>dario@ellosduermen.com.ar</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
