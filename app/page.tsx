import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import {
  servicePriceGuide,
  siteConfig,
  socialProof,
  trustNotes,
} from "@/content/site";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-24 overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-merseyBlue/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-starGold/10 rounded-full blur-[80px] pointer-events-none" />

        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center py-12">
            <Reveal>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-merseyBlue/30 bg-merseyBlue/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-merseyBlueGlow mb-8 shadow-[0_0_20px_rgba(37,99,235,0.2)]">
                  <Sparkles className="h-4 w-4" />
                  Official & Registered
                </div>

                <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.9] text-white">
                  Mersey <span className="text-merseyBlueGlow">Clean</span> Services
                </h1>

                <p className="mt-8 max-w-xl text-xl text-white/70 leading-relaxed font-sans">
                  {siteConfig.tagline}
                </p>

                <div className="mt-10 flex flex-col sm:flex-row gap-5">
                  <ButtonLink
                    external
                    href={siteConfig.facebook}
                    className="h-14 px-8 text-lg bg-merseyBlue hover:bg-merseyBlue/90 shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all hover:scale-105"
                  >
                    Message on Facebook
                  </ButtonLink>
                  <ButtonLink
                    href="#prices"
                    variant="secondary"
                    className="h-14 px-8 text-lg border-white/20 hover:bg-white/5"
                  >
                    View Price List
                  </ButtonLink>
                </div>

                <div className="mt-12 flex flex-wrap gap-4">
                  {socialProof.map((item) => (
                    <span key={item} className="flex items-center gap-2 text-sm text-white/50 border-r border-white/10 pr-4 last:border-0">
                      <Check className="h-4 w-4 text-merseyBlueGlow" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="relative">
                <div className="relative aspect-square w-full max-w-[500px] mx-auto group">
                  {/* Logo Container with rotating glow */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-merseyBlue/50 via-starGold/30 to-transparent rounded-full animate-pulse opacity-40 blur-3xl" />
                  <div className="relative z-10 rounded-full border border-white/10 p-2 bg-white/[0.03] backdrop-blur-2xl shadow-[0_32px_120px_rgba(0,0,0,0.6)] overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-700">
                    <Image
                      src="/mersey-logo-house.png"
                      alt="Mersey Clean Logo"
                      width={600}
                      height={600}
                      priority
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Floating 20% Off Badge */}
                  <div className="absolute -bottom-8 right-0 sm:-right-8 w-32 h-32 sm:w-40 sm:h-40 bg-starGold/95 rounded-full flex flex-col items-center justify-center shadow-[0_0_50px_rgba(212,175,55,0.4)] border border-white/20 rotate-12 z-20 animate-bounce cursor-pointer hover:scale-110 transition-transform duration-500">
                    <span className="text-black font-black text-3xl sm:text-4xl tracking-tighter">20%</span>
                    <span className="text-black font-bold text-lg sm:text-xl uppercase -mt-2">OFF</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Pricing Section - Mimicking the Ad */}
      <section id="prices" className="py-24 bg-black/40 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.05),_transparent)]" />
        <Container>
          <div className="max-w-4xl mx-auto">
            <Reveal>
              <div className="text-center mb-16">
                <h2 className="font-display text-4xl sm:text-6xl text-white mb-6">Carpet Cleaning Services</h2>
                <p className="text-white/60 text-lg">Clear, upfront pricing with no hidden fees.</p>
              </div>

              <div className="grid gap-4">
                {servicePriceGuide.map((service, index) => (
                  <Reveal key={service} delay={index * 0.05}>
                    <div className="group relative flex items-center justify-between p-6 rounded-2xl border border-white/[0.03] bg-white/[0.01] hover:bg-white/[0.03] hover:border-merseyBlue/30 transition-all duration-500">
                      <div className="flex items-center gap-5">
                        <div className="h-2 w-2 rounded-full bg-merseyBlueGlow shadow-[0_0_12px_#3b82f6]" />
                        <span className="text-xl sm:text-2xl font-medium text-white/90 group-hover:text-white transition-colors">{service.split(' £')[0]}</span>
                      </div>
                      <span className="font-display text-2xl sm:text-4xl text-starGold">£{service.split(' £')[1]}</span>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Sofa Cleaning Special */}
              <div className="mt-12 p-8 rounded-3xl border-2 border-dashed border-white/10 bg-white/[0.01] text-center">
                <p className="text-2xl text-white/80 italic font-display">
                  "Sofa cleaning also available please send us a picture for a free quote"
                </p>
                <div className="mt-6 flex justify-center">
                  <ButtonLink
                    external
                    href={siteConfig.facebook}
                    className="bg-white text-black hover:bg-white/90 px-8 py-4 "
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Get Sofa Quote
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Trust & Company details */}
      <section className="py-24 border-t border-white/5">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <h3 className="font-display text-4xl text-white mb-8">Registered. Trusted.</h3>
                <div className="grid gap-6">
                  {trustNotes.map((note) => (
                    <div key={note} className="flex gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5">
                      <ShieldCheck className="h-6 w-6 text-merseyBlueGlow shrink-0" />
                      <p className="text-white/70 leading-relaxed">{note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="bg-merseyBlue/5 rounded-[2.5rem] p-10 border border-merseyBlue/20 relative overflow-hidden">
                <Star className="absolute -top-10 -right-10 h-40 w-40 text-starGold/10 rotate-12" />
                <h3 className="font-display text-3xl text-white mb-6 relative z-10">Why Choose Us?</h3>
                <ul className="space-y-4 relative z-10">
                  <li className="flex items-center gap-3 text-white/70">
                    <div className="h-1.5 w-1.5 rounded-full bg-starGold" />
                    Professional grade equipment
                  </li>
                  <li className="flex items-center gap-3 text-white/70">
                    <div className="h-1.5 w-1.5 rounded-full bg-starGold" />
                    Fully insured & registered limited company
                  </li>
                  <li className="flex items-center gap-3 text-white/70">
                    <div className="h-1.5 w-1.5 rounded-full bg-starGold" />
                    Local Merseyside service
                  </li>
                  <li className="flex items-center gap-3 text-white/70">
                    <div className="h-1.5 w-1.5 rounded-full bg-starGold" />
                    No hidden costs - prices as advertised
                  </li>
                </ul>
                <div className="mt-8">
                  <p className="text-white/50 text-sm italic font-display">
                    Founded in March 2026 to bring professional standards to every home.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <Container>
          <Reveal>
            <div className="rounded-[3rem] bg-gradient-to-br from-merseyBlue to-blue-900 p-8 lg:p-20 text-center relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="font-display text-5xl sm:text-7xl text-white leading-none mb-8">
                  Ready for a <span className="text-starGold">Fresh</span> start?
                </h2>
                <p className="text-white/80 text-xl mb-12">
                  Check out our 20% off offer today. Message us on Facebook for availability and sofa quotes.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-6">
                  <ButtonLink
                    external
                    href={siteConfig.facebook}
                    className="h-16 px-10 text-xl bg-white text-black hover:bg-white/90"
                  >
                    Book Now on Facebook
                  </ButtonLink>
                  <Link
                    href="/about"
                    className="h-16 px-10 text-xl flex items-center justify-center text-white font-semibold hover:underline"
                  >
                    About the Company <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
