/* Avisa a Bing y a los demás buscadores de IndexNow que hay páginas nuevas o
   cambiadas. Correr después de publicar: `npm run avisar`. La clave es pública
   por diseño: prueba que el sitio es nuestro. */
import { readdirSync, readFileSync } from "node:fs";

const SITIO = "https://www.posttyai.com";
const clave = readdirSync("public").find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, 32);
if (!clave || readFileSync(`public/${clave}.txt`, "utf8").trim() !== clave) throw new Error("falta la clave de IndexNow en public/");
const mapa = await (await fetch(`${SITIO}/sitemap.xml`)).text();
const urlList = [...mapa.matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);
const r = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "www.posttyai.com", key: clave, keyLocation: `${SITIO}/${clave}.txt`, urlList }),
});
console.log(`IndexNow: ${r.status} · ${urlList.length} páginas ${r.ok ? "avisadas" : await r.text()}`);
process.exit(r.ok ? 0 : 1);
