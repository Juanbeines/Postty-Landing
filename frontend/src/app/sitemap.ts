import type { MetadataRoute } from "next";
import { GUIAS_EN } from "@/recursos/en";
import { GUIAS } from "@/recursos/guias";

export const dynamic = "force-static";

const S = "https://www.posttyai.com";
const par = (es: string, en: string) => ({ languages: { "es-AR": S + es, "en-US": S + en, "x-default": S + es } });

export default function sitemap(): MetadataRoute.Sitemap {
  const ultima = GUIAS.map((g) => g.actualizado).sort().at(-1);
  return [
    { url: `${S}/`, lastModified: ultima, changeFrequency: "weekly", priority: 1, alternates: par("/", "/en/") },
    { url: `${S}/en/`, lastModified: "2026-10-06", changeFrequency: "weekly", priority: 0.9, alternates: par("/", "/en/") },
    { url: `${S}/recursos/`, lastModified: ultima, changeFrequency: "weekly", priority: 0.8 },
    ...GUIAS.map((g) => ({ url: `${S}/${g.slug}/`, lastModified: g.actualizado, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...GUIAS_EN.map((g) => ({ url: `${S}/en/${g.slug}/`, lastModified: g.actualizado, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...(["privacy", "terms"] as const).flatMap((k) => [
      { url: `${S}/${k}/`, lastModified: "2026-04-14", changeFrequency: "yearly" as const, priority: 0.2, alternates: par(`/${k}/`, `/en/${k}/`) },
      { url: `${S}/en/${k}/`, lastModified: "2026-10-06", changeFrequency: "yearly" as const, priority: 0.2, alternates: par(`/${k}/`, `/en/${k}/`) },
    ]),
  ];
}
