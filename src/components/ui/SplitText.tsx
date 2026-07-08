"use client";

import { Fragment, useRef, type ElementType } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  stagger?: number;
  /** Índices de palabras a resaltar en color primario (acento). */
  italicWords?: number[];
};

/**
 * Revela un titular palabra por palabra (efecto máscara).
 * Usa UN solo IntersectionObserver en el contenedor (fiable) que dispara
 * la animación de todas las palabras. El espacio va FUERA del .word-mask
 * (que recorta con overflow:hidden) para que no se pierda.
 */
export default function SplitText({
  text,
  className,
  as: Tag = "h2",
  delay = 0,
  stagger = 0.07,
  italicWords = [],
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const words = text.split(" ");
  const Comp = Tag as ElementType;

  return (
    <Comp ref={ref} className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="word-mask">
            <motion.span
              className={cn(italicWords.includes(i) && "text-primary")}
              initial={{ y: "115%" }}
              animate={inView ? { y: 0 } : undefined}
              transition={{
                duration: 0.75,
                ease: EASE,
                delay: delay + i * stagger,
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Comp>
  );
}
