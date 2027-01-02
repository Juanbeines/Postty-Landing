# Postty Landing

## Regla: no tocar los píxeles

Los cambios nunca tocan la medición como efecto secundario. Solo se modifica si Juan lo pide explícitamente.

Esto incluye:
- `frontend/src/lib/pixel.ts` (Meta Pixel, CAPI, `trackEvent`, `useAppUrl`/`useCheckoutUrl` y el manejo de `fbclid`).
- `frontend/src/components/MetaPixel.tsx`.
- Los scripts de Google Analytics en `frontend/src/components/RootDocument.tsx`.
- El payload de cada `trackEvent(...)`: nombre del evento, `content_name`, `content_category`, `content_ids`, `content_type`, `value` y `currency`.

Al traducir, mover o reestructurar código, los eventos tienen que salir idénticos. Por ejemplo, los eventos `Lead` del checkout reportan siempre los montos en pesos con `currency: "ARS"`, también en la versión en inglés.

Excepción pedida por Juan (2026-12-13): en `/empezar`, quien llega desde la app (`?desde=app`) no vuelve a disparar `CompleteRegistration` al elegir Mail o WhatsApp, porque ya lo contó la app al crear su cuenta.

## Precios

Lo que se muestra es lo que se cobra. La app cobra en pesos por Mercado Pago, así que la versión en inglés muestra los mismos montos en pesos (`ARS/mo` y una nota), no dólares. Todos los precios viven en `frontend/src/lib/precios.ts` y los demás lugares leen de ahí. Si cambian, cambian a la vez en la app (`frontend/src/lib/pricing.ts`, `backend/mercadopago_service.py` y `backend/equipo/planes.py`). Un precio tachado tiene que haberse cobrado o publicado de verdad.

## Idiomas

El sitio se publica en español en `/` y en inglés en `/en/`. Son dos layouts raíz (`src/app/(es)` y `src/app/(en)/en`) que renderizan el mismo `src/components/Landing.tsx`. Cada componente tiene sus textos en un objeto `{ es, en }` y los elige con `useCopy` (`src/i18n/locale.tsx`). Si cambiás un texto en español, actualizá también el inglés.

## Guías (/recursos/ y una URL por guía)

Son públicas y están hechas para que Google y las IA (ChatGPT, Gemini, Claude, Grok) encuentren a Postty cuando alguien pregunta por contenido, automatización o campañas. No van en el menú: se llega por el pie, por buscadores y entre ellas.

- El contenido vive en `frontend/src/recursos/guias.ts`. Una guía nueva es un objeto más en esa lista: la página, el índice, `sitemap.xml` y `llms.txt` salen solos.
- Lo que ve la persona es lo mismo que lee el robot. Nunca texto escondido ni páginas distintas para robots.
- Cada dato de Postty tiene que ser cierto en el producto hoy. Cada dato de otra empresa lleva fuente y fecha, y se dice que la comparación la hace Postty.
- Nada de testimonios ni números de clientes sin su permiso.
- Los precios salen de `frontend/src/lib/precios.ts` (por `recursos/precios.ts`). `npm run build && npm run check:recursos` controla que la página publicada los muestre, junto con links, títulos y sitemap.
- Al cambiar una guía, actualizar su fecha `actualizado`.
- Después de publicar guías nuevas o cambiadas: `npm run avisar` (IndexNow: Bing y otros buscadores).
