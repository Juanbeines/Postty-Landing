import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuiaPage, { urlGuia } from "@/components/recursos/GuiaPage";
import { GUIAS, guiaPorSlug } from "@/recursos/guias";

export const dynamicParams = false;
export const generateStaticParams = () => GUIAS.map((g) => ({ guia: g.slug }));

type Props = { params: Promise<{ guia: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = guiaPorSlug((await params).guia);
  if (!g) return {};
  const url = urlGuia(g.slug);
  return {
    title: g.titulo,
    description: g.descripcion,
    // Sólo en español: sin esto hereda los idiomas de la home.
    alternates: { canonical: url, languages: { "es-AR": url, "x-default": url } },
    openGraph: {
      title: g.h1,
      description: g.descripcion,
      url,
      siteName: "Postty",
      locale: "es_AR",
      type: "article",
      modifiedTime: g.actualizado,
      images: [{ url: "https://www.posttyai.com/og-image.png", width: 1200, height: 630, alt: "Postty — Agente de Marketing con IA" }],
    },
    twitter: { card: "summary_large_image", title: g.h1, description: g.descripcion, images: ["https://www.posttyai.com/og-image.png"] },
  };
}

export default async function Page({ params }: Props) {
  const g = guiaPorSlug((await params).guia);
  if (!g) notFound();
  return <GuiaPage guia={g} />;
}
