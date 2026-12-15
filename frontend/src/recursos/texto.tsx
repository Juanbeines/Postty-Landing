import type { ReactNode } from "react";

/** **negrita**, *cursiva* y [texto](url). Nada más. */
export function inline(texto: string): ReactNode[] {
  return texto.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean).map((parte, i) => {
    if (parte.startsWith("**")) return <strong key={i} className="font-semibold text-[#0D1522]">{parte.slice(2, -2)}</strong>;
    if (parte.startsWith("*")) return <em key={i}>{parte.slice(1, -1)}</em>;
    const link = parte.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const externo = link[2].startsWith("http");
      return (
        <a key={i} href={link[2]} className="text-[#0B63D6] underline decoration-[#0B63D6]/30 underline-offset-4 hover:decoration-[#0B63D6]"
          {...(externo ? { target: "_blank", rel: "noopener" } : {})}>
          {link[1]}
        </a>
      );
    }
    return parte;
  });
}

/** El mismo texto sin marcas, para los datos estructurados y llms.txt. */
export const plano = (t: string) =>
  t.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\*([^*]+)\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
