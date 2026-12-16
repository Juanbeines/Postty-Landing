/**
 * El recorrido de «¿Cómo funciona?», en pantallas de scroll (sin three.js).
 *
 * La escena es una película de dos tomas seguidas: la primera (0–10 s) llega
 * del frente al celular y la segunda (10–21 s) vuelve y la muestra irse. El
 * película anda sola (ver `ritmo`) y el scroll la adelanta o la vuelve; en los
 * pasos 2 y 3 casi espera.
 */
/** Los viajes de cámara entre un paso y el siguiente. */
export const TRAMOS = { C: [2.05, 3.65], F: [6.7, 7.1], G: [9.55, 10] } as const;
/** El final queda pegado a la prueba gratis: con ella puesta, el primer scroll ya baja. */
export const FIN = 10.14;
/** Hasta dónde anda sola: la prueba gratis, en el centro. */
export const HASTA = FIN - 0.02;
/** Cuánto dura cada toma. */
export const TOMA1 = 10, TOMA2 = 11.02;
export const limitar = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const suave = (a: number, b: number, x: number) => { const t = limitar((x - a) / (b - a)); return t * t * (3 - 2 * t); };

type Punto = [x: number, y: number];
/** Curva que pasa por los puntos sin pasarse de largo (las esperas quedan quietas). */
export function curva(P: Punto[], x: number) {
  if (x <= P[0][0]) return P[0][1];
  const n = P.length - 1; if (x >= P[n][0]) return P[n][1];
  let i = 0; while (x > P[i + 1][0]) i++;
  const m = (j: number) => (P[j + 1][1] - P[j][1]) / (P[j + 1][0] - P[j][0]);
  const pend = (j: number) => { if (j === 0 || j === n) return 0; const a = m(j - 1), b = m(j); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  const h = P[i + 1][0] - P[i][0], t = (x - P[i][0]) / h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * P[i][1] + (t3 - 2 * t2 + t) * h * pend(i) + (3 * t2 - 2 * t3) * P[i + 1][1] + (t3 - t2) * h * pend(i + 1);
}
/** Qué segundo de la película toca en cada punto del scroll; `tel` es dónde espera el celular. */
export const segundo = (u: number, chico: boolean, tel: number) => curva([
  [0, 0], [0.8, 0.9], [2.05, 2.9], [3.5, 7.95], [3.7, 8.15], [5, 8.6], [5.55, tel], [chico ? 6.46 : TRAMOS.F[0] - 0.02, tel], [TRAMOS.F[0], TOMA1],
  // El paso 4 no espera: ella se para, se pone el saco y camina mientras aparecen los vidrios.
  [TRAMOS.F[1], TOMA1 + 1.9], [8.95, TOMA1 + 6.9], [TRAMOS.G[0], TOMA1 + 8.5], [TRAMOS.G[1], TOMA1 + TOMA2 - 0.1],
], u);
/** En el celular se ve una franja: qué parte del cuadro muestra en cada segundo. Es el mismo recorte con el que se codificaron los videos de `m/`. */
const PANEO: Punto[][] = [
  [[0, 0.505], [2.5, 0.515], [4.2, 0.54], [5.8, 0.56], [6.7, 0.59], [7.5, 0.42], [8.3, 0.43], [9.2, 0.375], [10.04, 0.3]],
  [[0, 0.3], [0.5, 0.385], [1, 0.36], [2, 0.46], [3, 0.54], [4, 0.52], [5, 0.6], [6, 0.665], [7, 0.66], [7.5, 0.7], [8.5, 0.77], [9.5, 0.77], [11.04, 0.7]],
];
/** Dónde está ella en el cuadro (x, 0–1) en cada segundo de la segunda toma. */
export const ELLA_X: Punto[] = [[2, 0.47], [2.5, 0.5], [3, 0.53], [3.5, 0.54], [4, 0.51], [4.5, 0.545], [5, 0.6], [5.5, 0.65], [6, 0.665], [7, 0.68], [7.5, 0.73], [8, 0.78], [9, 0.79]];
export function paneo(toma: 0 | 1, s: number) {
  const P = PANEO[toma]; if (s <= 0) return P[0][1];
  for (let i = 0; i < P.length - 1; i++) if (s < P[i + 1][0]) { const t = (s - P[i][0]) / (P[i + 1][0] - P[i][0]); return P[i][1] + (P[i + 1][1] - P[i][1]) * t * t * (3 - 2 * t); }
  return P[P.length - 1][1];
}
/**
 * A qué velocidad anda sola: por cuánto multiplica el tiempo real de la película
 * en cada punto del recorrido. 1,25 y 0,625 no son a ojo: con los cuadros que
 * hay ahí dan justo uno nuevo por refresco de una pantalla de 60. El viaje del
 * escritorio al celular va más rápido y el paso 2, en cámara lenta.
 */
const VELOCIDAD: Punto[] = [[0, 1.25], [0.65, 1.25], [0.95, 0.625], [1.95, 0.625], [2.35, 2], [3.2, 2], [3.45, 1], [3.68, 0.125], [4.95, 0.125], [5.2, 1.25], [FIN, 1.25]];
/** En pantallas por segundo. En el chat (5,5 a 6,65) la película espera: da lo que duran el audio, el envío y la respuesta. */
export function ritmo(u: number, chico: boolean, tel: number) {
  const frena = limitar((HASTA - u) * 5, 0.04, 1); if (u > 5.5 && u < 6.64) return 0.15;
  const pasa = (segundo(u + 0.01, chico, tel) - segundo(u - 0.01, chico, tel)) / 0.02;
  return Math.min(u > 5.2 && u < 7 ? 0.35 : u > 9.9 ? 0.3 : 0.8, curva(VELOCIDAD, u) / Math.max(0.1, pasa)) * frena;
}
