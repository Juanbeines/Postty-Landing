"use client";

/**
 * ComoFunciona — "¿Cómo funciona?" contado con una cámara que se mueve.
 *
 * La sección mide varias pantallas y su escenario es sticky: la página se
 * queda quieta y el scroll lleva la cámara por cuatro fotos de UNA misma
 * escena, tomadas desde cuatro ángulos. Cada foto tiene su mapa de
 * profundidad (`-p.webp`, claro = cerca); el shader corre más lo cercano que
 * lo lejano, así cada plano se mueve como una toma real y no como una foto
 * que se desliza. Entre un ángulo y otro la cámara acelera, desenfoca en la
 * dirección del viaje y lo cercano cambia antes que el fondo.
 *
 * Los textos son HTML (buscadores y lectores de pantalla los leen) y viajan
 * en la misma dirección que la cámara. Todo se escribe directo en el DOM
 * desde un solo requestAnimationFrame, que corre sólo con la sección a la
 * vista. Sin WebGL2, las mismas fotos se funden con opacidad; con «reducir
 * movimiento», la cámara no se mueve y sólo cambian foto y texto.
 *
 * Las fotos (y sus versiones `-m` para celular) están en /public/como-funciona.
 */

import { useEffect, useRef, useState } from "react";
import { useCopy } from "@/i18n/locale";

const COPY = {
  es: {
    titulo: ["¿Cómo", "funciona?"],
    hint: "Seguí bajando",
    pasos: [
      { t: ["Conectás", "tu marca"], s: "Sumás tu Instagram o tu tienda. Postty aprende tus colores, tu tono y tus productos." },
      { t: ["Postty", "crea"], s: "Posts, videos y anuncios listos para usar, con el estilo de tu marca." },
      { t: ["Vos", "aprobás"], s: "Se publica en tus redes y en Meta cuando decís que sí. Después, Postty mira qué rinde y te propone cómo mejorarlo." },
    ],
  },
  en: {
    titulo: ["How does", "it work?"],
    hint: "Keep scrolling",
    pasos: [
      { t: ["Connect", "your brand"], s: "Add your Instagram or your store. Postty learns your colors, your tone and your products." },
      { t: ["Postty", "creates"], s: "Posts, videos and ads ready to use, in your brand's style." },
      { t: ["You", "approve"], s: "It goes live on your socials and on Meta when you say yes. Then Postty checks what performs and suggests how to improve it." },
    ],
  },
};

const N = 4;
/** De qué lado va el texto en cada toma (el lado vacío de la foto). */
const LADO = ["der", "izq", "der", "izq"] as const;
/** Hacia dónde viaja la cámara en cada uno de los tres cambios de ángulo. */
const VIAJE: [number, number][] = [[1, 0.12], [-1, -0.1], [1, 0.16]];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (a: number, b: number, v: number) => {
  const x = clamp((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};

const VERT = `#version 300 es
in vec2 p; out vec2 v;
void main(){ v = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;

/* Cada toma se muestrea corriendo el punto según su profundidad. Tres vueltas
   de la misma cuenta alcanzan para que el borde de lo cercano quede limpio. */
const FRAG = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform sampler2D A, B, PA, PB;
uniform vec2 caja, foto, camA, camB, dir;
uniform float zA, zB, k, vel, lado;
vec2 cubrir(vec2 u, float z){
  float rc = caja.x/caja.y, rf = foto.x/foto.y;
  vec2 e = rc > rf ? vec2(1., rf/rc) : vec2(rc/rf, 1.);
  return (u-.5)*e/z+.5;
}
vec2 relieve(sampler2D P, vec2 u, vec2 c){
  vec2 q = u;
  for(int i=0;i<3;i++) q = u + c*(texture(P, vec2(q.x,q.y)).r-.35);
  return clamp(q, .002, .998);
}
vec3 toma(sampler2D T, sampler2D P, vec2 u, vec2 c){ return texture(T, relieve(P,u,c)).rgb; }
void main(){
  vec2 uv = vec2(v.x, 1.-v.y);
  vec2 ua = cubrir(uv, zA), ub = cubrir(uv, zB);
  float pa = texture(PA, relieve(PA,ua,camA)).r;
  float m = smoothstep(0., 1., clamp(k*1.7 - (1.-pa)*.7, 0., 1.));
  vec3 col = vec3(0.);
  if (vel < .004) {
    if (m < .999) col += toma(A,PA,ua,camA)*(1.-m);
    if (m > .001) col += toma(B,PB,ub,camB)*m;
  } else {
    float r = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453);
    for(int i=0;i<10;i++){
      vec2 d = dir*vel*((float(i)+r)/10.-.5);
      col += mix(toma(A,PA,ua+d,camA), toma(B,PB,ub+d,camB), m);
    }
    col /= 10.;
  }
  /* Sombra del lado del texto (abajo en celular), para que siempre se lea. */
  float s = caja.x > caja.y
    ? smoothstep(.62, .05, lado > 0. ? 1.-uv.x : uv.x)*.62
    : smoothstep(.42, .95, uv.y)*.86;
  col = mix(col, vec3(.02,.04,.09), s);
  col = mix(col, vec3(.02,.04,.09), smoothstep(.22,0.,uv.y)*.35);
  o = vec4(col, 1.);
}`;

function cargar(src: string) {
  return new Promise<HTMLImageElement>((ok, mal) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = mal;
    i.src = src;
  });
}

export default function ComoFunciona() {
  const c = useCopy(COPY);
  const seccion = useRef<HTMLElement>(null);
  const escena = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const fondos = useRef<HTMLDivElement>(null);
  const textos = useRef<(HTMLDivElement | null)[]>([]);
  const barras = useRef<(HTMLSpanElement | null)[]>([]);
  const [sinGL, setSinGL] = useState(false);

  useEffect(() => {
    const sec = seccion.current, esc = escena.current, cv = lienzo.current;
    if (!sec || !esc || !cv) return;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const raiz = document.documentElement;
    let raf = 0, vivo = true, visible = false, pidio = false;
    let pos = -1; // posición suavizada de la cámara, 0 … N-1
    let mx = 0, my = 0, px = 0, py = 0;
    let pintar: ((f: number) => void) | null = null;
    let liberar = () => {};

    async function preparar() {
      if (pidio || !cv) return;
      pidio = true;
      const gl = cv.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
      if (!gl) { setSinGL(true); return; }
      const suf = innerWidth < innerHeight ? "-m" : "";
      const prof = suf ? "-mp" : "-p";
      let imgs: HTMLImageElement[];
      try {
        imgs = await Promise.all(Array.from({ length: N }, (_, i) => [
          cargar(`/como-funciona/${i}${suf}.webp`), cargar(`/como-funciona/${i}${prof}.webp`),
        ]).flat());
      } catch { setSinGL(true); return; }
      if (!vivo) return;
      const prog = gl.createProgram()!;
      for (const [tipo, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
        const sh = gl.createShader(tipo)!;
        gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh);
      }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        console.warn("[como-funciona]", gl.getProgramInfoLog(prog));
        setSinGL(true); return;
      }
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const lp = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
      const tex = imgs.map((im) => {
        const t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        return t;
      });
      const u = Object.fromEntries(["A", "B", "PA", "PB", "caja", "foto", "camA", "camB", "dir", "zA", "zB", "k", "vel", "lado"]
        .map((n) => [n, gl.getUniformLocation(prog, n)]));
      ["A", "PA", "B", "PB"].forEach((n, i) => gl.uniform1i(u[n], i));
      gl.uniform2f(u.foto, imgs[0].width, imgs[0].height);
      const perdido = (e: Event) => { e.preventDefault(); pintar = null; setSinGL(true); };
      cv.addEventListener("webglcontextlost", perdido);

      pintar = (f) => {
        const dpr = Math.min(devicePixelRatio || 1, 1.75);
        const w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        gl.viewport(0, 0, w, h);
        const i = Math.min(N - 2, Math.floor(f)), t = f - i;
        const d = VIAJE[i], mov = quieto ? 0 : 1;
        const k = quieto ? suave(0.4, 0.6, t) : suave(0.34, 0.66, t);
        const pico = Math.sin(Math.PI * clamp((t - 0.22) / 0.56)) ** 2 * mov;
        // La toma que se va avanza hacia `d`; la que llega entra desde atrás.
        const ida = (t * 0.035 + suave(0.1, 0.8, t) * 0.11) * mov;
        const vuelta = ((t - 1) * 0.035 - (1 - suave(0.2, 0.9, t)) * 0.11) * mov;
        gl.uniform2f(u.caja, w, h);
        gl.uniform2f(u.camA, d[0] * ida + px, d[1] * ida + py);
        gl.uniform2f(u.camB, d[0] * vuelta + px, d[1] * vuelta + py);
        gl.uniform1f(u.zA, 1.06 + mov * (0.02 * t + 0.34 * suave(0.2, 0.8, t)));
        gl.uniform1f(u.zB, 1.06 + mov * 0.22 * (1 - suave(0.25, 0.95, t)));
        gl.uniform2f(u.dir, d[0], d[1]);
        gl.uniform1f(u.vel, pico * 0.045);
        gl.uniform1f(u.k, k);
        const l = (n: number) => (LADO[n] === "der" ? 1 : -1);
        gl.uniform1f(u.lado, k < 0.5 ? l(i) : l(i + 1));
        [i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 3].forEach((n, s) => {
          gl.activeTexture(gl.TEXTURE0 + s); gl.bindTexture(gl.TEXTURE_2D, tex[n]);
        });
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        cv.style.opacity = "1";
      };
      liberar = () => {
        cv.removeEventListener("webglcontextlost", perdido);
        tex.forEach((t) => gl.deleteTexture(t)); gl.deleteProgram(prog);
      };
    }

    const cuadro = () => {
      raf = 0;
      const r = sec.getBoundingClientRect(), alto = esc.offsetHeight;
      // El 8% final del recorrido queda quieto: tiempo para leer el último paso.
      const meta = clamp(-r.top / Math.max(1, (r.height - alto) * 0.92)) * (N - 1);
      pos = pos < 0 || quieto ? meta : pos + (meta - pos) * 0.11;
      if (Math.abs(meta - pos) < 0.0004) pos = meta;
      px += (mx - px) * 0.06; py += (my - py) * 0.06;

      // La foto entra como una placa redondeada y se abre hasta llenar la pantalla.
      const entra = clamp(1 - r.top / alto), sale = clamp(r.bottom / alto);
      const abre = quieto ? 1 : suave(0.25, 1, Math.min(entra, sale));
      const m = (1 - abre) * 5;
      esc.style.clipPath = abre >= 1 ? "none" : `inset(${m}% ${m * 0.8}% ${m}% ${m * 0.8}% round ${Math.round((1 - abre) * 44)}px)`;

      // La cabecera pasa a claro mientras está sobre la foto.
      raiz.toggleAttribute("data-oscuro", r.top < 40 && r.bottom > 40);

      pintar?.(pos);
      if (fondos.current) Array.from(fondos.current.children).forEach((el, i) => {
        (el as HTMLElement).style.opacity = String(i === 0 ? 1 : suave(i - 0.7, i - 0.3, pos));
      });

      const ancho = esc.offsetWidth >= 768;
      textos.current.forEach((el, i) => {
        if (!el) return;
        const t = pos - i, a = Math.abs(t);
        const o = 1 - suave(0.2, 0.42, a);
        el.style.opacity = o.toFixed(3);
        el.style.visibility = o < 0.01 ? "hidden" : "visible";
        if (quieto) return;
        const s = LADO[i] === "der" ? 1 : -1;
        const d = VIAJE[clamp(t >= 0 ? i : i - 1, 0, N - 2)][0];
        const g = ancho ? -s * 17 + t * d * 60 : t * d * 40;
        el.style.transform = `translate3d(${(-t * d * (ancho ? 46 : 60)).toFixed(2)}%, ${(-py * 300).toFixed(1)}px, ${(t * 520).toFixed(0)}px) rotateY(${(g + px * 160).toFixed(2)}deg)`;
        el.style.filter = a > 0.12 ? `blur(${((a - 0.12) * 26).toFixed(1)}px)` : "none";
      });
      barras.current.forEach((el, i) => {
        if (el) el.style.transform = `scaleX(${clamp(pos - i).toFixed(3)})`;
      });
      if (visible) raf = requestAnimationFrame(cuadro);
    };
    const andar = () => { if (!raf) raf = requestAnimationFrame(cuadro); };

    const cerca = new IntersectionObserver(([e]) => { if (e.isIntersecting) preparar(); }, { rootMargin: "150% 0px" });
    const ver = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) andar(); else raiz.removeAttribute("data-oscuro");
    });
    cerca.observe(sec); ver.observe(sec);

    const mouse = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || quieto) return;
      mx = (e.clientX / innerWidth - 0.5) * 0.026; my = (e.clientY / innerHeight - 0.5) * 0.016;
    };
    addEventListener("pointermove", mouse, { passive: true });
    return () => {
      vivo = false; visible = false;
      cancelAnimationFrame(raf); cerca.disconnect(); ver.disconnect();
      removeEventListener("pointermove", mouse);
      raiz.removeAttribute("data-oscuro");
      liberar();
    };
  }, []);

  const titulo = "font-heading block font-extrabold leading-none tracking-[-0.045em] text-white";
  const halo = { textShadow: "0 0 1px rgba(255,255,255,.9), 0 0 26px rgba(73,211,248,.45), 0 0 80px rgba(24,129,241,.45)" };

  const sombra = { textShadow: "0 1px 2px rgba(5,10,23,.8), 0 0 18px rgba(5,10,23,.9)" };

  return (
    <section ref={seccion} id="como-funciona" className="relative h-[430svh]">
      <div ref={escena} className="sticky top-0 h-[100svh] overflow-hidden bg-[#0B1424]">
        {/* La primera foto está siempre abajo, hasta que arranca el lienzo. */}
        <div ref={fondos} className="absolute inset-0" aria-hidden="true">
          {Array.from({ length: sinGL ? N : 1 }, (_, i) => (
            <picture key={i} className="absolute inset-0">
              <source media="(orientation: portrait)" srcSet={`/como-funciona/${i}-m.webp`} />
              <img src={`/como-funciona/${i}.webp`} alt="" loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute inset-0 bg-[#050A17]/45" />
            </picture>
          ))}
        </div>
        <canvas ref={lienzo} aria-hidden="true" className="absolute inset-0 h-full w-full" style={{ opacity: 0, transition: "opacity .5s" }} />

        <div className="absolute inset-0 [perspective:1100px]">
          {Array.from({ length: N }, (_, i) => {
            const paso = i ? c.pasos[i - 1] : null;
            const lineas = paso ? paso.t : c.titulo;
            const T = paso ? "h3" : "h2";
            return (
              <div
                key={i}
                className={`absolute inset-x-6 bottom-[13svh] flex items-end md:inset-y-0 md:items-center ${
                  LADO[i] === "der" ? "md:left-[58%] md:right-[2%]" : "md:left-[6%] md:right-[49%]"
                }`}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  ref={(el) => { textos.current[i] = el; }}
                  className="w-full will-change-transform"
                  style={{ opacity: i ? 0 : 1 }}
                >
                  {paso && (
                    <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#D6F951] font-heading text-lg font-bold text-[#0D1522] md:mb-6 md:h-12 md:w-12 md:text-xl">
                      {i}
                    </span>
                  )}
                  <T className={titulo} style={halo}>
                    {lineas.map((l) => (
                      <span key={l} className="block whitespace-nowrap text-[clamp(3.1rem,15.5vw,5.4rem)] md:text-[clamp(4rem,min(7.4vw,14svh),8.5rem)]">
                        {l}{" "}
                      </span>
                    ))}
                  </T>
                  {paso && (
                    <p className="mt-5 max-w-[27rem] text-pretty text-base font-medium leading-relaxed text-white md:mt-7 md:text-xl" style={sombra}>
                      {paso.s}
                    </p>
                  )}
                  {!paso && (
                    <p className="mt-6 flex items-center gap-2 text-sm font-medium text-white/90 md:text-base" style={sombra}>
                      {c.hint}
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="motion-safe:animate-bounce">
                        <path d="M12 5v14m0 0 7-7m-7 7-7-7" />
                      </svg>
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="absolute bottom-7 left-6 flex gap-2 md:bottom-9 md:left-1/2 md:-translate-x-1/2" aria-hidden="true">
          {c.pasos.map((p, i) => (
            <span key={p.t[0]} className="h-1 w-12 overflow-hidden rounded-full bg-white/25 md:w-16">
              <span ref={(el) => { barras.current[i] = el; }} className="block h-full origin-left rounded-full bg-[#D6F951]" style={{ transform: "scaleX(0)" }} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
