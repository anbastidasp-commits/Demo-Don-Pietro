import SectionHeader from "@/components/ui/SectionHeader";
import Media from "@/components/ui/Media";
import ParallaxMedia from "@/components/ui/ParallaxMedia";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";
import { behindSlice } from "@/lib/content";

export default function BehindSlice() {
  return (
    <section id="nosotros" className="section bg-cream/60">
      <div className="container-px">
        <SectionHeader
          eyebrow={behindSlice.eyebrow}
          title={behindSlice.title}
          description={behindSlice.body}
          accentWords={[1]}
        />

        <div className="mt-14 grid items-stretch gap-10 lg:grid-cols-[1.05fr_1fr]">
          {/* Imagen grande */}
          <Reveal className="relative">
            <ParallaxMedia
              src={behindSlice.image}
              alt="El equipo de Don Pietro horneando"
              fallbackLabel="Nuestro equipo"
              className="aspect-[4/5] w-full rounded-[12px] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.3)]"
              amount={30}
            />
            <Media
              src={behindSlice.imageSecondary}
              alt="Detalle de la masa artesanal"
              fallbackLabel="Masa artesanal"
              className="absolute -bottom-6 -right-4 hidden aspect-square w-40 rounded-[10px] border-4 border-bg shadow-xl sm:block lg:w-48"
            />
          </Reveal>

          {/* Grid de estadísticas en papel rasgado */}
          <div className="grid grid-cols-2 gap-5 self-center">
            {behindSlice.stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.08}
                className="grain torn-top relative flex flex-col justify-center gap-1 bg-primary px-6 py-9 text-white"
              >
                <span className="font-display text-[clamp(2.2rem,5vw,3.2rem)] font-extrabold leading-none">
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
                </span>
                <span className="text-[13px] font-medium uppercase tracking-[0.1em] text-white/80">
                  {s.label}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
