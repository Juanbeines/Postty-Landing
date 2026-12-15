import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { guiaPorSlug } from "@/recursos/guias";
import { inline, plano } from "@/recursos/texto";
import type { Bloque, Guia } from "@/recursos/tipos";
import CtaPrueba from "./CtaPrueba";
import Marco from "./Marco";

export const SITIO = "https://www.posttyai.com";
export const urlGuia = (slug: string) => `${SITIO}/${slug}/`;

const ancla = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const fechaLarga = (iso: string) => {
  const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const [a, m, d] = iso.split("-").map(Number);
  return `${d} de ${meses[m - 1]} de ${a}`;
};

function Tabla({ b }: { b: Extract<Bloque, { t: "tabla" }> }) {
  return (
    <figure className="my-7">
      {/* En la compu, tabla. En el celular, una ficha por fila: sin deslizar al costado. */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_2px_18px_rgba(13,21,34,0.06)]">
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
      return <p key={i} className="my-7 rounded-2xl bg-[#D6F951]/30 px-5 py-4 text-[15.5px] leading-relaxed text-[#0D1522]/80">{inline(b.texto)}</p>;
    case "imagenes":
      return (
        <figure key={i} className="my-8">
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {b.items.map((im, j) => (
              <Image key={j} src={im.src} alt={im.alt} width={400} height={711} className="aspect-[9/16] w-full rounded-2xl object-cover shadow-[0_10px_30px_-12px_rgba(13,21,34,0.3)]" />
            ))}
          </div>
          <figcaption className="mt-3 text-[13.5px] text-[#0D1522]/55">{b.pie}</figcaption>
        </figure>
      );
    case "tabla":
      return <Tabla key={i} b={b} />;
  }
}

export default function GuiaPage({ guia }: { guia: Guia }) {
  const url = urlGuia(guia.slug);
  const relacionadas = guia.relacionadas.map(guiaPorSlug).filter((g): g is Guia => !!g);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#articulo`,
        headline: guia.h1,
        description: guia.descripcion,
        inLanguage: "es-AR",
        datePublished: "2026-12-15",
        dateModified: guia.actualizado,
        mainEntityOfPage: url,
        image: `${SITIO}/og-image.png`,
        author: { "@id": `${SITIO}/#organization` },
        publisher: { "@id": `${SITIO}/#organization` },
        ...(guia.fuentes ? { citation: guia.fuentes.map((f) => f.url) } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITIO}/` },
          { "@type": "ListItem", position: 2, name: "Guías", item: `${SITIO}/recursos/` },
          { "@type": "ListItem", position: 3, name: guia.corto, item: url },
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
    <Marco origen={guia.slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="mx-auto w-full max-w-[760px] px-5 pt-12 text-[17px] leading-[1.7] text-[#0D1522]/80 sm:pt-16">
        <nav aria-label="Ruta" className="text-sm text-[#0D1522]/50">
          <Link href="/" className="hover:text-[#0D1522]">Inicio</Link> / <Link href="/recursos/" className="hover:text-[#0D1522]">Guías</Link>
        </nav>
        <h1 className="font-heading mt-4 text-balance text-[34px] font-semibold leading-[1.1] tracking-tight text-[#0D1522] sm:text-[46px]">{guia.h1}</h1>
        <p className="mt-4 text-sm text-[#0D1522]/50">Por el equipo de Postty · Actualizado el <time dateTime={guia.actualizado}>{fechaLarga(guia.actualizado)}</time></p>

        <section aria-label="Respuesta corta" className="mt-8 rounded-3xl bg-white p-6 shadow-[0_4px_30px_rgba(13,21,34,0.07)] sm:p-8">
          <p className="text-[13.5px] font-semibold text-[#0B63D6]">La respuesta corta</p>
          <p className="mt-2 text-[17.5px] leading-[1.65] text-[#0D1522]/90">{guia.respuesta}</p>
        </section>

        {guia.bloques.map(pintar)}

        <h2 className="font-heading mb-5 mt-14 text-[24px] font-semibold tracking-tight text-[#0D1522] sm:text-[28px]">Preguntas frecuentes</h2>
        <div className="space-y-7">
          {guia.preguntas.map((p) => (
            <div key={p.q}>
              <h3 className="font-heading text-lg font-semibold text-[#0D1522]">{p.q}</h3>
              <p className="mt-1.5">{inline(p.a)}</p>
            </div>
          ))}
        </div>

        <aside className="mt-14 rounded-3xl p-7 text-center sm:p-10" style={{ background: "linear-gradient(135deg, #E3F1FF 0%, #E9FBFF 55%, #F3FDCB 100%)" }}>
          <p className="font-heading text-balance text-[25px] font-semibold leading-tight tracking-tight text-[#0D1522] sm:text-[30px]">Mirá qué hace Postty con tu marca</p>
          <p className="mx-auto mt-2 max-w-md text-balance text-base text-[#0D1522]/70">Un post, un carrusel y un video gratis. Sin tarjeta y sin conectar ninguna cuenta.</p>
          <CtaPrueba origen={guia.slug} className="mt-6" />
        </aside>

        {guia.fuentes && (
          <section className="mt-12 text-[14.5px] text-[#0D1522]/60">
            <h2 className="font-semibold text-[#0D1522]">Fuentes</h2>
            <ul className="mt-2 space-y-1">
              {guia.fuentes.map((f) => <li key={f.url}><a href={f.url} target="_blank" rel="noopener" className="underline decoration-[#0D1522]/20 underline-offset-4 hover:text-[#0D1522]">{f.texto}</a></li>)}
            </ul>
          </section>
        )}

        <section className="mt-12">
          <h2 className="font-heading text-lg font-semibold text-[#0D1522]">Seguí leyendo</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {relacionadas.map((g) => (
              <li key={g.slug}>
                <Link href={`/${g.slug}/`} className="flex h-full items-center rounded-2xl bg-white px-5 py-4 text-[15px] font-medium leading-snug text-[#0D1522] shadow-[0_2px_14px_rgba(13,21,34,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(13,21,34,0.1)]">{g.corto}</Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </Marco>
  );
}
