import type { Metadata } from "next";
import { MoveRight } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { servicePriceGuide, services, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Mersey Clean Services pricing and service details for carpets, sofa cleaning, and home cleaning support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        aside={
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              Price guide
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-ink/72">
              {servicePriceGuide.map((item) => (
                <li key={item} className="border-b border-line/70 pb-3 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        }
        description="These service details are based on the ad content you shared, with room-by-room carpet-cleaning prices and sofa cleaning handled through a free quote request."
        eyebrow="Services"
        title="Carpet and sofa cleaning services with clear advertised pricing."
      />

      <section className="pt-20">
        <Container>
          <div className="grid gap-6">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.08}>
                <article className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 shadow-2xl lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                  <div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-merseyBlue/10 text-merseyBlueGlow">
                      <service.icon className="h-5 w-5" />
                    </span>
                    <h2 className="mt-6 font-display text-4xl text-white">{service.title}</h2>
                    <p className="mt-4 text-base leading-8 text-white/70">{service.description}</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {service.points.map((point) => (
                      <div key={point} className="rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-5 text-sm leading-7 text-white/70">
                        {point}
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.18}>
            <div className="mt-8 rounded-[2rem] border border-white/10 bg-merseyBlue/10 p-8 text-white shadow-2xl">
              <h2 className="font-display text-4xl">Need a tailored scope?</h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/72">
                Sofa cleaning is quote-led. Send a picture through Facebook Messenger and the job can
                be assessed before confirming price and scheduling.
              </p>
              <div className="mt-8">
                <ButtonLink external href={siteConfig.facebook} variant="secondary">
                  Discuss your requirements <MoveRight className="ml-2 h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
