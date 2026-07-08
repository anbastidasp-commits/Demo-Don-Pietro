"use client";

import { ContainerScroll } from "@/components/ui/container-scroll-animation";

/** Showcase con efecto de scroll 3D (la tarjeta gira y se aplana al hacer scroll). */
export default function ScrollShowcase() {
  return (
    <section className="overflow-hidden bg-cream">
      <ContainerScroll
        titleComponent={
          <>
            <span className="eyebrow is-centered mb-4">Nuestra pasión</span>
            <h2 className="text-[clamp(2rem,5vw,3.6rem)] text-ink">
              El arte de la pizza artesanal
            </h2>
          </>
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="images/gallery-4.jpg"
          alt="Pizza artesanal recién salida del horno en Don Pietro"
          className="mx-auto h-full w-full object-cover object-center"
          draggable={false}
        />
      </ContainerScroll>
    </section>
  );
}
