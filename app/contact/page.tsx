import type { Metadata } from "next";
import { MapPin, PhoneCall } from "lucide-react";

import { ContactPanel } from "@/components/contact-panel";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { contactMethods, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Mersey Clean Services directly through WhatsApp and Facebook. No backend form submission.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        description="Use the direct channels below to ask about carpet cleaning, sofa cleaning, or general cleaning support. This site is intentionally frontend-only and does not collect enquiries on a server."
        eyebrow="Contact"
        title="Talk to Mersey Clean Services directly."
      />

      <section className="pt-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <div className="space-y-6">
                {contactMethods.map((method) => (
                  <a
                    key={method.label}
                    className="block rounded-[1.7rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl transition hover:-translate-y-0.5 hover:border-merseyBlue"
                    href={method.href}
                    rel={method.label === "Facebook" || method.label === "WhatsApp" ? "noopener noreferrer" : undefined}
                    target={method.label === "Facebook" || method.label === "WhatsApp" ? "_blank" : undefined}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-merseyBlueGlow">
                      {method.label}
                    </p>
                    <p className="mt-4 font-display text-3xl text-white">{method.value}</p>
                  </a>
                ))}

                <div className="rounded-[1.7rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 text-merseyBlueGlow" />
                    <div>
                      <p className="font-semibold text-white">Service area</p>
                      <p className="mt-2 text-sm leading-7 text-white/70">{siteConfig.location}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex items-start gap-3">
                    <PhoneCall className="mt-1 h-5 w-5 text-merseyBlueGlow" />
                    <div>
                      <p className="font-semibold text-white">Availability</p>
                      <p className="mt-2 text-sm leading-7 text-white/70">
                        Best for direct conversations, photo-led sofa quotes, and service questions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <ContactPanel />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
