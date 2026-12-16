'use client';

/**
 * El trial dentro de la caja del medio de «Cómo funciona» (Juan, 2026-12-10).
 *
 * Cuatro pasos en la misma caja, que crece para hacerles lugar:
 *   1. inicio  — el título y «Probar gratis».
 *   2. marca   — las dos barras de /empezar: Instagram y web de la tienda.
 *   3. canal   — Celular (WhatsApp) o Mail (Google).
 *   4. listo   — la confirmación.
 *   (usada     — esa conexión ya pidió la prueba para otra marca.)
 * Mientras hace la prueba el regalo espera: cada toque reinicia su contador.
 * El pulpo no se mueve: queda asomado arriba de la caja. La validación, los
 * links y la medición son los mismos de /empezar (Empezar.tsx).
 */
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { trackEvent } from '@/lib/pixel';
import { instagramExiste, pruebaUsada, trackLandingEvent } from '@/lib/analytics';
import { pausarRegalo } from '@/lib/giftDiscount';
import { BotonesCanal, Flecha, IconoInstagram, IconoWeb, leerInstagram, leerWeb } from '@/components/Empezar';

type Paso = 'inicio' | 'marca' | 'canal' | 'listo' | 'usada';

const BARRA =
  'relative flex items-center h-[52px] rounded-full bg-white/80 shadow-[0_4px_16px_rgba(13,21,34,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] border border-white/80';

/** `abierto`: arranca con los dos campos a la vista, sin el botón previo. */
export default function TrialInline({ titulo, sub, abierto = false }: { titulo: string; sub: string; abierto?: boolean }) {
  const [paso, setPaso] = useState<Paso>(abierto ? 'marca' : 'inicio');
  const [ig, setIg] = useState('');
  const [webTexto, setWebTexto] = useState('');
  const [marca, setMarca] = useState<string | null>(null);
  const [web, setWeb] = useState<string | null>(null);
  const [error, setError] = useState<'' | 'ig' | 'ig_no' | 'web'>('');
  // El @ que ya avisamos que no existe: si lo vuelve a mandar igual, pasa.
  const avisadoRef = useRef<string | null>(null);
  const [revisando, setRevisando] = useState(false);

  // Cada toque en la prueba reinicia el contador del regalo: no aparece
  // mientras la hace ni al toque de terminarla.
  useEffect(() => {
    // Con los campos abiertos de entrada, cuenta recién cuando la persona escribe.
    if (paso !== 'inicio' && !(abierto && paso === 'marca' && !ig && !webTexto)) pausarRegalo();
  }, [paso, ig, webTexto, abierto]);

  const siguiente = async (e: FormEvent) => {
    e.preventDefault();
    if (revisando) return;
    const m = leerInstagram(ig);
    const w = leerWeb(webTexto);
    if (!m) { setError('ig'); return; }
    if (!w) { setError('web'); return; }
    setError('');
    setRevisando(true);
    const [usada, existe] = await Promise.all([
      pruebaUsada(m),
      avisadoRef.current === m ? Promise.resolve(true) : instagramExiste(m),
    ]);
    setRevisando(false);
    if (!existe) { avisadoRef.current = m; setError('ig_no'); return; }
    setMarca(m);
    setWeb(w);
    trackLandingEvent('marca', { marca: m, web: w, texto: ig.trim().slice(0, 200), ...(usada ? { usada: true } : {}) });
    if (usada) { setPaso('usada'); return; }
    setPaso('canal');
    trackEvent('Lead', { content_name: 'empezar_marca', content_category: 'trial_intent' });
  };

  const elegido = () => window.setTimeout(() => setPaso('listo'), 400);

  if (paso === 'inicio') {
    return (
      <div className="flex flex-col items-center" data-testid="trial-inline-inicio">
        <h3 className="font-heading text-[22px] font-semibold leading-tight tracking-tight text-[#0D1522]">{titulo}</h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#0D1522]/55">{sub}</p>
        <button
          type="button"
          onClick={() => setPaso('marca')}
          data-testid="trial-inline-probar"
          className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-[#0D1522] px-6 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(13,21,34,0.22)] transition active:scale-95"
        >
          Probar gratis
        </button>
      </div>
    );
  }

  if (paso === 'marca') {
    return (
      <form onSubmit={siguiente} noValidate className="flex w-full flex-col gap-2.5" data-testid="trial-inline-marca">
        {!abierto && <p className="mb-1 text-[15px] font-semibold text-[#0D1522]">Probá Postty gratis con tu marca</p>}
        <div className={`${BARRA} px-4 ${error.startsWith('ig') ? 'ring-2 ring-[#DC2626]/60' : ''}`}>
          <IconoInstagram />
          <input
            aria-label="Tu Instagram"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="tuinstagram"
            value={ig}
            onChange={(e) => { setIg(e.target.value); if (error) setError(''); }}
            className="ml-2.5 min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-[#71717A]"
          />
        </div>
        <div className={`${BARRA} pl-4 pr-1.5 ${error === 'web' ? 'ring-2 ring-[#DC2626]/60' : ''}`}>
          <IconoWeb />
          <input
            aria-label="Tu web"
            inputMode="url"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="tutienda.com"
            value={webTexto}
            onChange={(e) => { setWebTexto(e.target.value); if (error) setError(''); }}
            className="ml-2.5 min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-[#71717A]"
          />
          <button
            type="submit"
            aria-label="Siguiente"
            disabled={revisando}
            className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full text-white active:scale-95 transition-transform"
            style={{ background: 'linear-gradient(160deg, rgba(24,129,241,0.92), rgba(73,211,248,0.85))' }}
          >
            <Flecha />
          </button>
        </div>
        {(!abierto || error) && <p className={`text-[12.5px] ${error ? 'text-[#B91C1C]' : 'text-[#52525B]'}`}>
          {error === 'ig' ? 'Escribí tu usuario de Instagram, por ejemplo: tumarca.'
            : error === 'ig_no' ? 'No encontramos ese Instagram: revisalo o tocá la flecha de nuevo.'
            : error === 'web' ? 'Escribí la dirección de tu web, la que ven tus clientes.'
            : 'Necesitamos tu Instagram y la web de tu tienda'}
        </p>}
      </form>
    );
  }

  if (paso === 'canal' && marca) {
    return (
      <div className="flex w-full flex-col" data-testid="trial-inline-canal">
        <p className="mb-3 text-[15px] font-semibold text-[#0D1522]">¿Dónde te enviamos los resultados?</p>
        <BotonesCanal marca={marca} web={web} origen="como_funciona" onElegido={elegido} compacto />
        <p className="mt-2.5 text-[12.5px] text-[#71717A]">
          {marca} · {web} ·{' '}
          <button type="button" onClick={() => setPaso('marca')} className="underline underline-offset-2">Cambiar</button>
        </p>
      </div>
    );
  }

  if (paso === 'usada') {
    return (
      <div className="flex flex-col items-center" data-testid="trial-inline-usada">
        <p className="text-[17px] font-semibold leading-snug text-[#0D1522]">Ya pediste tu prueba gratis</p>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#52525B]">
          La prueba es una por persona. Para seguir creando contenido con tu marca, elegí un plan.
        </p>
        <a
          href="#pricing"
          data-testid="trial-inline-ver-planes"
          className="mt-4 inline-flex h-11 items-center rounded-full bg-[#0D1522] px-6 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(13,21,34,0.22)] transition active:scale-95"
        >
          Ver planes
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center" data-testid="trial-inline-listo">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C7F000] shadow-[0_10px_30px_rgba(160,200,0,0.35)]">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#0D1522" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <p className="mt-3 text-[17px] font-semibold leading-snug text-[#0D1522]">¡Listo! Estamos armando tu contenido</p>
      <p className="mt-1 text-[13px] text-[#52525B]">Te lo mandamos en unos minutos.</p>
    </div>
  );
}
