"use client";

/**
 * El chat de Postty adentro del celular de «¿Cómo funciona?»: la misma caja de
 * la app, con el pulpito asomado. Se dicta solo (la onda se mueve y el pedido
 * se escribe), un puntero de vidrio va hasta enviar y, si nadie lo toca, se
 * envía solo. También sirve Enter.
 */
import { useEffect, useRef, useState } from "react";

export type FaseChat = "espera" | "graba" | "lista" | "enviado";
const MS_PALABRA = 172;
const ONDA = [0.35, 0.7, 0.45, 1, 0.6, 0.85, 0.4, 0.95, 0.55, 0.75, 0.38, 0.9, 0.5, 0.8, 0.42, 0.66, 0.48, 0.72];

function Trazo({ d, t = 18, g = 2 }: { d: string[]; t?: number; g?: number }) {
  return <svg width={t} height={t} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={g} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d.map((p) => <path key={p} d={p} />)}</svg>;
}
const Pulpo = ({ ancho, alto }: { ancho: number; alto: number }) => (
  <div className="pointer-events-none absolute left-1/2 z-0 -translate-x-1/2 overflow-hidden" style={{ top: -alto, height: alto, width: ancho }} aria-hidden="true">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/mascot-360.webp" alt="" width={ancho} height={ancho} className="max-w-none" />
  </div>
);
export { Pulpo };

export default function ComoFuncionaChat({ fase, setFase, alEnviar, c }: {
  fase: FaseChat; setFase: (f: FaseChat) => void; alEnviar: (solo: boolean) => void;
  c: { vacio: string; pedido: string; enviar: string; listo: string; aviso: string };
}) {
  const palabras = c.pedido.split(" ");
  const [n_, setN] = useState(0);
  const [ms_, setMs] = useState(0);
  const n = fase === "espera" ? 0 : n_, ms = fase === "espera" ? 0 : ms_;
  const enviar = useRef(alEnviar);
  useEffect(() => { enviar.current = alEnviar; });

  useEffect(() => {
    if (fase !== "graba") return;
    const t0 = performance.now();
    const id = window.setInterval(() => {
      const t = performance.now() - t0, k = Math.min(palabras.length, Math.floor((t - 650) / MS_PALABRA) + 1);
      setMs(t); setN(Math.max(0, k));
      if (t > 650 + palabras.length * MS_PALABRA + 350) { window.clearInterval(id); setN(palabras.length); setFase("lista"); }
    }, 80);
    return () => window.clearInterval(id);
  }, [fase, palabras.length, setFase]);
  // El puntero llega, espera un toque y, si nadie apretó, aprieta él.
  useEffect(() => {
    if (fase !== "lista") return;
    const id = window.setTimeout(() => enviar.current(true), 2100);
    return () => window.clearTimeout(id);
  }, [fase]);

  const graba = fase === "graba" || fase === "lista", enviado = fase === "enviado", prendidas = fase === "graba" ? Math.min(18, 2 + Math.floor(ms / 230)) : 18;
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[54px] bg-[#F7F7F8] text-[#0D1522]">
      {enviado && (
        <div className="absolute inset-x-5 top-[84px] flex flex-col gap-3">
          <p className="burbuja ml-auto w-fit max-w-[86%] rounded-[24px] rounded-br-lg bg-white px-5 py-3.5 text-[19px] leading-snug shadow-[0_6px_22px_rgba(13,21,34,0.07)]">{c.pedido}</p>
          <div className="burbuja mt-3 flex gap-3 px-1" style={{ animationDelay: "0.6s" }}>
            <span className="mt-[2px] flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-full bg-[#D6F951]"><Trazo d={["m5.5 12.5 4.5 4.5 8.5-9.5"]} t={17} g={2.8} /></span>
            <p className="text-[19px] leading-[1.42]">{c.listo}</p>
          </div>
          <p className="burbuja pl-[41px] pr-1 text-[19px] leading-[1.42]" style={{ animationDelay: "1.5s" }}>{c.aviso}</p>
        </div>
      )}
      <div className="absolute inset-x-4 transition-[top] duration-700 ease-out" style={{ top: enviado ? 676 : 338 }}>
        <Pulpo ancho={172} alto={76} />
        <div className={`relative z-10 rounded-[30px] bg-white px-4 shadow-[0_14px_44px_rgba(13,21,34,0.09)] ${enviado ? "py-2.5" : "pb-3.5 pt-5"}`}>
          {/* Enviado el pedido, la caja se achica a un renglón. */}
          <p className={`min-h-[86px] px-1.5 text-[21px] leading-[1.36] ${enviado ? "hidden" : ""} ${n ? "" : "text-[#9CA3AF]"}`}>
            {n ? palabras.slice(0, n).join(" ") : c.vacio}
            {fase === "graba" && <span className="ml-0.5 inline-block h-[22px] w-[2px] translate-y-[4px] animate-pulse bg-[#1881F1]" />}
          </p>
          <div className={`flex items-center gap-2.5 ${enviado ? "" : "mt-2"}`}>
            {graba ? (
              <>
                <span className="flex h-9 w-7 items-center justify-center text-[#4B5563]"><Trazo d={["M18 6 6 18M6 6l12 12"]} t={19} /></span>
                <span className="h-[9px] w-[9px] shrink-0 rounded-full bg-[#D6F951]" />
                <span className="flex h-8 flex-1 items-center gap-[3.5px]">
                  {ONDA.map((h, i) => <span key={i} className={`w-[3.5px] rounded-full ${i < prendidas ? "bg-[#1881F1]" : "bg-[#D0D5DD]"} ${i < prendidas && fase === "graba" ? "onda" : ""}`} style={{ height: i < prendidas ? `${h * 100}%` : "18%", animationDelay: `${-i * 0.13}s` }} />)}
                </span>
                <span className="text-[14px] tabular-nums text-[#6B7280]">00:{String(Math.floor(ms / 1000)).padStart(2, "0")}</span>
              </>
            ) : (
              <>
                <span className="flex h-10 w-9 items-center justify-center text-[#4B5563]"><Trazo d={["m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"]} t={21} g={1.7} /></span>
                <span className="flex-1" />
                <span className="flex h-10 w-9 items-center justify-center text-[#4B5563]"><Trazo d={["M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0z", "M5 10v1a7 7 0 0 0 14 0v-1", "M12 18v4"]} t={21} g={1.7} /></span>
              </>
            )}
            <span className="relative">
                            <button type="button" onClick={() => alEnviar(false)} disabled={!graba || !n} aria-label={c.enviar} className={`boton-azul relative flex h-[52px] w-[52px] items-center justify-center rounded-full text-white transition active:scale-90 disabled:opacity-40 ${fase === "lista" ? "se-menea" : ""}`}>
                <Trazo d={["M12 19V5", "m5 12 7-7 7 7"]} t={23} g={2.2} />
              </button>
              {/* El puntero de vidrio: muestra dónde tocar. */}
              <span className={`puntero-vidrio ${fase === "lista" ? "puntero-llega" : ""}`} aria-hidden="true">
                <svg width="58" height="62" viewBox="0 0 58 62" fill="none">
                  <defs><linearGradient id="cf-punt" x1="6" y1="4" x2="44" y2="54" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" stopOpacity=".95" /><stop offset=".5" stopColor="#CFEBFF" stopOpacity=".5" /><stop offset="1" stopColor="#fff" stopOpacity=".8" /></linearGradient></defs>
                  <path d="M9.6 5.4c-2.6-1.2-5.2 1.3-4.1 4l16.6 41.2c1.2 3 5.6 2.8 6.5-.3l4.6-15.2c.4-1.2 1.3-2.2 2.5-2.6l14.7-5.2c3-1.1 3.1-5.3.2-6.6z" fill="url(#cf-punt)" stroke="#fff" strokeWidth="2" />
                </svg>
              </span>
            </span>
          </div>
        </div>
      </div>
      <span className="absolute bottom-[9px] left-1/2 h-[5px] w-[128px] -translate-x-1/2 rounded-full bg-[#0D1522]/85" />
    </div>
  );
}
