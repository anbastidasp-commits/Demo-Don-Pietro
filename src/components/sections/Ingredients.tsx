import SectionHeader from "@/components/ui/SectionHeader";
import ParallaxMedia from "@/components/ui/ParallaxMedia";
import Reveal from "@/components/ui/Reveal";
import { ingredients } from "@/lib/content";

export default function Ingredients() {
  return (
    <section className="grain section bg-cream">
      <div className="container-px">
        <SectionHeader
          eyebrow={ingredients.eyebrow}
          title={ingredients.title}
          align="center"
          accentWords={[1]}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ingredients.images.map((src, i) => (
            <Reveal
              key={src}
              delay={i * 0.1}
              className={i === 2 ? "sm:col-span-2 lg:col-span-1" : ""}
            >
              <ParallaxMedia
                src={src}
                alt={`Ingrediente fresco ${i + 1}`}
                fallbackLabel="Insumos frescos"
                className="group aspect-[4/5] w-full rounded-[12px]"
                imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
