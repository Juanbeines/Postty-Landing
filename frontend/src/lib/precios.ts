/**
 * Los precios de Empresa, Agencia y Flex, en pesos por mes. Único lugar: las
 * tarjetas, la calculadora, las preguntas frecuentes y las facturas leen de acá.
 * Los de Emprendedor siguen en `PRICING_COPY` (Landing.tsx).
 *
 * Son los que cobra la app (`backend/equipo/planes.py`): si cambia uno, cambian
 * los dos lados a la vez.
 */

export const PRECIO = {
  empresa: { basic: 349_999, pro: 799_999 },
  agencia: { basic: 749_999, pro: 1_999_999 },
} as const;

/** Flex: lo fijo + cada marca + cada crédito. Los mínimos se cobran aunque se
 *  pida menos; en Agencia `creditosMin` es por marca. */
export const FLEX = {
  empresa: { fijo: 110_000, porMarca: 0, porCredito: 260, marcasMin: 1, creditosMin: 500 },
  agencia: { fijo: 0, porMarca: 55_000, porCredito: 260, marcasMin: 2, creditosMin: 300 },
} as const;

/** Cada persona más de las incluidas (Juan, 2026-12-22). */
export const PERSONA_EXTRA = 29_999;

/** Lo máximo que Mercado Pago cobra por mes en una suscripción (espejo de
 *  `MAXIMO_POR_COBRO` en la app, medido el 2026-12-23). */
export const MAXIMO_MERCADO_PAGO = 2_000_000;

/** La baja de lanzamiento de los planes Basic: el «antes» es el precio que
 *  estuvo publicado hasta el cambio. Sin fecha no se muestra nada; con fecha
 *  (AAAA-MM-DD, la define Juan) se va sola al terminar ese día en Argentina: el
 *  precio queda igual y sólo desaparece el tachado. */
export const BAJA_DE_LANZAMIENTO: { hasta: string | null; antes: Record<"empresa" | "agencia", number> } = {
  hasta: "2027-01-31",
  antes: { empresa: 399_999, agencia: 999_999 },
};

const FORMATO = { es: new Intl.NumberFormat("es-AR"), en: new Intl.NumberFormat("en-US") };

/** $1.999.999 en español, $1,999,999 en inglés. */
export function pesos(n: number, locale: "es" | "en" = "es"): string {
  return `$${FORMATO[locale].format(n)}`;
}
