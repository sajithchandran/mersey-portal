"use client";

import { Copy, Facebook, FileBadge2 } from "lucide-react";
import { useMemo, useState } from "react";

import { ButtonLink } from "@/components/button-link";
import { siteConfig } from "@/content/site";

export function ContactPanel() {
  const [copied, setCopied] = useState(false);

  const enquiryTemplate = useMemo(
    () =>
      [
        "Hello Mersey Clean Services,",
        "",
        "I would like to discuss:",
        "- Service type:",
        "- Location:",
        "- Preferred timing:",
        "- Notes:",
        "",
        "If this is a sofa-cleaning enquiry, I can send a picture for a quote.",
      ].join("\n"),
    [],
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(enquiryTemplate);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-[1.8rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-merseyBlueGlow">Frontend-only contact</p>
      <h2 className="mt-4 font-display text-3xl text-white">Reach out directly</h2>
      <p className="mt-4 text-sm leading-7 text-white/70">
        This website does not send data to a backend. The clearest direct route from your current
        materials is Facebook, especially for sofa-cleaning quotes that start with a photo.
      </p>

      <div className="mt-6 grid gap-3">
        <ButtonLink className="w-full justify-start" external href={siteConfig.facebook}>
          <Facebook className="mr-2 h-4 w-4" />
          Message on Facebook
        </ButtonLink>
        <ButtonLink className="w-full justify-start" href="/about" variant="secondary">
          <FileBadge2 className="mr-2 h-4 w-4" />
          View company details
        </ButtonLink>
      </div>

      <div className="mt-6 rounded-[1.4rem] bg-white/[0.02] border border-white/5 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/40">
          Enquiry template
        </p>
        <pre className="mt-3 overflow-x-auto whitespace-pre-wrap font-sans text-sm leading-7 text-white/80">
          {enquiryTemplate}
        </pre>
        <button
          className="mt-4 inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white/70 transition hover:border-merseyBlue hover:text-merseyBlueGlow"
          onClick={handleCopy}
          type="button"
        >
          <Copy className="mr-2 h-4 w-4" />
          {copied ? "Copied" : "Copy template"}
        </button>
      </div>
    </div>
  );
}
