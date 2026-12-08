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
    <main className="min-h-[100dvh] bg-[#F7F7F8] text-[#18181B] flex flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-[440px]">
        <div className="flex items-center justify-center gap-2 mb-8">
          <img src="/mascot.png" alt="" width={44} height={44} className="h-11 w-11 object-contain" />
          <span className="text-[26px] font-bold tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Postty
          </span>
        </div>
        <div className="rounded-[24px] bg-white px-6 py-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.06)]">
          <h1 className="text-[26px] leading-[1.15] font-bold text-center text-balance">
            Probá Postty gratis con tu marca
          </h1>
          <p className="mt-3 text-center text-[15px] leading-relaxed text-[#52525B]">
            Dejanos tu tienda o tu Instagram y te armamos contenido con tus posteos reales.
          </p>

          {!marca ? (
            <form onSubmit={siguiente} className="mt-7" noValidate>
              <label htmlFor="empezar-marca" className="block text-[14px] font-semibold mb-2">
                Tu tienda o tu Instagram
              </label>
              <input
                id="empezar-marca"
                data-testid="empezar-marca"
                type="text"
                inputMode="url"
                autoComplete="url"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="tutienda.com o @tumarca"
                value={texto}
                onChange={(e) => {
                  setTexto(e.target.value);
                  if (error) setError(false);
                }}
                aria-invalid={error}
                aria-describedby={error ? 'empezar-error' : undefined}
                className={`w-full h-12 rounded-[14px] border px-4 text-[16px] outline-none transition-colors focus:border-[#18181B] ${
                  error ? 'border-[#DC2626]' : 'border-[#E4E4E7]'
                }`}
              />
              {error && (
                <p id="empezar-error" role="alert" className="mt-2 text-[14px] text-[#DC2626]">
                  Escribí una web (tutienda.com) o tu Instagram (@tumarca).
                </p>
              )}
              <button
                type="submit"
                data-testid="empezar-siguiente"
                className="mt-5 w-full h-12 rounded-[14px] bg-[#18181B] text-white text-[16px] font-semibold active:scale-[0.99] transition-transform"
              >
                Siguiente
              </button>
            </form>
          ) : (
            <div className="mt-7">
              <div className="flex items-center gap-3 rounded-[14px] bg-[#F4F4F5] px-4 h-12">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" fill="#16A34A" />
                  <path d="M7.5 12.5l3 3 6-6.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="flex-1 truncate text-[15px] font-medium" data-testid="empezar-listo">{marca}</span>
                <button
                  type="button"
                  onClick={() => setMarca(null)}
                  className="text-[14px] text-[#52525B] underline underline-offset-2 min-h-[44px]"
                >
                  Cambiar
                </button>
              </div>
              <a
                href={urlDeEntrada(marca)}
                data-testid="empezar-google"
                className="mt-5 flex w-full h-12 items-center justify-center gap-3 rounded-[14px] border border-[#E4E4E7] bg-white text-[16px] font-semibold hover:bg-[#FAFAFA]"
              >
                <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
                  <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
                  <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
                  <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 38.3 44 33 44 24c0-1.3-.1-2.4-.4-3.5z" />
                </svg>
                Iniciar sesión con Google
              </a>
              <p className="mt-4 text-center text-[13px] text-[#71717A]">
                Te mandamos los resultados por mail.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
