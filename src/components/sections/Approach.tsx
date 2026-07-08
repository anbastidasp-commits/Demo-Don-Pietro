import SectionHeader from "@/components/ui/SectionHeader";
import ParallaxMedia from "@/components/ui/ParallaxMedia";
import Reveal from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/icons";
import { approach } from "@/lib/content";

export default function Approach() {
  return (
    <section className="grain section bg-cream-deep/30">
      <div className="container-px">
        <SectionHeader
          eyebrow={approach.eyebrow}
          title={approach.title}
          align="center"
          accentWords={[4]}
        />

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {approach.steps.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.1} className="group flex flex-col">
              <span className="font-display text-5xl font-extrabold text-primary">
                {step.num}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-ink">
                {step.title}
              </h3>

              <ParallaxMedia
                src={step.image}
                alt={step.title}
                fallbackLabel={step.title}
                className="mt-5 aspect-[16/10] w-full rounded-[10px] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.25)]"
                imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
              />

              <p className="mt-5 font-body text-[15px] leading-relaxed text-muted">
                {step.desc}
              </p>

              <a
                href="#menu"
                data-cursor="Ver"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
              >
                Conócelo
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
