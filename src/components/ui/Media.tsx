"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PizzaSlice } from "./icons";

type MediaProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Texto mostrado en el bloque de respaldo si la imagen no carga. */
  fallbackLabel?: string;
};

/**
 * Imagen con respaldo premium: si el archivo no existe todavía (placeholders IA),
 * muestra un bloque cálido con grano y un ícono — el layout nunca se rompe.
 */
export default function Media({
  src,
  alt,
  className,
  imgClassName,
  priority,
  fallbackLabel,
}: MediaProps) {
  const [error, setError] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-ember/30 via-primary/15 to-cream-deep",
        className,
      )}
    >
      {!error ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          onError={() => setError(true)}
          loading={priority || process.env.NEXT_PUBLIC_NO_PRELOAD ? "eager" : "lazy"}
          decoding="async"
          className={cn(
            "absolute inset-0 h-full w-full object-cover",
            imgClassName,
          )}
        />
      ) : (
        <div className="grain absolute inset-0 flex flex-col items-center justify-center gap-3 text-primary/40">
          <PizzaSlice className="h-10 w-10" />
          {fallbackLabel ? (
            <span className="px-4 text-center font-display text-sm italic text-primary/50">
              {fallbackLabel}
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
}
