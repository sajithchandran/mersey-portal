import type { Metadata } from "next";
import { Building2, MapPin, ShieldCheck } from "lucide-react";

import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Mersey Clean Services, including company registration details and the business positioning behind the brand.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        aside={
          <div className="space-y-5 text-sm text-ink/72">
            <div className="flex items-start gap-3">
              <Building2 className="mt-1 h-5 w-5 text-accent" />
              <div>
                <p className="font-semibold text-ink">Legal entity</p>
                <p>{siteConfig.legalName}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-5 w-5 text-accent" />
              <div>
                <p className="font-semibold text-ink">Company number</p>
                <p>{siteConfig.companyNumber}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-accent" />
              <div>
                <p className="font-semibold text-ink">Coverage</p>
                <p>{siteConfig.location}</p>
              </div>
            </div>
          </div>
        }
        description="Mersey Clean Services is a newly registered company built around a straightforward service offer: carpet cleaning, sofa cleaning, and practical cleaning support presented in a more polished and trustworthy way."
        eyebrow="About Mersey"
        title="A newly registered cleaning company with visible credibility."
      />

      <section className="pt-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <article className="rounded-[1.9rem] border border-white/10 bg-white/[0.03] p-8 shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                  Positioning
                </p>
                <h2 className="mt-5 font-display text-4xl text-ink">Built from the real ad content</h2>
                <p className="mt-5 text-base leading-8 text-ink/72">
                  The website now reflects what your materials already communicate: carpet cleaning
                  prices, sofa cleaning quote-by-photo, a live promotional discount, and a direct
                  message-first approach for enquiries.
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="rounded-[1.9rem] border border-white/10 bg-white/[0.05] p-8 shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                  Company Foundation
                </p>
                <h2 className="mt-5 font-display text-4xl text-ink">Structured for trust</h2>
                <p className="mt-5 text-base leading-8 text-ink/72">
                  {siteConfig.legalName} is registered in {siteConfig.region} and incorporated on{" "}
                  {siteConfig.incorporatedDate}. That structure supports a clear, professional, and
                  accountable operating model as the business grows.
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 shadow-2xl md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                Brand Character
              </p>
              <div className="mt-5 grid gap-6 md:grid-cols-3">
                {[
                  "Professional presentation that feels more credible than a simple flyer or social post.",
                  "A direct service offer centred on carpets, sofas, and room-by-room cleaning.",
                  "Company registration details that make the business feel legitimate from the first visit.",
                ].map((item) => (
                  <div key={item} className="rounded-[1.5rem] border border-line bg-canvas/80 p-5 text-sm leading-7 text-ink/72">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
