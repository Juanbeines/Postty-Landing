/** Una luz finita que recorre el borde de un botón. Las puntas se apagan de a
    poco (tres trazos, uno adentro del otro), así no se ve dónde empieza ni
    dónde termina. El botón tiene que ser `relative`. */
export default function LuzBorde() {
  return (
    <span aria-hidden="true" className="luz-borde pointer-events-none absolute inset-0"><svg className="h-full w-full overflow-visible" fill="none">
      {[22, 16, 10, 5].map((largo) => (
        <rect key={largo} x="0.9" y="0.9" pathLength={100} style={{ strokeDasharray: `${largo} ${100 - largo}`, ["--c" as string]: largo / 2 }} />
      ))}
    </svg></span>
  );
}
