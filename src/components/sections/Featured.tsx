"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import Carousel from "@/components/ui/Carousel";
import TornCard from "@/components/ui/TornCard";
import Media from "@/components/ui/Media";
import { PizzaSlice } from "@/components/ui/icons";
import { featured, whatsappUrl } from "@/lib/content";

export default function Featured() {
  return (
    <section className="section bg-ink text-white">
      <div className="container-px">
        <SectionHeader
          eyebrow={featured.eyebrow}
          title={featured.title}
          align="center"
          light
          accentWords={[2]}
        />

        <Carousel className="mt-14" perView={{ base: 1, sm: 2, lg: 3 }}>
          {featured.items.map((item) => (
            <TornCard key={item.name} className="h-full px-7 py-10">
              <div className="relative z-10 flex h-full flex-col items-center text-center">
                <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-white/30 shadow-lg">
                  <Media
                    src={item.image}
                    alt={item.name}
                    fallbackLabel={item.name}
                    className="h-full w-full"
                  />
                </div>

                <h3 className="mt-5 inline-flex items-center gap-2 font-display text-xl font-bold text-white">
                  <PizzaSlice className="h-5 w-5 text-white/90" />
                  {item.name}
                </h3>

                <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-white/85">
                  {item.desc}
                </p>

                <span className="mt-4 font-display text-2xl font-extrabold text-white">
                  {item.price}
                </span>

                <a
                  href={whatsappUrl(`¡Hola Don Pietro! Quiero pedir una ${item.name} 🍕`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Pedir"
                  className="mt-5 inline-flex rounded-[6px] bg-white px-6 py-2.5 text-[12px] font-bold uppercase tracking-[0.1em] text-primary transition-transform hover:-translate-y-0.5"
                >
                  Pedir ahora
                </a>
              </div>
            </TornCard>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
