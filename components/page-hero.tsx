import { type ReactNode } from "react";

import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
  className?: string;
};

export function PageHero({ eyebrow, title, description, aside, className }: PageHeroProps) {
  return (
    <section className={cn("pt-32", className)}>
      <Container>
        <div className="grid gap-10 rounded-[2.5rem] border border-white/[0.05] bg-white/[0.02] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-sm md:grid-cols-[minmax(0,1fr)_320px] md:p-12">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                {eyebrow}
              </p>
              <h1 className="mt-5 font-display text-5xl leading-none text-ink sm:text-6xl">
                {title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/72">{description}</p>
            </div>
          </Reveal>
          {aside ? (
            <Reveal delay={0.08}>
              <div className="rounded-[1.6rem] border border-line bg-canvas/80 p-6">{aside}</div>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
