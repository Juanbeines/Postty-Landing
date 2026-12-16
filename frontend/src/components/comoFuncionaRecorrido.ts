/** Lo que comparten la sección y su espacio 3D, sin three.js: así la página
 *  no lo carga hasta que alguien se acerca a la sección. */

/** El recorrido, en «pantallas» de scroll: los dos cruces por el celular y el final. */
export const CORTE1 = 2.4, CORTE2 = 6.0, FIN = 9.2;

export const limitar = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const suave = (a: number, b: number, v: number) => {
  const x = limitar((v - a) / (b - a));
  return x * x * x * (x * (x * 6 - 15) + 10);
};
