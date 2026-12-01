/**
 * Píxel de TikTok — lo que necesita la landing.
 *
 * - Sin `NEXT_PUBLIC_TIKTOK_PIXEL_ID` todo esto queda apagado: no se carga el
 *   script, no se llama a `ttq` y no se escribe nada en consola.
 * - Los eventos los dispara `trackEvent()` de `lib/pixel.ts` (Meta primero,
 *   TikTok después, con el MISMO event_id). Acá vive la traducción, que es pura.
 * - El `ttclid` del anuncio se guarda 90 días y viaja a app.posttyai.com,
 *   igual que el `fbclid`: el registro y el pago pasan en la app.
 * - Sin modo de prueba en el código: el `TEST17139` fijo de Meta mandó todas
 *   las conversiones reales a «eventos de prueba».
 */

export const TIKTOK_PIXEL_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID || '';

const TTCLID_TTL_MS = 90 * 24 * 60 * 60 * 1000;
const TTCLID_KEY = 'postty_ttclid';
const TTCLID_TIME_KEY = 'postty_ttclid_t';
const APP_HOST = 'app.posttyai.com';

type TtqFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    ttq?: unknown[] & { track?: TtqFn; page?: TtqFn; identify?: TtqFn };
  }
}

/**
 * Llama a un método de `ttq`. Si el código base todavía no corrió (la vista de
 * página de la primera ruta sale antes que el script `afterInteractive`), deja
 * la llamada en la misma cola que arma el código base — `[método, ...args]` —
 * y TikTok la manda cuando termina de cargar.
 */
function ttqCall(method: 'track' | 'page' | 'identify', ...args: unknown[]): void {
  const ttq = window.ttq;
  const fn = ttq?.[method];
  if (typeof fn === 'function') {
    fn.apply(ttq, args);
    return;
  }
  const queue = Array.isArray(ttq) ? ttq : (window.ttq = [] as unknown as Window['ttq'])!;
  queue.push([method, ...args]);
}

/* ── Qué evento de TikTok sale por cada evento de Meta ── */

/**
 * Nombre del evento de TikTok para un evento de Meta, o `null` si no se manda.
 * Usa los nombres vigentes de TikTok (no ClickButton, SubmitForm, PlaceAnOrder
 * ni CompletePayment, que TikTok está retirando).
 */
export function tiktokEventFor(
  eventName: string,
  customData: Record<string, unknown> = {},
): string | null {
  const category = customData.content_category;
  if (eventName === 'ViewContent') return 'ViewContent';
  if (eventName === 'Contact') return 'Contact';
  if (eventName === 'Lead') {
    if (category === 'trial_intent') return 'Lead';
    if (category === 'checkout_intent') return 'InitiateCheckout';
    if (category === 'contacto_whatsapp') return 'Contact';
  }
  // PageView va por ttq.page() (trackPageView); el resto no se manda.
  return null;
}

/** Datos del evento en el formato de TikTok (`contents`, no campos sueltos). */
export function tiktokProps(
  eventName: string,
  customData: Record<string, unknown> = {},
): Record<string, unknown> {
  const name = customData.content_name;
  const category = customData.content_category;
  const content: Record<string, unknown> = {
    content_id: typeof name === 'string' && name ? name : eventName,
  };
  if (name !== undefined) content.content_name = name;
  if (category !== undefined) content.content_category = category;

  const props: Record<string, unknown> = {
    contents: [content],
    content_type: 'product',
  };
  // Monto sólo si el evento de Meta lo trae, y siempre con su moneda.
  if (typeof customData.value === 'number' && typeof customData.currency === 'string') {
    props.value = customData.value;
    props.currency = customData.currency;
  }
  return props;
}

/**
 * Reenvía un evento a TikTok. Nunca levanta: un error de TikTok no puede
 * cortar el envío a Meta ni la navegación del botón.
 */
export function sendTiktokEvent(
  eventName: string,
  customData: Record<string, unknown>,
  eventId: string,
): void {
  if (!TIKTOK_PIXEL_ID || typeof window === 'undefined') return;
  try {
    const tt = tiktokEventFor(eventName, customData);
    if (!tt) {
      if (eventName !== 'PageView' && process.env.NODE_ENV !== 'production') {
        console.debug('[tiktok] evento sin equivalente, no se manda:', eventName, customData.content_category);
      }
      return;
    }
    ttqCall('track', tt, tiktokProps(eventName, customData), { event_id: eventId });
  } catch {
    /* TikTok nunca rompe la landing */
  }
}

/** Vista de página de TikTok. La llama `trackPageView()`, una por ruta. */
export function sendTiktokPageView(): void {
  if (!TIKTOK_PIXEL_ID || typeof window === 'undefined') return;
  try {
    ttqCall('page');
  } catch {
    /* TikTok nunca rompe la landing */
  }
}

/* ── ttclid: de qué anuncio de TikTok vino la persona ── */

export function persistTtclid(): void {
  if (typeof window === 'undefined') return;
  try {
    const ttclid = new URLSearchParams(window.location.search).get('ttclid');
    if (ttclid) {
      localStorage.setItem(TTCLID_KEY, ttclid);
      localStorage.setItem(TTCLID_TIME_KEY, String(Date.now()));
    }
  } catch {
    /* localStorage no disponible (modo privado) */
  }
}

export function getTtclid(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    // El de la URL primero: los links se arman antes de que corra el efecto
    // que lo guarda, y en la primera visita el link tiene que llevarlo igual.
    const fromUrl = new URLSearchParams(window.location.search).get('ttclid');
    if (fromUrl) return fromUrl;
    const ts = Number(localStorage.getItem(TTCLID_TIME_KEY) || 0);
    if (!ts || Date.now() - ts > TTCLID_TTL_MS) {
      localStorage.removeItem(TTCLID_KEY);
      localStorage.removeItem(TTCLID_TIME_KEY);
      return null;
    }
    return localStorage.getItem(TTCLID_KEY);
  } catch {
    return null;
  }
}

/**
 * Suma `ttclid` a una URL de app.posttyai.com si hay uno guardado y la URL no
 * lo trae. Sin ttclid guardado, la URL vuelve tal cual.
 */
export function appendTtclidToUrl(url: string): string {
  const ttclid = getTtclid();
  if (!ttclid) return url;
  try {
    const u = new URL(url);
    if (u.hostname !== APP_HOST || u.searchParams.has('ttclid')) return url;
    u.searchParams.set('ttclid', ttclid);
    return u.toString();
  } catch {
    return url;
  }
}

/* ── Identificación: el id anónimo del navegador, pasado por SHA-256 ── */

async function sha256Hex(s: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/** `external_id` = SHA-256 del id anónimo. Nunca email, teléfono ni nombre. */
export async function identifyTiktok(externalId: string | null): Promise<void> {
  if (!TIKTOK_PIXEL_ID || !externalId || typeof window === 'undefined') return;
  try {
    if (typeof crypto === 'undefined' || !crypto.subtle) return;
    const hashed = await sha256Hex(externalId);
    ttqCall('identify', { external_id: hashed });
  } catch {
    /* sin crypto.subtle o sin ttq: se saltea */
  }
}
