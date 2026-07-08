"use client";

import { motion } from "motion/react";
import Media from "@/components/ui/Media";
import { ArrowDown } from "@/components/ui/icons";
import { hero, whatsappUrl } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Una "pasada" del marquee (con glow). Se duplica para loop. */
function MarqueeGroup() {
  return (
    <div className="flex shrink-0 items-center" aria-hidden>
      {hero.marquee.concat(hero.marquee).map((word, i) => (
        <span key={i} className="flex items-center">
          <span className="marquee-glow whitespace-nowrap px-[2vw] font-display text-[15vw] font-extrabold uppercase leading-none text-primary">
            {word}
          </span>
          <span className="text-[8vw] leading-none text-primary/40">•</span>
        </span>
      ))}
    </div>
  );
}

/** Partículas/brasas flotando (determinista para no romper hidratación). */
const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 37 + 6) % 100,
  size: 3 + (i % 4),
  delay: (i % 7) * 0.6,
  dur: 4 + (i % 5),
  drift: ((i % 3) - 1) * 28,
}));

function Particles() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-ember"
          style={{ left: `${p.left}%`, top: "82%", width: p.size, height: p.size }}
          initial={{ opacity: 0, y: 0, x: 0 }}
          animate={{ opacity: [0, 0.8, 0], y: [0, -280], x: [0, p.drift] }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="grain relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-cream pb-16 pt-32"
    >
      {/* Video de fondo en loop: arranca visible y se suaviza en 5s */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0.95, scale: 1.12 }}
        animate={{ opacity: 0.62, scale: 1 }}
        transition={{ duration: 5, ease: EASE }}
        className="pointer-events-none absolute inset-0 -z-10 origin-center"
      >
        <video
          src="videos/pizza.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />
      </motion.div>
      {/* Velo crema para suavizar */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 5, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 -z-10 bg-cream/12"
      />
      {/* Shimmer que cruza el fondo */}
      <div className="shimmer-sweep -z-10" aria-hidden />

      {/* Brasas flotantes */}
      <Particles />

      {/* H1 para SEO/accesibilidad (el foco visual es el marquee) */}
      <h1 className="sr-only">{hero.title}</h1>

      <motion.span
        initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ delay: 0.15, duration: 0.9, ease: EASE }}
        className="eyebrow is-centered relative z-10 mb-2"
      >
        {hero.eyebrow}
      </motion.span>

      {/* Banda del marquee con la pizza al centro */}
      <div className="relative my-4 flex h-[clamp(220px,42vw,520px)] w-full items-center justify-center">
        <div className="absolute inset-0 flex items-center overflow-hidden">
          <div
            className="flex w-max animate-marquee will-change-transform"
            style={{ animationDuration: "36s" }}
          >
            <MarqueeGroup />
            <MarqueeGroup />
          </div>
        </div>

        {/* Pizza centrada con giro lento; el texto pasa por detrás */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="pointer-events-none relative z-10 h-[clamp(180px,30vw,420px)] w-[clamp(180px,30vw,420px)]"
        >
          <div className="animate-spin-slow h-full w-full overflow-hidden rounded-full shadow-[0_24px_60px_-18px_rgba(0,0,0,0.45)] ring-[10px] ring-cream">
            <Media
              src={hero.centerpiece}
              alt="Pizza artesanal Don Pietro"
              fallbackLabel="Pizza artesanal"
              priority
              className="h-full w-full"
            />
          </div>
        </motion.div>
      </div>

      {/* Intro */}
      <motion.p
        initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ delay: 0.5, duration: 0.9, ease: EASE }}
        className="relative z-10 mt-2 max-w-md px-6 text-center font-body text-base leading-relaxed text-ink/70"
      >
        {hero.intro}
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.7, ease: EASE }}
        className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-3"
      >
        <a
          href="#menu"
          data-cursor="Ver carta"
          className="btn-grad pulse-hover inline-flex items-center justify-center rounded-[6px] px-8 py-3.5 font-label text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-transform duration-200 hover:-translate-y-0.5"
        >
          {hero.ctaPrimary}
        </a>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Pedir"
          className="inline-flex items-center justify-center rounded-[6px] border border-primary/60 px-8 py-3.5 font-label text-[13px] font-semibold uppercase tracking-[0.08em] text-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-white"
        >
          {hero.ctaSecondary}
        </a>
      </motion.div>

      {/* Indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-ink/60"
      >
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-5 w-5 text-primary" />
        </motion.span>
      </motion.div>
    </section>
  );
}
