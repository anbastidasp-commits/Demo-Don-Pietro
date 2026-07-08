"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Media from "@/components/ui/Media";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";
import { ArrowRight, PizzaSlice } from "@/components/ui/icons";
import { bestPizza, whatsappUrl } from "@/lib/content";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function BestPizza() {
  const [active, setActive] = useState(0);
  const items = bestPizza.items;
  const current = items[active];

  return (
    <section className="section overflow-hidden bg-cream/70">
      <div className="container-px grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Columna izquierda: encabezado + lista de pizzas */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="eyebrow"
          >
            {bestPizza.eyebrow}
          </motion.span>

          <SplitText
            as="h2"
            text={bestPizza.title}
            italicWords={[2]}
            className="mt-4 text-[clamp(2rem,4.4vw,3.2rem)] uppercase leading-[1.02] text-ink"
          />

          <div className="mt-9 flex flex-col gap-4">
            {items.map((item, i) => {
              const isActive = i === active;
              return (
                <Reveal key={item.name} delay={i * 0.06}>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActive(i);
                    }
                  }}
                  data-cursor="Ver"
                  className={cn(
                    "cursor-pointer px-6 py-5 transition-all duration-300",
                    isActive
                      ? "torn-card grain text-white shadow-[0_20px_44px_-20px_rgba(211,47,47,0.75)]"
                      : "rounded-2xl border border-dashed border-ink/25 bg-white/50 hover:border-primary/50 hover:bg-white",
                  )}
                >
                  <div className="relative z-10">
                    <h3
                      className={cn(
                        "flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wide",
                        isActive ? "text-white" : "text-primary",
                      )}
                    >
                      <PizzaSlice className="h-5 w-5 shrink-0" />
                      {item.name}
                    </h3>

                    <p
                      className={cn(
                        "mt-2 max-w-md font-body text-[15px] leading-relaxed",
                        isActive ? "text-white/85" : "text-muted",
                      )}
                    >
                      {item.desc}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <span
                        className={cn(
                          "font-display text-lg font-extrabold",
                          isActive ? "text-white" : "text-primary",
                        )}
                      >
                        {item.price}
                      </span>
                      <a
                        href={whatsappUrl(
                          `¡Hola Don Pietro! Quiero pedir una pizza ${item.name} 🍕`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        data-cursor="Pedir"
                        className={cn(
                          "inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.12em] transition-colors",
                          isActive
                            ? "text-white hover:text-white/80"
                            : "text-primary hover:text-primary-dark",
                        )}
                      >
                        Pedir ahora
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Columna derecha: pizza seleccionada (popout + giro) */}
        <div className="relative order-first flex aspect-square w-full items-center justify-center overflow-hidden rounded-[24px] bg-cream-deep/40 lg:order-none">
          {/* Texto gigante difuminado de fondo */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center leading-[0.78]"
          >
            <span className="font-display text-[22vw] font-extrabold uppercase text-primary/10 lg:text-[10vw]">
              Pizza
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ scale: 0.55, opacity: 0, rotate: -25 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.55, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="relative z-10 h-[70%] w-[70%]"
            >
              <div className="animate-spin-slow h-full w-full overflow-hidden rounded-full shadow-[0_30px_70px_-25px_rgba(0,0,0,0.55)] ring-[10px] ring-cream/70">
                <Media
                  src={current.image}
                  alt={current.name}
                  fallbackLabel={current.name}
                  priority
                  className="h-full w-full"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
