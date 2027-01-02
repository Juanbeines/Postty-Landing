import type { ReactNode, Ref } from "react";

/**
 * El badge inclinado del descuento, colgado de la esquina de la tarjeta. Lo usan
 * Basic de Emprendedor (cuando se gana el premio, con el cronómetro adentro) y
 * Basic de Empresa y Agencia (sin cronómetro: el porcentaje ocupa ese lugar y va
 * más grande). La tarjeta no puede tener overflow-hidden o lo corta.
 */
export function BadgeDescuento({ texto, ref, children }: { texto: string; ref?: Ref<HTMLDivElement>; children?: ReactNode }) {
  return (
    <div
      ref={ref}
      className="absolute -right-1 -top-5 z-20 flex rotate-12 flex-col items-center gap-[0.3rem] rounded-2xl px-[1.05rem] py-[0.62rem] leading-none shadow-[0_8px_26px_rgba(181,255,0,0.55)] sm:-right-3.5"
      style={{ background: "linear-gradient(135deg, #b5ff00, #eeff64)" }}
    >
      <span className={`whitespace-nowrap font-heading font-bold text-[#0D1522] ${children ? "text-[1.15rem]" : "py-1 text-[1.55rem]"}`}>{texto}</span>
      {children && (
        <>
          <span className="h-px w-full bg-[#0D1522]/15" aria-hidden="true" />
          <span className="text-[#0D1522]">{children}</span>
        </>
      )}
    </div>
  );
}
