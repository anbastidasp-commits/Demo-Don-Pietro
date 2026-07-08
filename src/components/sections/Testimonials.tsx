"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import Carousel from "@/components/ui/Carousel";
import ImageAutoSlider from "@/components/ui/image-auto-slider";
import TornCard from "@/components/ui/TornCard";
import { Quote, Star } from "@/components/ui/icons";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section className="section overflow-hidden bg-cream/60">
      <div className="container-px">
        <SectionHeader
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
          align="center"
          accentWords={[3]}
        />

        <Carousel className="mt-14" perView={{ base: 1, sm: 2, lg: 3 }}>
          {testimonials.items.map((t) => (
            <TornCard key={t.name} className="h-full px-8 py-11">
              <div className="relative z-10 flex h-full flex-col items-center text-center">
                <Quote className="h-9 w-9 text-white/40" />

                <p className="mt-4 font-body text-[16px] italic leading-relaxed text-white/95">
                  “{t.quote}”
                </p>

                <div className="mt-6 flex gap-0.5 text-white">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4" />
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-sm font-bold text-primary">
                    {t.initials}
                  </span>
                  <div className="text-left">
                    <p className="font-display text-sm font-bold text-white">
                      {t.name}
                    </p>
                    <p className="text-xs text-white/70">{t.city}</p>
                  </div>
                </div>
              </div>
            </TornCard>
          ))}
        </Carousel>
      </div>

      {/* Carrusel de imágenes con scroll infinito */}
      <div className="mt-16">
        <ImageAutoSlider />
      </div>
    </section>
  );
}
