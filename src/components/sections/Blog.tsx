"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import Carousel from "@/components/ui/Carousel";
import ParallaxMedia from "@/components/ui/ParallaxMedia";
import { ArrowUpRight } from "@/components/ui/icons";
import { blog } from "@/lib/content";

export default function Blog() {
  return (
    <section id="blog" className="section bg-cream">
      <div className="container-px">
        <SectionHeader
          eyebrow={blog.eyebrow}
          title={blog.title}
          align="center"
          accentWords={[1]}
        />

        <Carousel className="mt-14" perView={{ base: 1, sm: 2, lg: 3 }}>
          {blog.posts.map((post) => (
            <article
              key={post.title}
              className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-line bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_18px_40px_-14px_rgba(211,47,47,0.38)]"
              data-cursor="Leer"
            >
              <ParallaxMedia
                src={post.image}
                alt={post.title}
                fallbackLabel="Don Pietro"
                className="aspect-[5/4] w-full"
                imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
              />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em]">
                  <span className="text-primary">{post.category}</span>
                  <span className="text-muted/60">·</span>
                  <span className="text-muted/80">{post.date}</span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink">
                  {post.title}
                </h3>

                <a
                  href={post.href}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
                >
                  Leer artículo
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
