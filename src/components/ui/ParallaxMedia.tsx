"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Media from "./Media";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  fallbackLabel?: string;
  priority?: boolean;
  /** Clases del contenedor (aspect, rounded, etc.). */
  className?: string;
  imgClassName?: string;
  /** Desplazamiento del parallax en px (a cada lado). */
  amount?: number;
};

/**
 * Imagen con parallax suave dentro de su contenedor (para cards).
 * La imagen es 120% del alto y se desplaza ±amount px según el scroll.
 */
export default function ParallaxMedia({
  src,
  alt,
  fallbackLabel,
  priority,
  className,
  imgClassName,
  amount = 22,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[10%] h-[120%]">
        <Media
          src={src}
          alt={alt}
          fallbackLabel={fallbackLabel}
          priority={priority}
          className="h-full w-full"
          imgClassName={imgClassName}
        />
      </motion.div>
    </div>
  );
}
