import Link from "next/link";
import type { Metadata } from "next";
import { SITIO, urlGuia } from "@/components/recursos/GuiaPage";
import Marco from "@/components/recursos/Marco";
import { GUIAS } from "@/recursos/guias";

const TITULO = "Guías de marketing con IA para tu negocio | Postty";
const DESCRIPCION = "Guías cortas para hacer el contenido de tus redes y tus campañas de Meta con inteligencia artificial, con comparaciones, precios y pasos concretos.";
const URL = `${SITIO}/recursos/`;

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: URL, languages: { "es-AR": URL, "x-default": URL } },
  openGraph: { title: TITULO, description: DESCRIPCION, url: URL, siteName: "Postty", locale: "es_AR", type: "website", images: ["https://www.posttyai.com/og-image.png"] },
};

const TEMAS = ["Redes", "Publicidad", "Comparativas"] as const;
const NOMBRE = { Redes: "Contenido para redes", Publicidad: "Campañas de Meta", Comparativas: "Comparaciones" };

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Guías de marketing con IA",
    url: URL,
    inLanguage: "es-AR",
    hasPart: GUIAS.map((g) => ({ "@type": "Article", headline: g.h1, url: urlGuia(g.slug) })),
  };
  return (
    <Marco origen="indice">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto w-full max-w-5xl px-5 pt-14 sm:pt-20">
        <h1 className="font-heading text-balance text-[36px] font-semibold leading-[1.08] tracking-tight sm:text-[52px]">Guías de marketing con IA</h1>
        <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-[#0D1522]/70">Cómo hacer el contenido de tus redes y tus campañas de Meta con inteligencia artificial, sin vueltas.</p>
        {TEMAS.map((t) => (
          <section key={t} className="mt-12">
            <h2 className="font-heading text-[22px] font-semibold tracking-tight">{NOMBRE[t]}</h2>
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {GUIAS.filter((g) => g.tema === t).map((g) => (
                <li key={g.slug}>
                  <Link href={`/${g.slug}/`} className="block h-full rounded-3xl bg-white p-6 shadow-[0_2px_18px_rgba(13,21,34,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(13,21,34,0.1)]">
                    <span className="font-heading block text-balance text-lg font-semibold leading-snug">{g.h1}</span>
                    <span className="mt-2 block text-[15px] leading-relaxed text-[#0D1522]/65">{g.descripcion}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Marco>
  );
}
