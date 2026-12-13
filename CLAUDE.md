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

Lo que se muestra es lo que se cobra. La app cobra en pesos por Mercado Pago, así que la versión en inglés muestra los mismos montos en pesos (`ARS/mo` y una nota), no dólares. Si cambian los precios, cambian en `PRICING_COPY` (español e inglés) y en la app (`frontend/src/lib/pricing.ts` y `backend/mercadopago_service.py`) a la vez.

## Idiomas

El sitio se publica en español en `/` y en inglés en `/en/`. Son dos layouts raíz (`src/app/(es)` y `src/app/(en)/en`) que renderizan el mismo `src/components/Landing.tsx`. Cada componente tiene sus textos en un objeto `{ es, en }` y los elige con `useCopy` (`src/i18n/locale.tsx`). Si cambiás un texto en español, actualizá también el inglés.
