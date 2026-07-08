"use client";

import { motion } from "motion/react";
import SplitText from "./SplitText";
import Button from "./Button";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  /** Texto del CTA opcional (a la derecha en desktop). */
  ctaLabel?: string;
  ctaHref?: string;
  align?: "left" | "center";
  /** Estilo claro para fondos oscuros. */
  light?: boolean;
  className?: string;
  /** Índices de palabras del título en cursiva/acento. */
  accentWords?: number[];
};

/** Encabezado de sección reutilizable: eyebrow + título + descripción + CTA. */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref = "#menu",
  align = "left",
  light,
  className,
  accentWords,
}: Props) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        centered && "md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "text-center")}>
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className={cn("eyebrow", centered && "is-centered", light && "text-white")}
        >
          {eyebrow}
        </motion.span>

        <SplitText
          as="h2"
          text={title}
          italicWords={accentWords}
          className={cn(
            "mt-4 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.05]",
            light ? "text-white" : "text-ink",
          )}
        />

        {description ? (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
            className={cn(
              "mt-5 max-w-xl font-body text-[17px] leading-relaxed",
              centered && "mx-auto",
              light ? "text-white/80" : "text-muted",
            )}
          >
            {description}
          </motion.p>
        ) : null}
      </div>

      {ctaLabel ? (
        <Button href={ctaHref} className="shrink-0 self-start md:self-auto">
          {ctaLabel}
        </Button>
      ) : null}
    </div>
  );
}
