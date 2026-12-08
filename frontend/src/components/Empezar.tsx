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
import { useState, type FormEvent } from 'react';
import { appendFbclidToUrl, trackEvent } from '@/lib/pixel';
import { appendTtclidToUrl } from '@/lib/tiktok';
import StudioBackdrop from '@/components/StudioBackdrop';

const APP_URL = 'https://app.posttyai.com/';
const HANDLE = /^[A-Za-z0-9._]{1,30}$/;
const HOST = /^(?=.{4,253}$)([a-z0-9-]{1,63}\.)+[a-z]{2,24}$/;

export function leerMarca(raw: string): string | null {
  const t = raw.trim();
  if (!t || t.length > 200 || /\s/.test(t)) return null;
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

export function urlDeEntrada(marca: string): string {
  const u = new URL(APP_URL);
  u.searchParams.set('flow', 'anuncio');
  u.searchParams.set('marca', marca);
  return appendTtclidToUrl(appendFbclidToUrl(u.toString()));
}

const GLASS =
  'border border-white/70 bg-white/45 backdrop-blur-xl shadow-[0_10px_40px_rgba(16,24,40,0.12),inset_0_1px_0_rgba(255,255,255,0.8)]';

function Flecha() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LogoGoogle() {
  return (
    <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 38.3 44 33 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export default function Empezar() {
  const [texto, setTexto] = useState('');
  const [marca, setMarca] = useState<string | null>(null);
  const [error, setError] = useState(false);

  const siguiente = (e: FormEvent) => {
    e.preventDefault();
    const m = leerMarca(texto);
    if (!m) {
      setError(true);
      return;
    }
    setError(false);
    setMarca(m);
    trackEvent('Lead', { content_name: 'empezar_marca', content_category: 'trial_intent' });
  };

  return (
    <main className="relative min-h-[100dvh] text-[#18181B] flex flex-col items-center justify-center px-5 py-16">
      <StudioBackdrop />
      {/* El logo de la landing: la palabra Postty en su pastilla glass. */}
      <a
        href="/"
        className="absolute top-5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white/10 px-5 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.4)] backdrop-blur-2xl backdrop-saturate-150"
      >
        <span className="font-heading text-[22px] font-extrabold tracking-[-0.08em] text-[#0D1522]">Postty</span>
      </a>
      <div className="relative z-10 w-full max-w-[560px]">
        <h1 className="mb-24 text-center text-[30px] sm:text-[38px] leading-[1.08] font-bold tracking-tight text-balance">
          Probá Postty gratis con tu marca
        </h1>
        <div className="relative">
          {/* El pulpo asomado sobre la barra, como en el chat de la app. */}
          <div className="pointer-events-none absolute left-1/2 -top-[76px] h-[76px] -translate-x-1/2 overflow-hidden">
            <img src="/mascot.png" alt="" width={172} height={172} className="h-[172px] w-[172px] object-contain" />
          </div>
          {!marca ? (
            <form onSubmit={siguiente} noValidate className={`relative flex items-center h-[68px] rounded-full pl-6 pr-2 ${GLASS} ${error ? 'ring-2 ring-[#DC2626]/60' : ''}`}>
              <label htmlFor="empezar-marca" className="sr-only">Tu tienda o tu Instagram</label>
              <input
                id="empezar-marca"
                data-testid="empezar-marca"
                type="text"
                inputMode="url"
                autoComplete="url"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="@mitienda o mitienda.com"
                value={texto}
                onChange={(e) => {
                  setTexto(e.target.value);
                  if (error) setError(false);
                }}
                aria-invalid={error}
                aria-describedby={error ? 'empezar-error' : undefined}
                className="min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-[#71717A]"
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
            </form>
          ) : (
            <a
              href={urlDeEntrada(marca)}
              data-testid="empezar-google"
              className={`relative flex items-center justify-center gap-3 h-[68px] rounded-full text-[17px] font-semibold ${GLASS}`}
            >
              <LogoGoogle />
              Iniciar sesión con Google
            </a>
          )}
        </div>
        <div className="mt-4 min-h-[24px] text-center text-[14px]">
          {error ? (
            <p id="empezar-error" role="alert" className="text-[#B91C1C]">
              Escribí tu Instagram (@mitienda) o tu web (mitienda.com).
            </p>
          ) : marca ? (
            <>
            <p className="text-[#52525B] leading-snug">Te enviamos los resultados<br />por mail así no te hacemos esperar.</p>
            <p className="mt-2 text-[13px] text-[#71717A]">
              <span data-testid="empezar-listo" className="font-medium text-[#18181B]">{marca}</span>
              {' · '}
              <button type="button" onClick={() => setMarca(null)} className="underline underline-offset-2">
                Cambiar
              </button>
            </p>
            </>
          ) : (
            <p className="text-[#52525B] leading-snug">Poné tu cuenta de Instagram<br />o la URL de tu tienda e-commerce</p>
          )}
        </div>
      </div>
    </main>
  );
}
