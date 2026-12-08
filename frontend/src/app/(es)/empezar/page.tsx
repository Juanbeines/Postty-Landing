import type { Metadata } from "next";
import Empezar from "@/components/Empezar";

export const metadata: Metadata = {
  title: "Empezá gratis | Postty",
  description: "Dejanos tu tienda o tu Instagram y te armamos tu prueba de Postty.",
  alternates: { canonical: "/empezar" },
  // Página de anuncios: no compite con la landing en Google.
  robots: { index: false, follow: false },
};

export default function EmpezarPage() {
  return <Empezar />;
}
