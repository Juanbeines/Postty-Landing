import Link from "next/link";
import type { Metadata } from "next";
import { SITIO, urlGuia } from "@/components/recursos/GuiaPage";
import Abanico from "@/components/recursos/Abanico";
import Marco, { VIDRIO } from "@/components/recursos/Marco";
import { GUIAS } from "@/recursos/guias";

const TITULO = "Guías de marketing con IA para tu negocio | Postty";
const DESCRIPCION = "Guías cortas para hacer el contenido de tus redes y tus campañas de Meta con inteligencia artificial, con comparaciones, precios y pasos concretos.";
const URL = `${SITIO}/recursos/`;

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: URL, languages: { "es-AR": URL, "x-default": URL } },
  openGraph: { title: TITULO, description: DESCRIPCION, url: URL, siteName: "Postty", locale: "es_AR", type: "website", images: [{ url: `${SITIO}/compartir/recursos.jpg`, width: 1200, height: 630, alt: "Guías de marketing con IA para tu negocio" }] },
  twitter: { card: "summary_large_image", title: TITULO, description: DESCRIPCION, images: [`${SITIO}/compartir/recursos.jpg`] },
};

const TEMAS = ["Redes", "Videos", "Publicidad", "Rubros", "Comparativas"] as const;
const NOMBRE = { Redes: "Contenido para redes", Videos: "Videos y UGC", Publicidad: "Campañas y publicidad", Rubros: "Según tu negocio", Comparativas: "Para elegir bien" };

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
      <section className="px-5 pt-32 text-center sm:pt-40">
        <h1 className="font-heading text-balance text-[38px] font-semibold leading-[1.06] tracking-tight sm:text-[60px]">Guías de marketing con IA</h1>
        <p className="mx-auto mt-4 max-w-xl text-balance text-[17px] leading-relaxed text-[#0D1522]/65 sm:text-lg">Cómo hacer el contenido de tus redes y tus campañas de Meta con inteligencia artificial.</p>
        <Abanico tema="Redes" />
      </section>
      <div className="mx-auto w-full max-w-5xl px-4 pt-14 sm:px-6">
        {TEMAS.map((t) => (
          <section key={t} className="pt-12">
            <h2 className="font-heading text-center text-2xl font-semibold tracking-tight sm:text-3xl">{NOMBRE[t]}</h2>
            <ul className="mt-6 flex flex-wrap justify-center gap-4">
              {GUIAS.filter((g) => g.tema === t).map((g) => (
                <li key={g.slug} className="w-full md:w-[calc(50%-0.5rem)]">
                  <Link href={`/${g.slug}/`} className={`block h-full p-6 transition hover:-translate-y-0.5 hover:bg-white/80 ${VIDRIO}`}>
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
