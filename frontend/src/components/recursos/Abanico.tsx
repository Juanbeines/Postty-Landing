import Image from "next/image";
import type { Guia } from "@/recursos/tipos";

/* El abanico de piezas del hero de la landing, quieto: cinco piezas hechas con
   Postty, con la del medio adelante. Sin testimonios ni mensajes de clientes. */
const POSTS = "/creatives-v3/posts/";
const ADS = "/creatives-v3/ads/";
const HERO = "/hero-posts/";
type Pieza = { src: string; alt: string };
const PIEZAS: Record<Guia["tema"], Pieza[]> = {
  Redes: [
    { src: HERO + "beauty-rimel.webp", alt: "Historia de una marca de maquillaje hecha con Postty" },
    { src: POSTS + "post-04.webp", alt: "Historia de una panadería hecha con Postty" },
    { src: POSTS + "post-09.webp", alt: "Historia de una heladería hecha con Postty" },
    { src: HERO + "sneaker-diseno.webp", alt: "Post de una marca de zapatillas hecho con Postty" },
    { src: HERO + "perfume-lumina.webp", alt: "Post de un perfume hecho con Postty" },
  ],
  Publicidad: [
    { src: ADS + "ad-05.webp", alt: "Anuncio de un jean hecho con Postty" },
    { src: ADS + "ad-01b.webp", alt: "Anuncio de un mate hecho con Postty" },
    { src: ADS + "ad-03b.webp", alt: "Anuncio de zapatillas hecho con Postty" },
    { src: ADS + "ad-07b.webp", alt: "Anuncio de café en grano hecho con Postty" },
    { src: ADS + "ad-04b.webp", alt: "Anuncio de una botella térmica hecho con Postty" },
  ],
  Videos: [
    { src: HERO + "sneaker-diseno.webp", alt: "Post de una marca de zapatillas hecho con Postty" },
    { src: HERO + "beauty-rimel.webp", alt: "Historia de una marca de maquillaje hecha con Postty" },
    { src: HERO + "perfume-lumina.webp", alt: "Post de un perfume hecho con Postty" },
    { src: ADS + "ad-03b.webp", alt: "Anuncio de zapatillas hecho con Postty" },
    { src: POSTS + "post-09.webp", alt: "Historia de una heladería hecha con Postty" },
  ],
  Rubros: [
    { src: HERO + "beauty-rimel.webp", alt: "Historia de una marca de maquillaje hecha con Postty" },
    { src: ADS + "ad-05.webp", alt: "Anuncio de un jean hecho con Postty" },
    { src: HERO + "burger-break.webp", alt: "Post de una hamburguesería hecho con Postty" },
    { src: ADS + "ad-08c.webp", alt: "Anuncio de una vela hecho con Postty" },
    { src: POSTS + "post-09.webp", alt: "Historia de una heladería hecha con Postty" },
  ],
  Comparativas: [
    { src: ADS + "ad-08c.webp", alt: "Anuncio de una vela hecho con Postty" },
    { src: HERO + "post-4.webp", alt: "Post de una marca de ropa hecho con Postty" },
    { src: HERO + "burger-break.webp", alt: "Post de una hamburguesería hecho con Postty" },
    { src: POSTS + "post-04.webp", alt: "Historia de una panadería hecha con Postty" },
    { src: HERO + "sneaker-diseno.webp", alt: "Post de una marca de zapatillas hecho con Postty" },
  ],
};

const LUGAR = [
  { giro: -26, x: -138, y: 46, z: 1 },
  { giro: -13, x: -74, y: 14, z: 2 },
  { giro: 0, x: 0, y: 0, z: 3 },
  { giro: 13, x: 74, y: 14, z: 2 },
  { giro: 26, x: 138, y: 46, z: 1 },
];

export default function Abanico({ tema }: { tema: Guia["tema"] }) {
  return (
    <div className="relative mx-auto mt-10 h-[268px] w-full max-w-[760px] sm:h-[380px] [--p:142px] sm:[--p:202px]">
      {PIEZAS[tema].map((p, i) => {
        const l = LUGAR[i];
        return (
          <Image
            key={p.src}
            src={p.src}
            alt={p.alt}
            width={404}
            height={718}
            priority={i === 2}
            className="absolute left-1/2 top-0 aspect-[9/16] w-[var(--p)] rounded-[16px] object-cover shadow-[0_18px_44px_-14px_rgba(13,21,34,0.4)] sm:rounded-[22px]"
            style={{ zIndex: l.z, transform: `translate(calc(-50% + ${l.x}%), ${l.y}px) rotate(${l.giro}deg)` }}
          />
        );
      })}
    </div>
  );
}
