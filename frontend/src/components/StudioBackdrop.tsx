"use client";

/**
 * StudioBackdrop — the photo-studio set behind the whole landing.
 *
 * One fixed, full-viewport CANVAS under every section (all transparent). It
 * holds the same empty infinity cove lit three ways — from above, from the
 * left and from the right, all neutral greys — and it changes in two ways:
 *
 * 1. Per section. Each section is assigned a light (LIGHTS, by element id).
 *    Whichever section crosses the middle of the viewport sets the light,
 *    and the photos cross-fade to it over ~1.4s.
 * 2. Continuously, with scroll. The set drifts like a slow camera move, and
 *    a soft beam of light travels across it.
 *
 * It is a small canvas (MAX px wide, stretched: the set is out of focus) and
 * not a stack of full-screen layers ON PURPOSE. As layers it took over 150 MB
 * of graphics memory on a Retina screen, and next to the film Chrome ran out
 * of it: whole rectangles of the page flickered to flat grey.
 */

import { useEffect, useRef } from "react";

type Light = "top" | "left" | "right";

/* Section id → its light, in page order. */
const LIGHTS: [string, Light][] = [
  ["inicio", "top"],
  ["como-funciona", "left"],
  ["creativos", "right"],
  ["plataformas", "left"],
  ["pricing", "top"],
  ["comparacion", "left"],
  ["equipo", "right"],
  ["faq", "left"],
  ["empezar", "top"],
];

const SRC: Record<Light, string> = { top: "/hero-studio-soft.webp", left: "/studio-left-soft.webp", right: "/studio-right-soft.webp" };
const TOP_PHONE = "/hero-studio-mobile-soft.webp";
const MAX = 1280;

/** Last section whose top has passed the middle of the screen wins, so gaps
    between sections keep the previous light instead of flashing. */
function lightNow(): Light {
  let next: Light = "top";
  for (const [id, l] of LIGHTS) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= innerHeight / 2) next = l;
  }
  return next;
}

export default function StudioBackdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useRef<HTMLPictureElement>(null);

  useEffect(() => {
    const cv = canvas.current, g = cv?.getContext("2d", { alpha: false });
    if (!cv || !g) return;
    const phone = matchMedia("(max-width: 767px)").matches, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = {} as Record<Light, HTMLImageElement>, on: Record<Light, number> = { top: 1, left: 0, right: 0 };
    (Object.keys(SRC) as Light[]).forEach((l) => { const im = new Image(); im.decoding = "async"; im.src = l === "top" && phone ? TOP_PHONE : SRC[l]; im.decode().then(() => { img[l] = im; wake(); }).catch(() => {}); });
    let raf = 0, last = 0, v = scrollY, w = 0, h = 0, light = lightNow();

    const size = () => { const k = Math.min(1, MAX / innerWidth, 900 / innerHeight); w = Math.round(innerWidth * k); h = Math.round(innerHeight * k); cv.width = w; cv.height = h; };
    /* Same framing as object-fit: cover, then the drift: a gentle figure-eight
       tied to scroll. Scaled up so it never reveals an edge. */
    const photo = (im: HTMLImageElement, a: number) => {
      const z = 1.08 + Math.sin(v / 2600) * 0.025, c = Math.max(w / im.naturalWidth, h / im.naturalHeight) * z, iw = im.naturalWidth * c, ih = im.naturalHeight * c;
      g.globalAlpha = a; g.drawImage(im, (w - iw) / 2 + Math.sin(v / 1400) * 0.022 * w, (h - ih) / 2 + Math.cos(v / 1900) * 0.016 * h, iw, ih);
    };
    const draw = () => {
      photo(img.top, 1);
      (["left", "right"] as const).forEach((l) => { if (img[l] && on[l] > 0.002) photo(img[l], on[l]); });
      const bx = (0.5 + Math.sin(v / 1100) * 0.38) * w, by = (0.36 + Math.cos(v / 1700) * 0.14) * h;
      g.globalAlpha = 1; g.save(); g.translate(bx, by); g.scale(0.42 * w, 0.55 * h);
      const beam = g.createRadialGradient(0, 0, 0, 0, 0, 0.7); beam.addColorStop(0, "rgba(255,255,255,0.55)"); beam.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = beam; g.fillRect(-1, -1, 2, 2); g.restore();
    };
    const frame = (now: number) => {
      raf = 0; if (!img.top) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
      const target = scrollY; v = reduce || Math.abs(target - v) > 4000 ? target : v + (target - v) * (1 - Math.exp(-dt * 4));
      let moving = Math.abs(target - v) > 0.6; if (!moving) v = target;
      (["left", "right"] as const).forEach((l) => { const to = light === l ? 1 : 0; if (on[l] !== to) { on[l] = reduce ? to : to ? Math.min(1, on[l] + dt / 1.2) : Math.max(0, on[l] - dt / 1.2); moving = true; } });
      draw();
      if (still.current) { still.current.style.display = "none"; }
      if (moving) raf = requestAnimationFrame(frame); else last = 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const onScroll = () => { light = lightNow(); wake(); };
    const onSize = () => { size(); onScroll(); };
    size(); wake();
    addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onSize);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", onSize); };
  }, []);

  return (
    <div aria-hidden="true" className="estudio pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#EDEDED]">
      {/* What shows until the canvas takes over. */}
      <picture ref={still}>
        <source media="(max-width: 767px)" srcSet={TOP_PHONE} />
        <img src={SRC.top} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full scale-[1.08] object-cover object-center" />
      </picture>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
