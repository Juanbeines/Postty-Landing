import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { GUIAS_EN } from "@/recursos/en";
import type { Idioma } from "@/recursos/tipos";
import StudioBackdrop from "@/components/StudioBackdrop";
import CtaPrueba from "./CtaPrueba";
import LinkWhatsApp from "./LinkWhatsApp";

/** Tarjeta de vidrio de la landing (la de los planes). */
export const VIDRIO = "rounded-3xl border border-white/70 bg-white/60 shadow-[0_4px_32px_rgba(13,21,34,0.07),inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-xl backdrop-saturate-150";

const TEXTOS = {
  es: { como: "Cómo funciona", precios: "Precios", cierre: "Mirá qué hace Postty con tu marca", gratis: "Un post, un carrusel y un video gratis. Sin tarjeta.", recursos: "Recursos", faq: "Preguntas frecuentes", privacidad: "Política de privacidad", terminos: "Términos de servicio", derechos: "Todos los derechos reservados." },
  en: { como: "How it works", precios: "Pricing", cierre: "See what Postty does with your brand", gratis: "One post, one carousel and one video, free. No card.", recursos: "Resources", faq: "FAQ", privacidad: "Privacy policy", terminos: "Terms of service", derechos: "All rights reserved." },
};

/** Lo que comparten las guías con la landing: el fondo de estudio, la pastilla
 *  de arriba, el cierre con la foto y el pie. */
export default function Marco({ origen, idioma = "es", children }: { origen: string; idioma?: Idioma; children: ReactNode }) {
  const t = TEXTOS[idioma];
  const base = idioma === "en" ? "/en" : "";
  const enlace = "block text-[#0D1522]/60 transition hover:text-[#0D1522]";
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip text-[#0D1522]">
      <StudioBackdrop />
      <div className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <header className="mx-auto flex w-fit items-center gap-3 rounded-full bg-white/25 px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-2xl backdrop-saturate-150">
          <Link href={`${base}/`} className="font-heading text-lg font-extrabold tracking-[-0.08em]">Postty</Link>
          <nav className="hidden items-center gap-5 pl-2 text-sm font-medium text-[#0D1522]/80 md:flex">
            <Link href={`${base}/#como-funciona`} className="transition hover:text-[#0D1522]">{t.como}</Link>
            <Link href={`${base}/#pricing`} className="transition hover:text-[#0D1522]">{t.precios}</Link>
          </nav>
          <LinkWhatsApp lugar="cabecera" idioma={idioma} />
          <CtaPrueba origen={`${origen}_header`} estilo="cabecera" idioma={idioma} />
        </header>
      </div>
      <main className="flex-1">
        {children}
        <section className="px-5 pb-8 pt-20 sm:px-10">
          <div className="relative mx-auto aspect-[9/13] max-w-5xl overflow-hidden rounded-3xl sm:aspect-video">
            <Image src="/end-mobile.webp" alt="" fill sizes="(max-width: 639px) 100vw, 0px" className="object-cover object-center sm:hidden" />
            <Image src="/end.png" alt="" fill sizes="(min-width: 640px) 1024px, 0px" className="hidden object-cover object-center sm:block sm:[transform:scale(2)_translate(57.5px,-15px)]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(closest-side,rgba(13,21,34,0.5),rgba(13,21,34,0.12))] px-8 text-center">
              <p className="font-heading text-balance text-[26px] font-semibold leading-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] md:text-4xl">{t.cierre}</p>
              <p className="mt-3 max-w-sm text-balance text-[15px] text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.55)]">{t.gratis}</p>
              <div className="mt-5"><CtaPrueba origen={origen} estilo="vidrio" idioma={idioma} /></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="px-5 py-12">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 sm:flex-row sm:justify-between">
          <div>
            <p className="font-heading text-xl font-extrabold tracking-[-0.08em]">Postty</p>
            <p className="mt-2 text-sm text-[#0D1522]/55">soporte@posttyai.com</p>
            <div className="mt-3"><LinkWhatsApp lugar="pie" idioma={idioma} /></div>
          </div>
          <div className="flex flex-wrap gap-10 text-sm">
            <div className="space-y-1">
              <p className="mb-2 font-medium text-[#0D1522]/45">{t.recursos}</p>
              {idioma === "en"
                ? GUIAS_EN.map((g) => <Link key={g.slug} href={`/en/${g.slug}/`} className={enlace}>{g.corto}</Link>)
                : <Link href="/recursos/" className={enlace}>Guías</Link>}
              <Link href={`${base}/#faq`} className={enlace}>{t.faq}</Link>
            </div>
            <div className="space-y-1">
              <p className="mb-2 font-medium text-[#0D1522]/45">Legal</p>
              <Link href={`${base}/privacy/`} className={enlace}>{t.privacidad}</Link>
              <Link href={`${base}/terms/`} className={enlace}>{t.terminos}</Link>
            </div>
          </div>
        </div>
        <p className="mt-10 text-center text-xs text-[#0D1522]/45">© {new Date().getFullYear()} Postty. {t.derechos}</p>
      </footer>
    </div>
  );
}
