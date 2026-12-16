/** El recorrido de «¿Cómo funciona?», en pantallas de scroll (sin three.js). */
/** Cada toma crece adentro de la anterior entre estos dos momentos. */
export const PASES = { C: [2.05, 2.8], F: [5.95, 6.5], G: [8.05, 8.75] } as const;
export const FIN = 9.6;
export const limitar = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const suave = (a: number, b: number, x: number) => { const t = limitar((x - a) / (b - a)); return t * t * (3 - 2 * t); };
