import type { Metadata } from "next";

import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Placeholder privacy policy content for the Mersey Clean Services marketing website.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        description="This placeholder policy is written for a frontend-only informational site and should be reviewed before going live."
        eyebrow="Privacy"
        title="Privacy policy placeholder"
      />
      <section className="pt-20">
        <Container>
          <div className="prose-legal rounded-[2rem] border border-line/70 bg-white/88 p-8 shadow-soft md:p-10">
            <p>
              Mersey Clean Services respects visitor privacy. This website is designed as an information-only
              frontend and does not require user accounts, backend submissions, or payment details.
            </p>
            <h2>Information collection</h2>
            <p>
              By default, the site does not collect personal information through server-side forms.
              If a visitor chooses to contact Mersey Clean Services through Facebook or any future direct contact channel,
              platforms, any information shared in those channels will be handled outside this
              website.
            </p>
            <h2>Cookies and analytics</h2>
            <p>
              No analytics or advertising trackers are included in this codebase. If that changes in
              future, this policy should be updated before deployment.
            </p>
            <h2>Third-party platforms</h2>
            <p>
              Links to external services, including Facebook, are provided for convenience. Those
              platforms operate under their own privacy policies and terms.
            </p>
            <h2>Contact</h2>
            <p>
              For policy-related questions, update this page with the company&apos;s preferred privacy
              contact details before publishing.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
