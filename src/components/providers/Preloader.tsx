"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/lib/content";

const EASE = [0.76, 0, 0.24, 1] as const;

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("dp_preloaded")) {
      setShow(false);
      return;
    }
    document.body.style.overflow = "hidden";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? 300 : 1500;
    const start = performance.now();
    let raf = 0;

    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setCount(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          sessionStorage.setItem("dp_preloaded", "1");
          setShow(false);
          document.body.style.overflow = "";
        }, 400);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const status =
    count >= 100
      ? "¡Listo!"
      : count >= 70
        ? "Emplatando"
        : count >= 35
          ? "Horneando"
          : "Amasando";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-cream"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="grain absolute inset-0 opacity-100" />
          <div className="relative flex flex-col items-center gap-6">
            <motion.span
              className="eyebrow !text-primary-light"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6, ease: EASE }}
            >
              Pizzería · Huancayo
            </motion.span>

            <div className="overflow-hidden">
              <motion.h2
                className="text-center font-display text-5xl italic sm:text-7xl"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.15, duration: 0.8, ease: EASE }}
              >
                {site.fullName}
              </motion.h2>
            </div>

            <div className="h-7 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={status}
                  className="block font-display text-sm font-semibold uppercase tracking-[0.3em] text-primary-light"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-110%", opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  {status}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <span className="absolute bottom-8 right-8 font-display text-6xl tabular-nums text-cream/80 sm:text-8xl">
            {count}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
