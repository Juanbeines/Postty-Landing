/**
 * La cámara de la película, en metros: el mismo recorrido 3D con el que se
 * filmaron las dos tomas. Con ella los vidrios quedan apoyados en el loft y se
 * mueven con la cámara.
 */
import { TOMA1, TOMA2, limitar } from "./comoFuncionaRecorrido";

type V3 = [number, number, number];
type Clave = [t: number, pos: V3, mira: V3, apertura: number];
export type Camara = { pos: V3; mira: V3; apertura: number };
/** El celular en sus manos, y por dónde pasa ella en el paso 4. */
export const CELULAR: V3 = [-0.06, 1.1, -0.24], ELLA: V3 = [1.45, 1, 0.1];

const IDA: Clave[] = [
  [0, [-0.43, 2.34, 5.18], [-0.07, 1.2, 0], 0.445], [0.16, [-0.1, 2.5, 4.3], [-0.03, 1.1, -0.1], 0.445], [0.34, [2, 2.95, 2.35], [-0.1, 0.9, -0.35], 0.445], [0.5, [2.75, 2.75, -0.1], [-0.15, 0.85, -0.35], 0.445],
  [0.64, [1.75, 2.3, -1.65], [-0.25, 0.9, -0.1], 0.44], [0.75, [0.5, 1.9, -1.8], [-0.15, 0.98, 0], 0.42], [0.86, [-0.42, 1.4, -1.05], [-0.09, 1.07, -0.14], 0.37], [1, [-0.239, 1.15, -0.527], [-0.126, 1.1, -0.216], 0.3],
];
const VUELTA: Clave[] = [
  [0, [-0.239, 1.15, -0.527], [-0.126, 1.1, -0.216], 0.3], [0.1, [-0.45, 1.5, -1.1], [-0.06, 1.02, -0.1], 0.4], [0.2, [0.3, 2.1, -1.95], [-0.02, 0.95, -0.3], 0.44], [0.32, [2.35, 2.6, -1.35], [0.1, 1, -0.6], 0.445],
  [0.46, [2.35, 2.6, 1], [0.3, 1, -0.55], 0.445], [0.6, [1.05, 2.5, 2.75], [0.5, 1.05, -0.4], 0.445], [0.74, [0.15, 2.35, 3.6], [0.5, 1.1, -0.25], 0.43], [1, [-0.43, 2.34, 5.18], [-0.07, 1.2, 0], 0.445],
];
function hermite(K: Clave[], t: number, g: (k: Clave) => number[]) {
  let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++;
  const h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, u2 = u * u, u3 = u2 * u, a = g(K[i]), b = g(K[i + 1]);
  const m = (j: number) => { if (j <= 0 || j >= K.length - 1) return a.map(() => 0); const x = g(K[j - 1]), y = g(K[j + 1]), d = K[j + 1][0] - K[j - 1][0]; return x.map((v, q) => (y[q] - v) / d); };
  const m0 = m(i), m1 = m(i + 1);
  return a.map((v, q) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * m0[q] + (3 * u2 - 2 * u3) * b[q] + (u3 - u2) * h * m1[q]);
}
/** La cámara en un segundo de la película. */
export function camaraEn(s: number): Camara {
  const ida = s <= TOMA1, K = ida ? IDA : VUELTA, p = limitar(ida ? s / 10.04 : (s - TOMA1) / (TOMA2 + 0.02)), t = p * p * (3 - 2 * p) * 0.45 + p * 0.55;
  return { pos: hermite(K, t, (k) => k[1]) as V3, mira: hermite(K, t, (k) => k[2]) as V3, apertura: hermite(K, t, (k) => [k[3]])[0] };
}
