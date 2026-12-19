'use client';

/**
 * posttyai.com/empezar — la entrada de los anuncios.
 *
 * Una sola caja: la web o el @ de Instagram de la marca. Con eso la persona
 * entra con Google y la cuenta queda marcada como «llegó por un anuncio» con
 * su marca (la app lo lee de ?flow=anuncio&marca=). El resto lo arma Juan a
 * mano con sus posteos reales, aunque la persona se vaya.
 *
 * La validación es espejo de backend/shared/marca_declarada.py (el server
 * vuelve a validar: esto es sólo para avisar al toque).
 */
import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { appendFbclidToUrl, trackEvent } from '@/lib/pixel';
import { instagramExiste, pruebaUsada, trackLandingEvent } from '@/lib/analytics';
import { appendTtclidToUrl } from '@/lib/tiktok';
import StudioBackdrop from '@/components/StudioBackdrop';
import { motion } from 'framer-motion';
import { buildEmpezarWhatsAppUrl } from '@/lib/whatsapp';

const APP_URL = 'https://app.posttyai.com/';
const HANDLE = /^[A-Za-z0-9._]{1,30}$/;
const HOST = /^(?=.{4,253}$)([a-z0-9-]{1,63}\.)+[a-z]{2,24}$/;

export function leerMarca(raw: string): string | null {
  const t = raw.trim();
  if (!t || t.length > 200 || /\s/.test(t)) return null;
  // Un usuario sin @ ni punto ("posttyai") es un Instagram.
  if (!t.includes('.') && !t.includes('/') && HANDLE.test(t)) return '@' + t.toLowerCase();
  if (t.startsWith('@')) {
    const h = t.slice(1).replace(/\/+$/, '');
    return HANDLE.test(h) ? '@' + h.toLowerCase() : null;
  }
  let url: URL;
  try {
    url = new URL(t.includes('://') ? t : 'https://' + t);
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  const host = url.hostname.toLowerCase().replace(/^www\./, '');
  if (host === 'instagram.com' || host.endsWith('.instagram.com') || host === 'instagr.am') {
    const h = url.pathname.replace(/^\/+/, '').split('/')[0] || '';
    return HANDLE.test(h) ? '@' + h.toLowerCase() : null;
  }
  if (!HOST.test(host)) return null;
  return host + url.pathname.replace(/\/+$/, '');
}

/** [web-de-ejemplo] Los ejemplos de las cajas: no son la web de nadie (una
 *  marca dejó «tutienda.com» y su prueba buscó productos ahí). */
const WEBS_DE_EJEMPLO = new Set(['tutienda.com', 'tumarca.com', 'tuweb.com', 'tusitio.com']);

/** La web que dejó, o null si no es una web válida (o es el ejemplo). */
export function leerWeb(raw: string): string | null {
  const w = leerMarca(raw);
  if (!w || w.startsWith('@')) return null;
  return WEBS_DE_EJEMPLO.has(w.split('/')[0]) ? null : w;
}

/** [sin-arroba] Lo que escribió en la caja de Instagram, como ``@usuario``.
 *  Acá todo es un Instagram: con o sin @, con punto («nua.skin») o el link
 *  del perfil. ``null`` si no es un usuario válido. */
export function leerInstagram(raw: string): string | null {
  const t = raw.trim();
  if (!t || t.length > 200 || /\s/.test(t)) return null;
  if (/instagram\.com|instagr\.am/i.test(t)) {
    const m = leerMarca(t);
    return m && m.startsWith('@') ? m : null;
  }
  const h = t.replace(/^@+/, '').replace(/\/+$/, '');
  return HANDLE.test(h) ? '@' + h.toLowerCase() : null;
}

/** La app manda acá (con ?desde=app) a las cuentas free que todavía no
 *  tienen su prueba. Esa persona ya contó el registro en Meta al crear su
 *  cuenta en la app: acá no se repite, o cada una contaría dos veces. */
export function vieneDeLaApp(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return new URLSearchParams(window.location.search).get('desde') === 'app';
  } catch {
    return false;
  }
}

export function urlDeEntrada(marca: string, web?: string | null): string {
  const u = new URL(APP_URL);
  u.searchParams.set('flow', 'anuncio');
  u.searchParams.set('marca', marca);
  if (web) u.searchParams.set('web', web);
  return appendTtclidToUrl(appendFbclidToUrl(u.toString()));
}

const RESORTE = { type: 'spring', stiffness: 170, damping: 24 } as const;
// La barra (68px, una pastilla) se parte por el medio y cada mitad crece hasta
// ser una card: arrancan con las esquinas de la barra y terminan cuadradas.
const IZQ = { height: 68, borderTopLeftRadius: 34, borderBottomLeftRadius: 34, borderTopRightRadius: 0, borderBottomRightRadius: 0 };
const DER = { height: 68, borderTopLeftRadius: 0, borderBottomLeftRadius: 0, borderTopRightRadius: 34, borderBottomRightRadius: 34 };
const CARD = { height: 150, borderTopLeftRadius: 28, borderBottomLeftRadius: 28, borderTopRightRadius: 28, borderBottomRightRadius: 28 };

const GLASS =
  'border border-white/70 bg-white/45 backdrop-blur-xl shadow-[0_10px_40px_rgba(16,24,40,0.12),inset_0_1px_0_rgba(255,255,255,0.8)]';

export function Flecha() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconoInstagram() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0 text-[#52525B]">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function IconoWeb() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0 text-[#52525B]">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function LogoGoogle() {
  return (
    <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 38.3 44 33 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/** Los botones Celular y Mail del trial. Los usan /empezar y la caja de
 *  «Cómo funciona», así los dos quedan iguales y llevan al mismo lugar. */
export function BotonesCanal({ marca, web, origen, onHover, onElegido, compacto = false }: {
  marca: string;
  web: string | null;
  origen: string;
  onHover?: (c: 'wa' | 'mail') => void;
  onElegido: () => void;
  /** En la caja de Cómo funciona: más bajos, sin tanto aire. */
  compacto?: boolean;
}) {
  const card = compacto ? { ...CARD, height: 96, borderTopLeftRadius: 20, borderBottomLeftRadius: 20, borderTopRightRadius: 20, borderBottomRightRadius: 20 } : CARD;
  return (
    <div className={`relative grid grid-cols-2 ${compacto ? 'gap-3' : 'gap-4'}`}>
      <motion.a
        initial={IZQ}
        animate={card}
        transition={RESORTE}
        href={buildEmpezarWhatsAppUrl(marca, web)}
        data-testid={`${origen}-whatsapp`}
        onMouseEnter={() => onHover?.('wa')}
        onFocus={() => onHover?.('wa')}
        onTouchStart={() => onHover?.('wa')}
        onClick={() => { if (!vieneDeLaApp()) trackEvent('CompleteRegistration', { content_name: `${origen}_whatsapp`, content_category: 'trial_intent' }); trackLandingEvent('marca', { marca, ...(web ? { web } : {}), canal: 'whatsapp' }); onElegido(); }}
        className={`flex w-full flex-col overflow-hidden items-center justify-center ${compacto ? 'gap-1.5' : 'gap-3'} backdrop-saturate-150 transition duration-300 ease-out hover:bg-white/65 hover:shadow-[0_16px_44px_rgba(13,21,34,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] active:scale-[0.98] ${GLASS}`}
      >
        <span className="flex h-10 w-10 items-center justify-center"><svg width="40" height="40" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#25D366" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
          <path fill="#fff" d="M17.2 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.4-.1-.6.1l-.9 1.1c-.2.2-.3.2-.6.1a7 7 0 0 1-3.4-3c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.9-2c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.6.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.5-.3z" />
        </svg></span>
        <span className="text-[16px] font-semibold">Celular</span>
      </motion.a>
      <motion.a
        initial={DER}
        animate={card}
        transition={RESORTE}
        href={urlDeEntrada(marca, web)}
        data-testid={`${origen}-google`}
        onMouseEnter={() => onHover?.('mail')}
        onFocus={() => onHover?.('mail')}
        onTouchStart={() => onHover?.('mail')}
        onClick={() => { if (!vieneDeLaApp()) trackEvent('CompleteRegistration', { content_name: `${origen}_google`, content_category: 'trial_intent' }); trackLandingEvent('marca', { marca, ...(web ? { web } : {}), canal: 'mail' }); onElegido(); }}
        className={`flex w-full flex-col overflow-hidden items-center justify-center ${compacto ? 'gap-1.5' : 'gap-3'} backdrop-saturate-150 transition duration-300 ease-out hover:bg-white/65 hover:shadow-[0_16px_44px_rgba(13,21,34,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] active:scale-[0.98] ${GLASS}`}
      >
        <span className="flex h-10 w-10 items-center justify-center"><span className="scale-[1.6]"><LogoGoogle /></span></span>
        <span className="text-[16px] font-semibold">Mail</span>
      </motion.a>
    </div>
  );
}

export default function Empezar() {
  // Dos cajas obligatorias: el Instagram arriba y la web de la tienda abajo
  // (Juan, 2026-12-10: es el filtro de las marcas con e-commerce).
  const [texto, setTexto] = useState('');
  const [webTexto, setWebTexto] = useState('');
  const [marca, setMarca] = useState<string | null>(null);
  const [web, setWeb] = useState<string | null>(null);
  const [error, setError] = useState<'' | 'ig' | 'ig_no' | 'web'>('');
  // El @ que ya avisamos que no existe: si lo vuelve a mandar igual, pasa.
  const avisadoRef = useRef<string | null>(null);
  const [pulpo, setPulpo] = useState<'wa' | 'mail'>('wa');
  // Después de tocar WhatsApp o Mail: al volver a la página se ve la confirmación.
  const [listo, setListo] = useState(false);
  const confirmar = () => window.setTimeout(() => setListo(true), 400);

  const [usada, setUsada] = useState(false);
  const [revisando, setRevisando] = useState(false);

  const siguiente = async (e: FormEvent) => {
    e.preventDefault();
    if (revisando) return;
    const ig = leerInstagram(texto);
    const w = leerWeb(webTexto);
    if (!ig) { setError('ig'); return; }
    if (!w) { setError('web'); return; }
    setError('');
    const m = ig;
    // Una prueba por conexión (IP + navegador): si ya la pidió para otra
    // marca, no se le ofrecen Celular ni Mail.
    setRevisando(true);
    const [yaUsada, existe] = await Promise.all([
      pruebaUsada(m),
      avisadoRef.current === m ? Promise.resolve(true) : instagramExiste(m),
    ]);
    setRevisando(false);
    if (!existe) { avisadoRef.current = m; setError('ig_no'); return; }
    // La marca que escribió, para tener la lista aunque no termine.
    trackLandingEvent('marca', { marca: m, web: w, texto: texto.trim().slice(0, 200), ...(yaUsada ? { usada: true } : {}) });
    if (yaUsada) { setUsada(true); return; }
    setMarca(m);
    setWeb(w);
    setPulpo('wa');
    trackEvent('Lead', { content_name: 'empezar_marca', content_category: 'trial_intent' });
  };

  return (
    <main className="relative min-h-[100dvh] text-[#18181B] flex flex-col items-center justify-center px-5 py-16">
      <StudioBackdrop />
      {listo ? (
        <div data-testid="empezar-confirmacion" className="relative z-10 flex max-w-[420px] flex-col items-center text-center">
          <p className="text-[clamp(18px,5.8vw,24px)] sm:text-[34px] leading-[1.2] font-medium tracking-tight">
            <span className="block">¡Listo!</span>
            <span className="block whitespace-nowrap">Preparate para recuperar tu</span>
            <span className="block whitespace-nowrap">libertad con Instagram y Meta 😉</span>
          </p>
          <span className="mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-[#C7F000] shadow-[0_10px_30px_rgba(160,200,0,0.35)]">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#0D1522" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      ) : (
      <div className="relative z-10 w-full max-w-[560px]">
        <h1 className="mb-24 text-center text-[30px] sm:text-[38px] leading-[1.08] font-medium tracking-tight text-balance">
          {!marca ? (
            <>Probá <span className="font-heading font-extrabold tracking-[-0.08em] text-[#0D1522] mr-[0.14em]">Postty</span> gratis con tu marca</>
          ) : (
            <>Elegí dónde te enviamos los resultados</>
          )}
        </h1>
        <div className="relative">
          {/* El pulpo asomado sobre la barra, como en el chat de la app. */}
          <div
            className="pointer-events-none absolute -top-[76px] h-[76px] w-[172px] -translate-x-1/2 overflow-hidden transition-[left] duration-500 ease-out"
            style={{ left: !marca ? '50%' : pulpo === 'wa' ? 'calc(25% - 4px)' : 'calc(75% + 4px)' }}
          >
            <img src="/mascot-360.webp" alt="" width={172} height={172} className="h-[172px] w-[172px] object-contain" />
          </div>
          {!marca ? (
            <form onSubmit={siguiente} noValidate className="flex flex-col gap-3">
              <div className={`relative flex items-center h-[68px] rounded-full px-6 ${GLASS} ${error.startsWith('ig') ? 'ring-2 ring-[#DC2626]/60' : ''}`}>
                <IconoInstagram />
                <label htmlFor="empezar-marca" className="sr-only">Tu Instagram</label>
                <input
                  id="empezar-marca"
                  data-testid="empezar-marca"
                  type="text"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="tuinstagram"
                  value={texto}
                  onChange={(e) => { setTexto(e.target.value); setUsada(false); if (error) setError(''); }}
                  aria-invalid={error.startsWith('ig')}
                  className="ml-3 min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-[#71717A]"
                />
              </div>
              <div className={`relative flex items-center h-[68px] rounded-full pl-6 pr-2 ${GLASS} ${error === 'web' ? 'ring-2 ring-[#DC2626]/60' : ''}`}>
                <IconoWeb />
                <label htmlFor="empezar-web" className="sr-only">Tu web</label>
                <input
                  id="empezar-web"
                  data-testid="empezar-web"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="tutienda.com"
                  value={webTexto}
                  onChange={(e) => { setWebTexto(e.target.value); setUsada(false); if (error) setError(''); }}
                  aria-invalid={error === 'web'}
                  className="ml-3 min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-[#71717A]"
                />
                <button
                  type="submit"
                  data-testid="empezar-siguiente"
                  aria-label="Siguiente"
                  className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full text-white border border-white/50 shadow-[0_6px_18px_rgba(24,129,241,0.35),inset_0_1px_0_rgba(255,255,255,0.55)] backdrop-blur-md active:scale-95 transition-transform"
                  style={{ background: 'linear-gradient(160deg, rgba(24,129,241,0.92), rgba(73,211,248,0.85))' }}
                >
                  <Flecha />
                </button>
              </div>
            </form>
          ) : (
            <BotonesCanal
              marca={marca}
              web={web}
              origen="empezar"
              onHover={setPulpo}
              onElegido={confirmar}
            />
          )}
        </div>
        <div className="mt-4 min-h-[24px] text-center text-[14px]">
          {usada ? (
            <div data-testid="empezar-usada">
              <p className="font-semibold text-[#18181B]">Ya pediste tu prueba gratis</p>
              <p className="mt-1 text-[#52525B] leading-snug">
                La prueba es una por persona. Para seguir creando contenido con tu marca,{' '}
                <Link href="/#pricing" className="font-medium underline underline-offset-2">elegí un plan</Link>.
              </p>
            </div>
          ) : error ? (
            <p id="empezar-error" role="alert" className="text-[#B91C1C]">
              {error === 'ig' ? 'Escribí tu usuario de Instagram, por ejemplo: tumarca.'
                : error === 'ig_no' ? 'No encontramos ese Instagram: revisalo o tocá la flecha de nuevo.'
                : 'Escribí la dirección de tu web, la que ven tus clientes.'}
            </p>
          ) : marca ? (
            <>
            <p className="text-[#52525B] leading-snug">Así no te hacemos esperar 😊</p>
            <p className="mt-2 text-[13px] text-[#71717A]">
              <span data-testid="empezar-listo" className="font-medium text-[#18181B]">{marca}{web ? ` · ${web}` : ''}</span>
              {' · '}
              <button type="button" onClick={() => setMarca(null)} className="underline underline-offset-2">
                Cambiar
              </button>
            </p>
            </>
          ) : (
            <p className="text-[#52525B] leading-snug">Necesitamos tu Instagram y la web de tu tienda</p>
          )}
        </div>
      </div>
      )}
    </main>
  );
}
