/**
 * Medición propia de la landing — para el dashboard de la experiencia.
 *
 * Junta, por pestaña, lo que hace cada visita y lo manda al servidor de Postty
 * (`POST /api/landing/events`):
 *
 * - `view`: de dónde vino (referrer, utm, si trae clic de Meta o TikTok), si
 *   entró desde el navegador de una app (Instagram, Facebook, TikTok), el
 *   tamaño de pantalla y el idioma.
 * - `scroll`: cuando pasa el 25, 50, 75, 90 y 100% de la página (una vez cada uno).
 * - `section`: la primera vez que ve cada sección, con cuánto tardó en llegar.
 * - `click`: cada botón o link que toca, con su texto y su sección.
 * - `leave`: al ocultar o dejar la página, el tiempo ACTIVO (con la pestaña
 *   visible), el scroll máximo y cuántas secciones vio. Puede salir más de una
 *   vez por página (cada vez que la oculta): los valores son acumulados.
 *
 * Sin datos personales: el visitante es el id anónimo que ya usa el píxel
 * (`postty_ext_id`). No toca Meta, TikTok ni Google Analytics, y nunca rompe la
 * página: todo va en try/catch y por `sendBeacon`.
 *
 * Sólo manda en el dominio real (posttyai.com); en local no ensucia los datos
 * salvo que `NEXT_PUBLIC_LANDING_EVENTS_URL` diga a dónde mandar.
 */

import { getExternalId } from './pixel';

const ENDPOINT_OVERRIDE = process.env.NEXT_PUBLIC_LANDING_EVENTS_URL || '';
const ENDPOINT = ENDPOINT_OVERRIDE || 'https://app.posttyai.com/api/landing/events';
const SESSION_KEY = 'postty_sid';
const SCROLL_MARKS = [25, 50, 75, 90, 100];
const FLUSH_MS = 15000;
const FLUSH_AT = 10;

type Datos = Record<string, string | number | boolean | null>;
type Evento = { t: string; p: string; ts: number; d?: Datos };

let cola: Evento[] = [];
let sessionId: string | null = null;
let timer: ReturnType<typeof setInterval> | null = null;

// Estado de la página actual.
let path = '';
let vistaEn = 0;
let activoMs = 0;
let visibleDesde: number | null = null;
let maxPct = 0;
const marcas = new Set<number>();
const secciones = new Set<string>();
let observer: IntersectionObserver | null = null;

function habilitado(): boolean {
  if (typeof window === 'undefined') return false;
  if (ENDPOINT_OVERRIDE) return true;
  return /(^|\.)posttyai\.com$/.test(window.location.hostname);
}

function nuevoId(): string {
  try {
    if (crypto && 'randomUUID' in crypto) return crypto.randomUUID();
  } catch {
    /* sin crypto */
  }
  return `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

function getSessionId(): string {
  if (sessionId) return sessionId;
  try {
    sessionId = sessionStorage.getItem(SESSION_KEY);
    if (!sessionId) {
      sessionId = nuevoId();
      sessionStorage.setItem(SESSION_KEY, sessionId);
    }
  } catch {
    sessionId = sessionId || nuevoId();
  }
  return sessionId;
}

function push(t: string, d?: Datos): void {
  cola.push({ t, p: path, ts: Date.now(), d });
  if (cola.length >= FLUSH_AT) flush();
}

/** Un evento propio de una página (ej. la marca que escribió en /empezar).
 *  Sale enseguida: el próximo paso suele sacarlo de la página (WhatsApp). */
export function trackLandingEvent(t: string, d?: Datos): void {
  push(t, d);
  flush();
}

export function flush(): void {
  if (!cola.length || !habilitado()) {
    cola = [];
    return;
  }
  const body = JSON.stringify({ v: getExternalId(), s: getSessionId(), e: cola.splice(0, 50) });
  try {
    // text/plain: sin preflight de CORS; el servidor lo lee igual.
    const blob = new Blob([body], { type: 'text/plain' });
    if (!navigator.sendBeacon || !navigator.sendBeacon(ENDPOINT, blob)) {
      void fetch(ENDPOINT, { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(() => {});
    }
  } catch {
    /* la medición nunca rompe la landing */
  }
  if (cola.length) flush();
}

/* ── De dónde viene ── */

/** La app desde la que se abrió la página (su navegador interno), o null. */
export function inApp(ua: string): string | null {
  if (/Instagram/i.test(ua)) return 'instagram';
  if (/FBAN|FBAV|FB_IAB/i.test(ua)) return 'facebook';
  if (/musical_ly|BytedanceWebview|TikTok/i.test(ua)) return 'tiktok';
  if (/LinkedInApp/i.test(ua)) return 'linkedin';
  return null;
}

function origen(): Datos {
  const q = new URLSearchParams(window.location.search);
  let ref: string | null = null;
  try {
    ref = document.referrer ? new URL(document.referrer).hostname : null;
  } catch {
    ref = null;
  }
  const ua = navigator.userAgent || '';
  return {
    ref,
    utm_source: q.get('utm_source'),
    utm_medium: q.get('utm_medium'),
    utm_campaign: q.get('utm_campaign'),
    utm_content: q.get('utm_content'),
    fbclid: q.has('fbclid'),
    ttclid: q.has('ttclid'),
    gclid: q.has('gclid'),
    inapp: inApp(ua),
    mobile: /Mobi|Android|iPhone|iPad/i.test(ua),
    vw: window.innerWidth,
    vh: window.innerHeight,
    lang: navigator.language || null,
  };
}

/* ── Scroll ── */

function pctActual(): number {
  const doc = document.documentElement;
  const alto = Math.max(doc.scrollHeight, document.body?.scrollHeight || 0);
  if (alto <= 0) return 0;
  return Math.min(100, Math.round(((window.scrollY + window.innerHeight) / alto) * 100));
}

let scrollPendiente = false;
function onScroll(): void {
  if (scrollPendiente) return;
  scrollPendiente = true;
  requestAnimationFrame(() => {
    scrollPendiente = false;
    try {
      const pct = pctActual();
      if (pct > maxPct) maxPct = pct;
      for (const m of SCROLL_MARKS) {
        if (pct >= m && !marcas.has(m)) {
          marcas.add(m);
          push('scroll', { pct: m, ms: Date.now() - vistaEn });
        }
      }
    } catch {
      /* nada */
    }
  });
}

/* ── Secciones ── */

/** Nombre estable de una sección: su id o, si no tiene, su primer título. */
export function nombreSeccion(el: Element | null): string | null {
  if (!el) return null;
  if (el.id) return el.id;
  const h = el.querySelector('h1, h2, h3') as HTMLElement | null;
  // innerText respeta los <br> (textContent pega las palabras).
  const texto = (h?.innerText || h?.textContent || '').replace(/\s+/g, ' ').trim();
  return texto ? texto.slice(0, 60) : null;
}

function observarSecciones(): void {
  observer?.disconnect();
  if (typeof IntersectionObserver === 'undefined') return;
  const els = Array.from(document.querySelectorAll('section'));
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const nombre = nombreSeccion(e.target);
        if (!nombre || secciones.has(nombre)) continue;
        secciones.add(nombre);
        push('section', { name: nombre, idx: els.indexOf(e.target as HTMLElement), ms: Date.now() - vistaEn });
      }
    },
    { threshold: 0.3 },
  );
  els.forEach((el) => observer?.observe(el));
}

/* ── Clics ── */

function onClick(ev: MouseEvent): void {
  try {
    const el = (ev.target as Element | null)?.closest('a, button, [role="button"], summary');
    if (!el) return;
    const label = (el.getAttribute('aria-label') || (el as HTMLElement).innerText || '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 80);
    let href: string | null = null;
    const raw = el.getAttribute('href');
    if (raw) {
      try {
        const u = new URL(raw, window.location.href);
        href = `${u.hostname}${u.pathname}`;
      } catch {
        href = raw.slice(0, 120);
      }
    }
    push('click', {
      label: label || null,
      href,
      tag: el.tagName.toLowerCase(),
      section: nombreSeccion(el.closest('section')) || (el.closest('footer') ? 'footer' : el.closest('header, nav') ? 'menu' : null),
      pct: pctActual(),
      ms: Date.now() - vistaEn,
    });
    // Un clic que lleva a otra página puede cortar la cola: se manda ya.
    if (href) flush();
  } catch {
    /* nada */
  }
}

/* ── Tiempo activo y salida ── */

function cortarActivo(): void {
  if (visibleDesde !== null) {
    activoMs += Date.now() - visibleDesde;
    visibleDesde = null;
  }
}

function salida(): void {
  if (!path) return;
  cortarActivo();
  push('leave', { active_ms: activoMs, total_ms: Date.now() - vistaEn, max_pct: maxPct, sections: secciones.size });
  flush();
}

function onVisibility(): void {
  if (document.visibilityState === 'hidden') {
    salida();
  } else if (visibleDesde === null) {
    visibleDesde = Date.now();
  }
}

/* ── Entrada pública ── */

let iniciado = false;

/** Arranca la medición de una ruta. La llama `LandingAnalytics` en cada cambio de página. */
export function trackLandingView(pathname: string): void {
  if (!habilitado()) return;
  try {
    if (path && path !== pathname) salida();
    path = pathname;
    vistaEn = Date.now();
    activoMs = 0;
    visibleDesde = document.visibilityState === 'visible' ? Date.now() : null;
    maxPct = 0;
    marcas.clear();
    secciones.clear();
    push('view', origen());
    onScroll();
    // Las secciones se montan después del primer render.
    setTimeout(observarSecciones, 300);

    if (!iniciado) {
      iniciado = true;
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('click', onClick, true);
      document.addEventListener('visibilitychange', onVisibility);
      window.addEventListener('pagehide', salida);
      timer = setInterval(flush, FLUSH_MS);
    }
  } catch {
    /* la medición nunca rompe la landing */
  }
}

/** Para tests: corta todo lo que dejó andando. */
export function _stopForTests(): void {
  if (timer) clearInterval(timer);
  observer?.disconnect();
}


/**
 * ¿Esta conexión (IP + navegador) ya pidió la prueba gratis para otra marca?
 * Una prueba por conexión (Juan, 2026-12-13). Ante cualquier falla o demora
 * contesta que no: un lead real nunca se frena por esto.
 */
export async function pruebaUsada(marca: string): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  const url = ENDPOINT.replace(/\/events$/, '/prueba') + `?marca=${encodeURIComponent(marca)}`;
  const ctrl = new AbortController();
  const corte = window.setTimeout(() => ctrl.abort(), 3000);
  try {
    const r = await fetch(url, { signal: ctrl.signal });
    if (!r.ok) return false;
    const data = await r.json();
    return data?.usada === true;
  } catch {
    return false;
  } finally {
    window.clearTimeout(corte);
  }
}


/** [instagram-que-existe] ¿Existe el Instagram que escribió? cgraf y nike
 *  (2026-12-13) escribieron uno que no existe y su prueba falló. Falla
 *  abierta: sin respuesta en 6 s, cuenta como que existe. */
export async function instagramExiste(handle: string): Promise<boolean> {
  if (typeof window === 'undefined') return true;
  const url = ENDPOINT.replace(/\/events$/, '/instagram') + `?handle=${encodeURIComponent(handle)}`;
  const ctrl = new AbortController();
  const corte = window.setTimeout(() => ctrl.abort(), 6000);
  try {
    const r = await fetch(url, { signal: ctrl.signal });
    if (!r.ok) return true;
    const data = await r.json();
    return data?.existe !== false;
  } catch {
    return true;
  } finally {
    window.clearTimeout(corte);
  }
}
