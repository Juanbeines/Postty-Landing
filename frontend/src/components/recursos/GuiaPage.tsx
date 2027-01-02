import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { GUIAS_EN, guiaEnPorSlug } from "@/recursos/en";
import { GUIAS, guiaPorSlug } from "@/recursos/guias";
import { inline, plano } from "@/recursos/texto";
import type { Bloque, Guia, Idioma } from "@/recursos/tipos";
import Abanico from "./Abanico";
import CtaPrueba from "./CtaPrueba";
import Marco, { VIDRIO } from "./Marco";

export const SITIO = "https://www.posttyai.com";
export const urlGuia = (slug: string, idioma: Idioma = "es") => `${SITIO}${idioma === "en" ? "/en" : ""}/${slug}/`;
/** Imagen que sale al compartir el link. La genera scripts/imagenes-compartir.py. */
export const imagenGuia = (slug: string, idioma: Idioma = "es") => `${SITIO}/compartir/${idioma === "en" ? "en/" : ""}${slug}.jpg`;

/** Quién firma las guías. El mismo @id en todas para que los buscadores sepan que es una sola persona. */
const AUTOR = { nombre: "Juan Beines", foto: "/team/juan.webp", linkedin: "https://www.linkedin.com/in/juanbeines/" };

const TEXTOS = {
  es: { por: "Por", cargo: "CEO de Postty", corta: "La respuesta corta", faq: "Preguntas frecuentes", seguir: "Seguí leyendo", mas: "Más guías de este tema", fuentes: "Fuentes", inicio: "Inicio" },
  en: { por: "By", cargo: "CEO of Postty", corta: "The short answer", faq: "Frequently asked questions", seguir: "Keep reading", mas: "More guides on this topic", fuentes: "Sources", inicio: "Home" },
};

const ancla = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const fechaLarga = (iso: string, idioma: Idioma) => {
  if (idioma === "en") return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
  const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const [a, m, d] = iso.split("-").map(Number);
  return `${d} de ${meses[m - 1]} de ${a}`;
};

function Tabla({ b }: { b: Extract<Bloque, { t: "tabla" }> }) {
  return (
    <figure className="my-7">
      {/* En la compu, tabla. En el celular, una ficha por fila: sin deslizar al costado. */}
      <div className="overflow-hidden rounded-2xl bg-white/75 shadow-[0_2px_18px_rgba(13,21,34,0.05)]">
        <table className="block w-full border-collapse text-left text-[15px] leading-snug md:table">
          <thead className="hidden md:table-header-group">
            <tr className="bg-[#0D1522]/[0.04]">
              {b.cabeza.map((c, i) => <th key={i} scope="col" className="px-5 py-3.5 font-semibold">{c}</th>)}
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {b.filas.map((f, i) => (
              <tr key={i} className="block border-t border-[#0D1522]/[0.07] px-5 py-4 first:border-t-0 md:table-row md:p-0">
                {f.map((c, j) => j === 0 ? (
                  <th key={j} scope="row" className="block pb-1 font-semibold md:table-cell md:px-5 md:py-3.5 md:align-top">{inline(c)}</th>
                ) : (
                  <td key={j} className="block py-1 text-[#0D1522]/75 md:table-cell md:px-5 md:py-3.5 md:align-top">
                    {b.cabeza.length > 2 && <span className="mr-1.5 font-medium text-[#0D1522]/50 md:hidden">{b.cabeza[j]}:</span>}
                    {inline(c)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {b.nota && <figcaption className="mt-3 text-[13.5px] leading-relaxed text-[#0D1522]/55">{inline(b.nota)}</figcaption>}
    </figure>
  );
}

function pintar(b: Bloque, i: number): ReactNode {
  switch (b.t) {
    case "h2":
      return <h2 key={i} id={ancla(b.texto)} className="font-heading mb-4 mt-12 scroll-mt-28 text-[24px] font-semibold leading-tight tracking-tight sm:text-[28px]">{b.texto}</h2>;
    case "h3":
      return <h3 key={i} className="font-heading mb-3 mt-8 text-xl font-semibold tracking-tight">{b.texto}</h3>;
    case "p":
      return <p key={i} className="my-4">{inline(b.texto)}</p>;
    case "ul":
      return <ul key={i} className="my-5 list-disc space-y-2.5 pl-5 marker:text-[#1881F1]">{b.items.map((x, j) => <li key={j} className="pl-1">{inline(x)}</li>)}</ul>;
    case "ol":
      return (
        <ol key={i} className="my-6 space-y-4">
          {b.items.map((x, j) => (
            <li key={j} className="flex gap-4">
              <span aria-hidden className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1881F1]/10 text-[13.5px] font-semibold text-[#0B63D6]">{j + 1}</span>
              <span className="flex-1">{inline(x)}</span>
            </li>
          ))}
        </ol>
      );
    case "nota":
      return <p key={i} className="my-7 rounded-2xl bg-[#D6F951]/40 px-5 py-4 text-[15.5px] leading-relaxed text-[#0D1522]/80">{inline(b.texto)}</p>;
    case "tabla":
      return <Tabla key={i} b={b} />;
  }
}

export default function GuiaPage({ guia, idioma = "es" }: { guia: Guia; idioma?: Idioma }) {
  const t = TEXTOS[idioma];
  const base = idioma === "en" ? "/en" : "";
  const url = urlGuia(guia.slug, idioma);
  const relacionadas = guia.relacionadas.map(idioma === "en" ? guiaEnPorSlug : guiaPorSlug).filter((g): g is Guia => !!g);
  // Todas las guías del mismo tema enlazadas entre sí: ninguna queda con un solo link que llegue.
  const delTema = (idioma === "en" ? GUIAS_EN : GUIAS).filter((g) => g.tema === guia.tema && g.slug !== guia.slug && !guia.relacionadas.includes(g.slug));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#articulo`,
        headline: guia.h1,
        description: guia.descripcion,
        inLanguage: idioma === "en" ? "en" : "es-AR",
        datePublished: "2026-12-15",
        dateModified: guia.actualizado,
        mainEntityOfPage: url,
        image: imagenGuia(guia.slug, idioma),
        author: {
          "@type": "Person",
          "@id": `${SITIO}/#juan-beines`,
          name: AUTOR.nombre,
          jobTitle: t.cargo,
          url: AUTOR.linkedin,
          sameAs: [AUTOR.linkedin],
          image: `${SITIO}${AUTOR.foto}`,
          worksFor: { "@id": `${SITIO}/#organization` },
        },
        publisher: { "@id": `${SITIO}/#organization` },
        ...(guia.fuentes ? { citation: guia.fuentes.map((f) => f.url) } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.inicio, item: `${SITIO}${base}/` },
          ...(idioma === "es" ? [{ "@type": "ListItem", position: 2, name: "Guías", item: `${SITIO}/recursos/` }] : []),
          { "@type": "ListItem", position: idioma === "es" ? 3 : 2, name: guia.corto, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: guia.preguntas.map((p) => ({
          "@type": "Question",
          name: p.q,
          acceptedAnswer: { "@type": "Answer", text: plano(p.a) },
        })),
      },
    ],
  };

  return (
    <Marco origen={guia.slug} idioma={idioma}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <section className="px-5 pt-32 text-center sm:pt-40">
          <h1 className="font-heading mx-auto max-w-[840px] text-balance text-[34px] font-semibold leading-[1.08] tracking-tight sm:text-[54px]">{guia.h1}</h1>
          <div className="mt-5 flex items-center justify-center gap-3 text-left text-sm leading-snug text-[#0D1522]/55">
            <span className="relative size-11 shrink-0 overflow-hidden rounded-full bg-white">
              <Image src={AUTOR.foto} alt={AUTOR.nombre} fill sizes="88px" className="scale-[2] translate-x-0.5 object-cover" />
            </span>
            <p>
              {t.por} <a href={AUTOR.linkedin} target="_blank" rel="author noopener" className="font-semibold text-[#0D1522]/80 underline decoration-[#0D1522]/20 underline-offset-4 hover:text-[#0D1522]">{AUTOR.nombre}</a>, {t.cargo}
              <br />
              <time dateTime={guia.actualizado}>{fechaLarga(guia.actualizado, idioma)}</time>
            </p>
          </div>
          <div className="mt-7"><CtaPrueba origen={`${guia.slug}_hero`} idioma={idioma} /></div>
          <Abanico tema={guia.tema} />
        </section>

        <div className="mx-auto w-full max-w-[820px] px-4 text-[17px] leading-[1.7] text-[#0D1522]/80 sm:px-6">
          <section aria-label={t.corta} className="relative mt-24 sm:mt-28">
            <Image src="/mascot-360.webp" alt="" width={120} height={120} className="absolute -top-[68px] left-1/2 -translate-x-1/2 drop-shadow-xl" />
            <div className={`relative p-6 sm:p-9 ${VIDRIO}`}>
              <h2 className="font-heading text-center text-xl font-semibold text-[#0D1522] sm:text-2xl">{t.corta}</h2>
              <p className="mt-3 text-[17.5px] leading-[1.65] text-[#0D1522]/85">{guia.respuesta}</p>
            </div>
          </section>

          <div className={`mt-6 px-6 pb-9 pt-1 sm:px-10 sm:pb-12 [&>h2:first-child]:mt-9 ${VIDRIO}`}>{guia.bloques.map(pintar)}</div>

          <section className="mx-auto max-w-2xl pt-20">
            <h2 className="font-heading text-center text-2xl font-semibold text-[#0D1522] sm:text-3xl">{t.faq}</h2>
            <div className="mt-8">
              {guia.preguntas.map((p) => (
                <details key={p.q} className="group border-b border-[#0D1522]/10">
                  <summary className="font-heading flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] font-semibold leading-snug text-[#0D1522] [&::-webkit-details-marker]:hidden">
                    <h3>{p.q}</h3>
                    <span aria-hidden className="shrink-0 text-xl text-[#1881F1] transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-5 text-[15.5px] leading-relaxed text-[#0D1522]/70">{inline(p.a)}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="pt-20">
            <h2 className="font-heading text-center text-2xl font-semibold text-[#0D1522]">{t.seguir}</h2>
            <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
              {relacionadas.map((g) => (
                <li key={g.slug}>
                  <Link href={`${base}/${g.slug}/`} className="inline-flex rounded-full border border-white/70 bg-white/55 px-5 py-3 text-[15px] font-medium leading-snug text-[#0D1522]/80 shadow-[0_6px_24px_rgba(13,21,34,0.07),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition hover:bg-white/80 hover:text-[#0D1522]">{g.corto}</Link>
                </li>
              ))}
            </ul>
          </section>

          {delTema.length > 0 && (
            <nav aria-label={t.mas} className="pt-10 text-center">
              <h2 className="text-[14px] font-semibold text-[#0D1522]/70">{t.mas}</h2>
              <ul className="mx-auto mt-3 flex max-w-3xl flex-wrap justify-center gap-x-5 gap-y-2 text-[14px]">
                {delTema.map((g) => (
                  <li key={g.slug}><Link href={`${base}/${g.slug}/`} className="text-[#0D1522]/60 underline decoration-[#0D1522]/15 underline-offset-4 hover:text-[#0D1522]">{g.corto}</Link></li>
                ))}
              </ul>
            </nav>
          )}

          {guia.fuentes && (
            <section className="pt-12 text-center text-[14px] text-[#0D1522]/60">
              <h2 className="font-semibold text-[#0D1522]/80">{t.fuentes}</h2>
              <ul className="mt-2 space-y-1">
                {guia.fuentes.map((f) => <li key={f.url}><a href={f.url} target="_blank" rel="noopener" className="underline decoration-[#0D1522]/20 underline-offset-4 hover:text-[#0D1522]">{f.texto}</a></li>)}
              </ul>
            </section>
          )}
        </div>
      </article>
    </Marco>
  );
}
