'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { trackLandingView } from '@/lib/analytics';

/**
 * Medición propia de la landing (scroll, secciones, clics y tiempo) para el
 * dashboard de la experiencia. Ver `lib/analytics.ts`. No dibuja nada.
 */
export default function LandingAnalytics() {
  const pathname = usePathname();
  useEffect(() => {
    trackLandingView(pathname || '/');
  }, [pathname]);
  return null;
}
