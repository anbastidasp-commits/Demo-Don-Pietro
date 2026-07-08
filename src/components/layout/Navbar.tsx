"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { nav, contact, socials, site } from "@/lib/content";
import { Phone } from "@/components/ui/icons";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  return (
    <>
      {/* Píldora flotante (mismo aspecto desde el inicio y al scrollear) */}
      <header className="fixed inset-x-0 top-0 z-50 pt-4">
        <div className="container-px">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between rounded-full border border-line bg-white/85 px-3 py-2.5 shadow-[0_10px_34px_-14px_rgba(0,0,0,0.25)] backdrop-blur-md sm:px-4">
            {/* Logo */}
            <a
              href="#inicio"
              data-cursor="Inicio"
              className="flex items-center gap-2 pl-1"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="images/logo.png"
                alt="Don Pietro Pizzería"
                className="h-10 w-auto"
              />
              <span className="font-display text-xl font-extrabold leading-none text-ink">
                {site.name}
              </span>
            </a>

            {/* Acciones */}
            <div className="flex items-center gap-2">
              <a
                href="#menu"
                data-cursor="Ver carta"
                className="hidden rounded-full border border-ink/15 px-5 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-ink transition-colors hover:border-primary hover:text-primary sm:inline-flex"
              >
                Explorar menú
              </a>

              {/* Botón menú (despliega las secciones) */}
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={open}
                className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-primary"
              >
                <span className="relative flex h-4 w-5 flex-col justify-between">
                  <motion.span
                    animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="block h-[2px] w-full origin-center rounded bg-current"
                  />
                  <motion.span
                    animate={open ? { opacity: 0 } : { opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="block h-[2px] w-full rounded bg-current"
                  />
                  <motion.span
                    animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="block h-[2px] w-full origin-center rounded bg-current"
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Overlay de menú (todas las pantallas) */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="grain fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-12 pt-32 text-cream"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <nav className="container-px">
              <ul className="flex flex-col gap-1">
                {nav.map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "100%" }}
                      transition={{ duration: 0.5, ease: EASE, delay: 0.12 + i * 0.05 }}
                      className="block py-1.5 font-display text-5xl font-extrabold transition-colors hover:text-primary-light sm:text-7xl"
                    >
                      {item.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="container-px flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
            >
              <a
                href={contact.phoneTel}
                className="inline-flex items-center gap-2 font-display text-2xl font-bold"
              >
                <Phone className="h-5 w-5 text-primary-light" />
                {contact.phoneLabel}
              </a>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-sm font-semibold transition-colors hover:bg-primary hover:text-white"
                  >
                    {s.short}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
