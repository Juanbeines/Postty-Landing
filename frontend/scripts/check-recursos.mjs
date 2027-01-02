/* Control de las guías, sobre el HTML publicado (`npm run build` primero):
   precios iguales a los de la landing, títulos y descripciones del largo que
   se muestra, links internos que existen, y todo en el sitemap y llms.txt. */
import { readFileSync, existsSync } from "node:fs";

const fallas = [];
const ok = (c, m) => c || fallas.push(m);
const leer = (p) => readFileSync(p, "utf8");
const deArchivo = (f) => [...leer(`src/recursos/${f}.ts`).matchAll(/^ {4}slug: "([^"]+)"/gm)].map((m) => m[1]);
const slugs = [...["guias", "videos", "huecos", "mas", "rubros"].flatMap(deArchivo), ...deArchivo("en").map((s) => `en/${s}`)];

// La fecha de cada guía es el día en que cambió su contenido: una fecha que sube sola sin cambiar el texto
// es una "fecha falsa" para Google (guías de calidad del 10/12/2026). Nada de constantes compartidas.
for (const f of ["guias", "videos", "huecos", "mas", "rubros", "en"]) {
  const t = leer(`src/recursos/${f}.ts`);
  ok(!/actualizado: (?!"\d{4}-\d{2}-\d{2}")/.test(t), `${f}.ts: actualizado tiene que ser una fecha escrita, la del día en que cambió el contenido`);
}
ok(slugs.length >= 10 && new Set(slugs).size === slugs.length, "slugs repetidos o faltantes");
// Los precios viven en src/lib/precios.ts: la página publicada los muestra y no quedó ninguno viejo.
const numeros = [...leer("src/lib/precios.ts").match(/PRECIO = \{[\s\S]*?\} as const/)[0].matchAll(/\b\d{3}_\d{3}\b|\b\d_\d{3}_\d{3}\b/g)].map((m) => m[0]);
ok(numeros.length === 6, "precios.ts: se esperaban seis planes");
for (const [pagina, separador] of [["out/index.html", "."], ["out/en/index.html", ","]]) {
  const h = leer(pagina);
  for (const n of numeros) ok(h.includes(`$${n.replaceAll("_", separador)}`), `${pagina}: falta el precio ${n}`);
  for (const viejo of ["79_999", "169_999", "242_899", "2_499_999"]) ok(!h.includes(`$${viejo.replaceAll("_", separador)}`), `${pagina}: quedó el precio viejo ${viejo}`);
  ok(!/\d+ ?% OFF/.test(h), `${pagina}: quedó un descuento`);
}
const sitemap = leer("out/sitemap.xml");
const llms = leer("out/llms.txt");
const desc = (h) => h.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
for (const s of ["recursos", ...slugs]) {
  const archivo = `out/${s}/index.html`;
  if (!existsSync(archivo)) { fallas.push(`falta ${archivo}`); continue; }
  const h = leer(archivo);
  const titulo = h.match(/<title>([^<]*)/)?.[1] ?? "";
  ok(titulo.length > 25 && titulo.length <= 65, `${s}: título de ${titulo.length}`);
  ok(desc(h).length > 70 && desc(h).length <= 185, `${s}: descripción de ${desc(h).length}`);
  ok((h.match(/<h1[ >]/g) || []).length === 1, `${s}: tiene que haber un h1`);
  ok(h.includes(`rel="canonical" href="https://www.posttyai.com/${s}/"`), `${s}: canonical`);
  ok(sitemap.includes(`https://www.posttyai.com/${s}/`) && (s === "recursos" || llms.includes(`/${s}/`)), `${s}: falta en sitemap o llms`);
  ok(!/\*\*|[«»]/.test(h.replace(/<script.*?<\/script>/gs, "")), `${s}: quedaron marcas o comillas angulares a la vista`);
  const compartir = `/compartir/${s}.jpg`;
  ok(h.includes(`property="og:image" content="https://www.posttyai.com${compartir}"`) && existsSync(`out${compartir}`), `${s}: falta la imagen para compartir (python3 scripts/imagenes-compartir.py)`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(m[1]);
  for (const [, href] of h.matchAll(/<a [^>]*href="(\/[^"#]*)/g)) ok(existsSync(`out${href}index.html`), `${s}: link roto ${href}`);
}
if (fallas.length) { console.error(fallas.join("\n")); process.exit(1); }
console.log(`Guías bien: ${slugs.length}`);
