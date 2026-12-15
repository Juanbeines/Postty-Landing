/**
 * Guías públicas de posttyai.com (/recursos/ y una URL por guía).
 *
 * Responden las preguntas que la gente le hace a Google y a las IA. Son para
 * personas: lo que se ve es exactamente lo que leen los robots. Cada dato
 * sobre Postty tiene que ser cierto en el producto, y cada dato sobre otra
 * empresa lleva su fuente y su fecha.
 *
 * En los textos valen **negrita** y [texto](url).
 */
export type Bloque =
  | { t: "h2"; texto: string }
  | { t: "h3"; texto: string }
  | { t: "p"; texto: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "tabla"; cabeza: string[]; filas: string[][]; nota?: string }
  | { t: "nota"; texto: string }
  | { t: "imagenes"; items: { src: string; alt: string }[]; pie: string };

export type Guia = {
  slug: string;
  /** <title>, hasta ~60 caracteres. */
  titulo: string;
  descripcion: string;
  h1: string;
  /** La respuesta en dos o tres frases: lo primero que se lee. */
  respuesta: string;
  /** Nombre corto para el índice y los links relacionados. */
  corto: string;
  tema: "Redes" | "Publicidad" | "Comparativas" | "Precios";
  bloques: Bloque[];
  preguntas: { q: string; a: string }[];
  fuentes?: { texto: string; url: string }[];
  relacionadas: string[];
  /** AAAA-MM-DD */
  actualizado: string;
};
