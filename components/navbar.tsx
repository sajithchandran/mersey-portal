"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { navigation, siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-4">
      <Container>
        <div className="rounded-full border border-white/[0.05] bg-black/20 px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-500 hover:border-white/10">
          <div className="flex items-center justify-between gap-4">
            <Link aria-label={`${siteConfig.name} home`} className="group flex items-center gap-3 transition-transform hover:scale-[1.02]" href="/">
              <img src="/mersey-logo-house.png" alt="Mersey Clean Logo" className="h-10 w-10 rounded-full object-cover border border-merseyBlue/30 shadow-[0_0_15px_rgba(30,75,181,0.2)] transition-all group-hover:border-merseyBlue group-hover:shadow-[0_0_20px_rgba(30,75,181,0.4)]" />
              <div>
                <p className="font-display text-2xl leading-none text-white">{siteConfig.name}</p>
                <p className="text-[0.65rem] uppercase tracking-[0.24em] text-white/55">
                  Clean Services
                </p>
              </div>
            </Link>

            <nav className="hidden items-center gap-8 md:flex">
              {navigation.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    className={cn(
                      "text-sm font-medium text-ink/70 transition hover:text-accent",
                      active && "text-accent",
                    )}
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden md:block">
              <ButtonLink href="/contact">Book a conversation</ButtonLink>
            </div>

            <button
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink md:hidden"
              onClick={() => setOpen((value) => !value)}
              type="button"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          {open ? (
            <nav className="mt-4 grid gap-2 border-t border-line/70 pt-4 md:hidden">
              {navigation.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    className={cn(
                      "rounded-2xl px-3 py-2 text-sm font-medium text-ink/72 transition hover:bg-canvas hover:text-accent",
                      active && "bg-canvas text-accent",
                    )}
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <ButtonLink className="mt-2 w-full" href="/contact">
                Book a conversation
              </ButtonLink>
            </nav>
          ) : null}
        </div>
      </Container>
    </header>
  );
}
