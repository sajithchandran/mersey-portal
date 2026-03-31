import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { footerLinks, navigation, siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="pb-10 pt-20">
      <Container>
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] px-8 py-10 text-white shadow-2xl md:px-10">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55">
                {siteConfig.name}
              </p>
              <h2 className="mt-5 max-w-md font-display text-4xl leading-tight">
                Calm presentation. High standards. Professional trust.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-white/72">
                {siteConfig.description}
              </p>
              <div className="mt-8">
                <ButtonLink href="/contact" variant="secondary">
                  Contact Mersey
                </ButtonLink>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/45">
                Navigate
              </p>
              <div className="mt-5 grid gap-3">
                {navigation.map((item) => (
                  <Link key={item.href} className="text-sm text-white/72 transition hover:text-white" href={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/45">
                Legal
              </p>
              <div className="mt-5 grid gap-3">
                {footerLinks.map((item) => (
                  <Link key={item.href} className="text-sm text-white/72 transition hover:text-white" href={item.href}>
                    {item.label}
                  </Link>
                ))}
                <Link
                  className="text-sm text-white/72 transition hover:text-white"
                  href={siteConfig.facebook}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Facebook
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
            <p>
              {siteConfig.legalName} · Company No. {siteConfig.companyNumber} · Registered in{" "}
              {siteConfig.region}
            </p>
            <p>Incorporated on {siteConfig.incorporatedDate}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
