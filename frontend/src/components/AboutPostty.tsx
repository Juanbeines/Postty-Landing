"use client";

import { localePath } from "@/i18n/config";
import { useCopy, useLocale } from "@/i18n/locale";

/**
 * Nota del pie: para qué usa Postty los datos de YouTube y el uso
 * responsable de la IA.
 *
 * Google lo pide para verificar la app de YouTube (nov 2026): la página
 * principal tiene que explicar, a la vista, para qué la app pide los datos
 * del usuario, con un link a la política de privacidad. Por eso va en el
 * HTML y sin desplegable ni animación que lo esconda. Lo que dice tiene que
 * ser cierto en el producto (docs/youtube-publishing.md en Postty-Prod) y
 * coincidir con la sección de YouTube de la política de privacidad.
 */
const COPY = {
  es: {
    youtube:
      "YouTube: si conectás tu canal, Postty usa los servicios de la API de YouTube para mostrarte el nombre y la foto del canal, subir los videos que vos elegís con el título, la descripción, la privacidad y las declaraciones que confirmás, y avisarte si YouTube los procesó. No sube ni cambia nada sin tu confirmación y podés desconectarlo cuando quieras. Más información en la",
    privacy: "Política de privacidad",
    and: "y los",
    terms: "Términos",
    ai:
      "Postty genera contenido comercial: está prohibido crear o publicar contenido sexual o íntimo, o usar la imagen de una persona sin su consentimiento.",
  },
  en: {
    youtube:
      "YouTube: if you connect your channel, Postty uses the YouTube API Services to show you the channel's name and picture, upload the videos you choose with the title, description, privacy setting and disclosures you confirm, and let you know whether YouTube processed them. It doesn't upload or change anything without your confirmation, and you can disconnect it at any time. More information in the",
    privacy: "Privacy policy",
    and: "and the",
    terms: "Terms",
    ai:
      "Postty generates commercial content: creating or publishing sexual or intimate content, or using a person's likeness without their consent, is prohibited.",
  },
};

export default function AboutPostty() {
  const t = useCopy(COPY);
  const locale = useLocale();
  const link = "underline underline-offset-2 transition hover:text-[#0D1522]";

  return (
    <div className="mx-auto mt-10 max-w-6xl space-y-2 text-xs leading-relaxed text-[#0D1522]/45">
      <p>
        {t.youtube}{" "}
        <a href={localePath(locale, "/privacy/")} className={link}>{t.privacy}</a>{" "}
        {t.and}{" "}
        <a href={localePath(locale, "/terms/")} className={link}>{t.terms}</a>.
      </p>
      <p>{t.ai}</p>
    </div>
  );
}
