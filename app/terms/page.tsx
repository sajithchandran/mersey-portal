import type { Metadata } from "next";

import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Terms",
  description: "Placeholder terms and conditions for the Mersey Clean Services marketing website.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        description="This placeholder content covers basic website usage only and should be replaced with final legal text before publication."
        eyebrow="Terms"
        title="Terms and conditions placeholder"
      />
      <section className="pt-20">
        <Container>
          <div className="prose-legal rounded-[2rem] border border-line/70 bg-white/88 p-8 shadow-soft md:p-10">
            <p>
              These terms apply to the use of the Mersey Clean Services marketing website. The site is intended
              for informational purposes and does not provide online checkout, account access, or
              contractual booking functionality.
            </p>
            <h2>Website use</h2>
            <p>
              Visitors may browse the site and use its contact links for general enquiries. Content
              should not be copied, redistributed, or republished without permission.
            </p>
            <h2>Service information</h2>
            <p>
              Any service descriptions, example pricing, and placeholder testimonials are presented
              for marketing illustration. Final scope, timing, and pricing should be confirmed
              directly with the company.
            </p>
            <h2>External links</h2>
            <p>
              This website may link to third-party platforms. Mersey Clean Services is not responsible for their
              content, availability, or practices.
            </p>
            <h2>Updates</h2>
            <p>
              These terms may be revised as the business and website evolve. Insert the final review
              date and approved legal wording before launch.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
