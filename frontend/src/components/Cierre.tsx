"use client";

/**
 * Cierre — la última pantalla: «¿Listo para recuperar tu libertad?».
 *
 * Arriba y abajo corren sin parar las piezas reales, como una cinta que sube:
 * se alejan por el piso, se desvanecen al llegar al centro y vuelven por el
 * techo. En el centro quedan solos la frase y el botón. Los costados pasan por un
 * vidrio grueso: doblan la imagen, la desenfocan y separan los colores.
 *
 * Es UN rectángulo con un shader (WebGL2, sin librerías): las piezas van en un
 * arreglo de texturas y cada punto calcula qué ve. Sólo dibuja a la vista.
 */

import { useEffect, useRef } from "react";
import BotonPostty from "@/components/BotonPostty";
import { useCopy } from "@/i18n/locale";
import { EMPEZAR_URL, trackEvent } from "@/lib/pixel";

const COPY = {
  es: { a: "¿Listo para recuperar", b: "tu libertad?", sub: "De las redes y del marketing se ocupa Postty.", cta: "Empezar gratis" },
  en: { a: "Ready to get", b: "your freedom back?", sub: "Postty takes care of your socials and your marketing.", cta: "Start free" },
};

const PIEZAS = 12, ANCHO = 360, ALTO = 640;

const VERT = `#version 300 es
in vec2 p; out vec2 n; void main(){ n = p; gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `#version 300 es
precision highp float; precision highp sampler2DArray;
in vec2 n; out vec4 sale; uniform sampler2DArray piezas; uniform vec2 res; uniform float t;
const float MARGEN = .035, FUGA = .1;
/* Qué hay en el punto (u, v) del plano: filas de dos y de tres piezas, trabadas. */
vec4 plano(vec2 q, float lado, vec2 dx, vec2 dy, float borroso){
  float fila = floor(q.y), impar = mod(fila, 2.), x = q.x + (impar > .5 ? .5 : 0.), col = floor(x);
  vec2 c = vec2(x - col, q.y - fila), m = vec2(MARGEN, MARGEN*.62), d = min(c - m, 1. - m - c);
  float cual = mod(col*5. + fila*7. + (lado > 0. ? 4. : 0.) + 240., float(${PIEZAS}));
  vec2 uv = (c - m)/(1. - 2.*m); uv.y = lado > 0. ? uv.y : 1. - uv.y;
  float g = exp2(borroso); vec3 foto = textureGrad(piezas, vec3(clamp(uv, 0., 1.), cual), dx*g, dy*g).rgb;
  vec2 f = vec2(fwidth(q.x), fwidth(q.y))*(1. + borroso*2.) + .002; float dentro = smoothstep(-f.x, f.x, d.x)*smoothstep(-f.y, f.y, d.y);
  return vec4(mix(vec3(.925, .93, .945), foto, dentro), dentro);
}
void main(){
  float asp = res.x/res.y, lado = sign(n.y), d = abs(n.y), prof = 1./max(.02, d - FUGA);
  float chica = smoothstep(1.4, .7, asp), tope = mix(1.5, 1.02, chica);        // medio ancho del plano, en piezas
  float x = n.x*prof*(1. - FUGA), u = x*tope, k = abs(x);                      // k = 1 en el canto del plano
  /* El vidrio: hacia el canto la imagen se comprime, se desenfoca y se abre en colores. */
  float v = smoothstep(.5, 1., k), lente = v*v*.34, orilla = smoothstep(.1, 0., 1. - d);
  float largo = mix(.62, .5, chica); vec2 q = vec2(u - sign(x)*lente*tope, prof*largo - lado*t + lente*.5 - orilla*orilla*.05);
  vec2 dx = dFdx(vec2(u, prof*largo)), dy = dFdy(vec2(u, prof*largo)); dx.y *= -lado; dy.y *= -lado;
  float b = v*3.2, abre = (v*v*.05 + orilla*orilla*.012); vec2 corre = vec2(sign(x)*abre, abre*.5);
  /* El verde queda a mitad de camino: los bordes salen anaranjados y celestes, nunca violetas. */
  vec4 A = plano(q + corre, lado, dx, dy, b), C = plano(q - corre, lado, dx, dy, b); vec3 c = vec3(A.r, mix(A.g, C.g, .62), C.b);
  /* El filo de cada fila, donde el vidrio hace un escalón de luz. */
  float filo = abs(fract(q.y + .5) - .5)/max(fwidth(q.y), .0005); c += vec3(.5, .45, .2)*exp(-filo*.35)*v + vec3(-.12, .04, .16)*exp(-pow((k - .97)*14., 2.))*.9;
  c = mix(c, vec3(1.), .05 + .12*v);
  float a = smoothstep(1.06, .9, k)*smoothstep(mix(.5, .54, chica), mix(.72, .76, chica), d);
  c = mix(c, vec3(.965, .968, .972), (1. - smoothstep(.55, .9, d))*.35);
  sale = vec4(clamp(c, 0., 1.)*a, a);
}`;

function iniciar(lienzo: HTMLCanvasElement) {
  const gl = lienzo.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" }); if (!gl) return null;
  const pr = gl.createProgram()!;
  for (const [tipo, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) { const s = gl.createShader(tipo)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn("[cierre]", gl.getShaderInfoLog(s)); return null; } gl.attachShader(pr, s); }
  gl.bindAttribLocation(pr, 0, "p"); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(pr, "res"), uT = gl.getUniformLocation(pr, "t"); let lista = false;
  return {
    async cargar() {
      const im = new Image(); im.src = "/cierre-piezas.webp"; await im.decode();
      const niveles = Math.floor(Math.log2(ALTO)) + 1; gl.bindTexture(gl.TEXTURE_2D_ARRAY, gl.createTexture()); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, niveles, gl.RGBA8, ANCHO, ALTO, PIEZAS);
      const c = document.createElement("canvas"); c.width = ANCHO; c.height = ALTO; const x = c.getContext("2d", { willReadFrequently: true })!;
      for (let i = 0; i < PIEZAS; i++) { x.drawImage(im, (i % 6) * ANCHO, Math.floor(i / 6) * ALTO, ANCHO, ALTO, 0, 0, ANCHO, ALTO); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, ANCHO, ALTO, 1, gl.RGBA, gl.UNSIGNED_BYTE, c); }
      gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
      const P = gl.TEXTURE_2D_ARRAY; gl.texParameteri(P, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(P, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(P, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const af = gl.getExtension("EXT_texture_filter_anisotropic"); if (af) gl.texParameterf(P, af.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      lista = true;
    },
    dibujar(t: number) {
      const r = Math.min(devicePixelRatio || 1, 1.75), w = Math.round(lienzo.clientWidth * r), h = Math.round(lienzo.clientHeight * r); if (!w || !h || !lista) return;
      if (lienzo.width !== w || lienzo.height !== h) { lienzo.width = w; lienzo.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(uRes, w, h); gl.uniform1f(uT, t); gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    soltar() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}

export default function Cierre() {
  const c = useCopy(COPY);
  const marco = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = marco.current; if (!el) return;
    /* El lienzo se crea acá: un contexto soltado no se puede volver a usar. */
    const lienzo = document.createElement("canvas"); lienzo.setAttribute("aria-hidden", "true"); lienzo.className = "absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700"; el.prepend(lienzo);
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let g: ReturnType<typeof iniciar> = null, raf = 0, ve = false, vivo = true, pidio = false, t = 0, antes = 0, y = scrollY, empuje = 0;
    const cuadro = (ahora: number) => {
      raf = 0; const dt = Math.min(0.05, antes ? (ahora - antes) / 1000 : 0); antes = ahora;
      const dy = scrollY - y; y = scrollY; empuje += (Math.min(1.6, Math.abs(dy) / Math.max(dt, 0.008) / 1600) - empuje) * Math.min(1, dt * 4);
      t = (t - dt * (0.12 + empuje * 0.4)) % 120; g?.dibujar(t + 120);
      if (ve && !quieto) raf = requestAnimationFrame(cuadro);
    };
    const andar = () => { if (ve && g && !raf) { antes = 0; y = scrollY; raf = requestAnimationFrame(cuadro); } };
    const cerca = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting || pidio) return; pidio = true;
      const m = iniciar(lienzo); if (!m) return;
      try { await m.cargar(); } catch { return; }
      if (!vivo) { m.soltar(); return; }
      g = m; lienzo.style.opacity = "1"; andar();
    }, { rootMargin: "120% 0px" });
    const ver = new IntersectionObserver(([e]) => { ve = e.isIntersecting; andar(); });
    cerca.observe(el); ver.observe(el); addEventListener("resize", andar);
    return () => { vivo = false; ve = false; cancelAnimationFrame(raf); cerca.disconnect(); ver.disconnect(); removeEventListener("resize", andar); g?.soltar(); lienzo.remove(); };
  }, []);

  return (
    <section id="empezar" className="px-2.5 pb-2.5 pt-10 md:px-3.5">
      <div ref={marco} className="relative flex h-[min(92svh,900px)] min-h-[560px] items-center justify-center overflow-hidden rounded-[30px] bg-[#F6F7F8] md:rounded-[40px]">
        <div className="relative px-6 text-center">
          <h2 className="text-balance font-heading text-[clamp(2rem,8.6vw,2.6rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#0D1522] md:text-[clamp(2.6rem,4.3vw,4.2rem)]">
            {c.a} <span className="whitespace-nowrap text-[#0D1522]/55">{c.b}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-balance text-base text-[#0D1522]/60 md:mt-4 md:text-lg">{c.sub}</p>
          <BotonPostty
            href={EMPEZAR_URL}
            onClick={() => trackEvent("Lead", { content_name: "final_cta_empezar_gratis", content_category: "trial_intent" })}
            className="mt-7 text-[17px] md:mt-8"
          >
            {c.cta}
          </BotonPostty>
        </div>
      </div>
    </section>
  );
}
