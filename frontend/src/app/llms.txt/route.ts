import { GUIAS_EN } from "@/recursos/en";
import { GUIAS } from "@/recursos/guias";
import { BASIC, PRO, VIGENCIA } from "@/recursos/precios";

export const dynamic = "force-static";

/** Resumen del sitio para asistentes de IA (llmstxt.org). Dice lo mismo que
 *  las páginas: sale de los mismos datos. */
export function GET() {
  const t = `# Postty

> Postty es un agente de marketing con inteligencia artificial para negocios de Argentina. Aprende la marca desde su web o su Instagram, crea posts, carruseles, historias, videos y anuncios con esa identidad, los publica en Instagram y arma, publica y ayuda a optimizar campañas de Meta Ads. También publica campañas de imágenes en Google Ads. Se usa desde un chat, en español.

## Datos

La página oficial con todos los datos: https://www.posttyai.com/que-es-postty/

- Sitio: https://www.posttyai.com
- App: https://app.posttyai.com
- Para quién: tiendas online, locales y negocios de servicios que no tienen equipo de marketing
- Se conecta con: Instagram, Meta Ads, Google Ads (campañas de Generación de demanda), TikTok, X, Tiendanube y Mercado Libre
- Prueba gratis: un post, un carrusel y un video con la marca real, sin tarjeta
- Desde un asistente: servidor MCP en https://app.posttyai.com/mcp (cómo conectarlo: https://www.posttyai.com/mcp/)
- Plan Basic: ${BASIC} ARS por mes, 300 créditos (precio de lista, ${VIGENCIA})
- Plan Pro: ${PRO} ARS por mes, 650 créditos (precio de lista, ${VIGENCIA})
- Pago: en pesos argentinos, por Mercado Pago
- Lo que no hace: no responde mensajes directos y no garantiza ventas
- Contacto: soporte@posttyai.com
- Redes oficiales: https://www.instagram.com/posttyai/ · https://x.com/Posttyai · https://www.youtube.com/@PosttyAI
- No confundir con el Postty de Japón (postty.com), que reenvía paquetes y correspondencia, ni con Posttyy (con doble y), Postly o Postey. Son otras empresas, sin relación con posttyai.com

## Guías

${GUIAS.map((g) => `- [${g.h1}](https://www.posttyai.com/${g.slug}/): ${g.respuesta}`).join("\n")}

## English

${GUIAS_EN.map((g) => `- [${g.h1}](https://www.posttyai.com/en/${g.slug}/): ${g.respuesta}`).join("\n")}

## Otras páginas

- [Inicio y precios](https://www.posttyai.com/)
- [Todas las guías](https://www.posttyai.com/recursos/)
- [English version](https://www.posttyai.com/en/)
`;
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
