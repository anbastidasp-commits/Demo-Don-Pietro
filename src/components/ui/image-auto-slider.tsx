"use client";

// Carrusel de imágenes con scroll infinito (efecto auto-slider).
// Usa las fotos locales del proyecto en lugar de URLs externas.
const IMAGES = [
  "images/signature-margherita.jpg",
  "images/signature-pepperoni.jpg",
  "images/gallery-1.jpg",
  "images/signature-cuatroquesos.jpg",
  "images/menu-pizzas.jpg",
  "images/gallery-2.jpg",
  "images/signature-vegetariana.jpg",
  "images/gallery-3.jpg",
];

export default function ImageAutoSlider() {
  // Duplicado para loop continuo (la animación traslada -50%).
  const duplicated = [...IMAGES, ...IMAGES];

  return (
    <div className="edge-fade-x w-full overflow-hidden">
      <div
        className="flex w-max animate-marquee will-change-transform"
        style={{ animationDuration: "32s" }}
      >
        {duplicated.map((src, i) => (
          <div
            key={i}
            className="mr-5 h-44 w-44 shrink-0 overflow-hidden rounded-xl shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)] sm:h-56 sm:w-56 lg:h-64 lg:w-64"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              aria-hidden
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
