import { BASIC, PRO, VIGENCIA } from "./precios";
import type { Bloque } from "./tipos";

export const HOY = "2026-12-15";

/** La tabla de precios de las guías en español. */
export const PLANES: Bloque = {
  t: "tabla",
  cabeza: ["Plan", "Precio", "Qué incluye"],
  filas: [
    ["Prueba", "Gratis, sin tarjeta", "Un post, un carrusel y un video hechos con tu marca real"],
    ["Basic", `${BASIC} por mes`, "300 créditos: por ejemplo, 10 videos de 10 segundos y 25 imágenes"],
    ["Pro", `${PRO} por mes`, "650 créditos: por ejemplo, 24 videos de 10 segundos y 42 imágenes, y modelos Pro para video"],
  ],
  nota: `Precios de lista en pesos argentinos, vigentes en ${VIGENCIA}. Se pagan por Mercado Pago.`,
};
