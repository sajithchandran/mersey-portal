import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { differentiators } from "@/content/site";

export const metadata: Metadata = {
  title: "Why Mersey",
  description:
    "See what differentiates Mersey Clean Services: clear pricing, direct quote flow, and visible company-registration trust signals.",
};

export default function WhyMerseyPage() {
  return (
    <>
      <PageHero
        description="Mersey Clean Services stands out by making the offer easier to understand and the business easier to trust: clear prices, direct messaging, and real company details."
        eyebrow="Why Mersey"
        title="A cleaner, more credible website for a local cleaning business."
      />

      <section className="pt-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {differentiators.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="rounded-[1.9rem] border border-white/10 bg-white/[0.03] p-8 shadow-2xl">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-display text-3xl text-white">{item.title}</h2>
                    <ArrowUpRight className="h-5 w-5 text-starGold" />
                  </div>
                  <p className="mt-5 text-base leading-8 text-white/70">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.16}>
            <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 shadow-2xl md:p-10">
              <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                    Summary
                  </p>
                  <h2 className="mt-5 font-display text-4xl text-white">
                    Mersey aims to feel dependable in every direction.
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">
                    The website, the messaging, and the service posture are aligned around one
                    simple principle: if the brand feels composed, the service should feel even more
                    so in person.
                  </p>
                </div>
                <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.03] p-6">
                  <p className="text-sm leading-7 text-white/70">
                    This page is the strongest place to add future before-and-after results,
                    customer reviews, service-area details, or real photography once those assets are available.
                  </p>
                  <div className="mt-6">
                    <ButtonLink href="/contact">Start a conversation</ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
