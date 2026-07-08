"use client";

import { motion } from "motion/react";
import Media from "@/components/ui/Media";
import SplitText from "@/components/ui/SplitText";
import { ctaFinal, whatsappUrl } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CtaFinal() {
  return (
    <section className="relative overflow-hidden">
      {/* Fondo */}
      <Media
        src={ctaFinal.image}
        alt="Comparte una pizza Don Pietro"
        className="absolute inset-0 h-full w-full"
        imgClassName="brightness-[0.45]"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="container-px relative z-10 flex flex-col items-center py-28 text-center text-white sm:py-36">
        <SplitText
          as="h2"
          text={ctaFinal.title}
          className="max-w-3xl text-[clamp(2.2rem,6vw,4.5rem)] font-extrabold uppercase leading-[1.02] text-white"
          italicWords={[3]}
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
          className="mt-5 max-w-md text-base text-white/85"
        >
          {ctaFinal.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.32 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#menu"
            data-cursor="Ver carta"
            className="inline-flex items-center justify-center rounded-[6px] bg-primary px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-[0_14px_30px_-12px_rgba(211,47,47,0.7)]"
          >
            {ctaFinal.ctaPrimary}
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Pedir"
            className="inline-flex items-center justify-center rounded-[6px] border border-white/40 bg-white/5 px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-ink"
          >
            {ctaFinal.ctaSecondary}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
