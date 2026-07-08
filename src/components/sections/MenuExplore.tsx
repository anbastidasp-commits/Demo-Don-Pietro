"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import SectionHeader from "@/components/ui/SectionHeader";
import ParallaxMedia from "@/components/ui/ParallaxMedia";
import Reveal from "@/components/ui/Reveal";
import { menu } from "@/lib/content";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
// Categorías de pizza: se muestran como grid con imagen. El resto, como lista.
const PIZZA_CATS = new Set(["saladas", "veggie", "dulces"]);

export default function MenuExplore() {
  const [active, setActive] = useState("todas");

  const cats = useMemo(
    () =>
      active === "todas"
        ? menu.categories.filter((c) => c.id !== "todas")
        : menu.categories.filter((c) => c.id === active),
    [active],
  );

  return (
    <section id="menu" className="section bg-cream/60">
      <div className="container-px">
        <SectionHeader
          eyebrow={menu.eyebrow}
          title={menu.title}
          align="center"
          accentWords={[1]}
        />

        {/* Tabs de filtro por categoría */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {menu.categories.map((cat) => {
            const isActive = active === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "border-primary bg-primary text-white shadow-[0_8px_20px_-10px_rgba(211,47,47,0.8)]"
                    : "border-line bg-white text-ink/70 hover:border-primary/40 hover:text-ink",
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Contenido (se reanima al cambiar de filtro) */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mt-14"
        >
          {cats.map((cat, ci) => {
            const catItems = menu.items.filter((i) => i.category === cat.id);
            const isPizza = PIZZA_CATS.has(cat.id);
            const showHeadline = active === "todas";

            return (
              <div key={cat.id} className={ci > 0 ? "mt-16" : ""}>
                {showHeadline ? (
                  <div className="mb-8 flex items-center gap-4">
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
                      {cat.label}
                    </h3>
                    <span className="h-px flex-1 bg-ink/15" />
                  </div>
                ) : null}

                {isPizza ? (
                  // Pizzas: grid con imagen representativa
                  <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {catItems.map((item, i) => (
                      <Reveal key={item.name} delay={(i % 3) * 0.05} className="group">
                        <div className="relative overflow-hidden rounded-[10px] shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_18px_44px_-12px_rgba(211,47,47,0.45)]">
                          <ParallaxMedia
                            src={item.image ?? "images/menu-pizzas.jpg"}
                            alt={item.name}
                            fallbackLabel={item.name}
                            className="aspect-square w-full"
                            imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                          />
                        </div>
                        <div className="mt-4 flex items-start justify-between gap-3">
                          <div>
                            <h4 className="font-display text-base font-bold uppercase tracking-wide text-ink">
                              {item.name}
                            </h4>
                            {item.desc ? (
                              <p className="mt-1 text-[13px] leading-snug text-muted">
                                {item.desc}
                              </p>
                            ) : null}
                          </div>
                          <span className="shrink-0 font-display text-base font-extrabold text-primary">
                            {item.price}
                          </span>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                ) : (
                  // Resto (lasaña, antipasto, pollo, burgers, bebidas): lista de filas
                  <div className="mx-auto grid max-w-4xl gap-x-12 sm:grid-cols-2">
                    {catItems.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-baseline gap-3 border-b border-dashed border-ink/15 py-3.5"
                      >
                        <div className="min-w-0">
                          <h4 className="font-display text-[15px] font-bold uppercase tracking-wide text-ink">
                            {item.name}
                          </h4>
                          {item.desc ? (
                            <p className="mt-0.5 text-[13px] leading-snug text-muted">
                              {item.desc}
                            </p>
                          ) : null}
                        </div>
                        <span className="ml-auto shrink-0 font-display text-[15px] font-extrabold text-primary">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </motion.div>

        <p className="mt-12 text-center text-xs text-muted">
          Precios en soles (S/). Lasaña Carbonara y Carciofi e Funghi: previa reserva.
        </p>
      </div>
    </section>
  );
}
