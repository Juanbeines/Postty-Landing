/**
 * BotonPostty — el botón principal: negro, con la flecha sobre una chapa
 * chartreuse que lo llena entero al pasar el mouse (estilos en globals.css).
 * El evento del pixel lo pone quien lo usa: acá no se arma ninguno.
 */
import type { ReactNode } from "react";

export default function BotonPostty({ href, onClick, className = "", nueva = false, children }: { href: string; onClick?: () => void; className?: string; /** Abre en otra pestaña. */ nueva?: boolean; children: ReactNode }) {
  return (
    <a href={href} onClick={onClick} {...(nueva ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`boton-postty ${className}`}>
      <span aria-hidden="true" className="chapa" />
      <span aria-hidden="true" className="flecha">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
      </span>
      <span className="texto">{children}</span>
    </a>
  );
}
