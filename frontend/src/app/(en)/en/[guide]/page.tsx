import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuiaPage, { urlGuia } from "@/components/recursos/GuiaPage";
import { GUIAS_EN, guiaEnPorSlug } from "@/recursos/en";

export const dynamicParams = false;
export const generateStaticParams = () => GUIAS_EN.map((g) => ({ guide: g.slug }));

type Props = { params: Promise<{ guide: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = guiaEnPorSlug((await params).guide);
  if (!g) return {};
  const url = urlGuia(g.slug, "en");
  const images = [{ url: "https://www.posttyai.com/og-image.png", width: 1200, height: 630, alt: "Postty — AI Marketing Agent" }];
  return {
    title: g.titulo,
    description: g.descripcion,
    alternates: { canonical: url, languages: { en: url, "x-default": url } },
    openGraph: { title: g.h1, description: g.descripcion, url, siteName: "Postty", locale: "en_US", type: "article", modifiedTime: g.actualizado, images },
    twitter: { card: "summary_large_image", title: g.h1, description: g.descripcion, images },
  };
}

export default async function Page({ params }: Props) {
  const g = guiaEnPorSlug((await params).guide);
  if (!g) notFound();
  return <GuiaPage guia={g} idioma="en" />;
}
