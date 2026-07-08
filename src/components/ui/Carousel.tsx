"use client";

import { Children, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "./icons";
import { cn } from "@/lib/utils";

type PerView = { base: number; sm?: number; lg?: number };

type Props = {
  children: React.ReactNode;
  perView?: PerView;
  className?: string;
  /** Oculta los dots (deja solo flechas). */
  hideDots?: boolean;
};

/**
 * Carrusel por páginas: flechas + dots, loop, responsive.
 * Gutter fijo de 24px vía padding interno (alineación exacta con translateX).
 */
export default function Carousel({
  children,
  perView = { base: 1, sm: 2, lg: 3 },
  className,
  hideDots,
}: Props) {
  const items = Children.toArray(children);
  const [pv, setPv] = useState(perView.base);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      if (w >= 1024) setPv(perView.lg ?? perView.sm ?? perView.base);
      else if (w >= 640) setPv(perView.sm ?? perView.base);
      else setPv(perView.base);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, [perView.base, perView.sm, perView.lg]);

  const pages = Math.max(1, Math.ceil(items.length / pv));

  useEffect(() => {
    if (page > pages - 1) setPage(0);
  }, [pages, page]);

  const go = (d: number) => setPage((p) => (p + d + pages) % pages);

  return (
    <div className={className}>
      <div className="overflow-hidden">
        <div
          className="-mx-3 flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${page * 100}%)` }}
        >
          {items.map((child, i) => (
            <div
              key={i}
              className="shrink-0 px-3"
              style={{ flex: `0 0 ${100 / pv}%` }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Anterior"
          className="nav-arrow"
          data-cursor="Atrás"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {!hideDots ? (
          <div className="flex items-center gap-2">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                aria-label={`Ir a la página ${i + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === page ? "w-6 bg-primary" : "w-2 bg-ink/20 hover:bg-ink/40",
                )}
              />
            ))}
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Siguiente"
          className="nav-arrow"
          data-cursor="Siguiente"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
