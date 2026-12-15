import Link from "next/link";
import type { ReactNode } from "react";
import CtaPrueba from "./CtaPrueba";

/** Cabecera y pie de las guías. */
export default function Marco({ origen, children }: { origen: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col text-[#0D1522]">
      <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 rounded-full bg-white/75 py-2 pl-5 pr-2 shadow-[0_8px_32px_rgba(13,21,34,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-2xl backdrop-saturate-150">
          <Link href="/" className="font-heading text-lg font-extrabold tracking-[-0.08em]">Postty</Link>
          <nav className="flex items-center gap-5 text-sm font-medium text-[#0D1522]/75">
            <Link href="/recursos/" className="hidden transition hover:text-[#0D1522] sm:block">Guías</Link>
            <Link href="/#pricing" className="hidden transition hover:text-[#0D1522] sm:block">Precios</Link>
            <CtaPrueba origen={`${origen}_header`} className="!px-5 !py-2.5 !text-sm !shadow-none" />
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="px-4 pb-10 pt-16 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 border-t border-[#0D1522]/10 pt-6 text-sm text-[#0D1522]/55 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Postty · soporte@posttyai.com</span>
          <span className="flex gap-5">
            <Link href="/recursos/" className="hover:text-[#0D1522]">Guías</Link>
            <Link href="/privacy/" className="hover:text-[#0D1522]">Privacidad</Link>
            <Link href="/terms/" className="hover:text-[#0D1522]">Términos</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
