import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { ReferralSectionContent } from "./ReferralSectionContent";

export const metadata: Metadata = pageMetadata(
  "Referral Policy | PariVest Technologies Limited",
  "Learn about the PariVest Refer & Earn program. Read the eligibility, rewards criteria, and referral process rules.",
  "/referral-policy",
);

export default function ReferralPolicyPage() {
  return (
    <>
      {/* Hero-style intro: copy left, image right */}
      <section className="hero-section referral-hero">
        <div className="container-shell hero-grid">
          <div className="hero-copy">
            <span className="section-kicker">Programs</span>
            <h1>
              Refer & Earn
              <br />
              <span>Policy.</span>
            </h1>
            <p className="hero-description">
              Invite friends and family to PariVest and earn rewards when they
              start their investment or savings journey.
            </p>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-art-orbit orbit-one" aria-hidden="true" />
            <div className="hero-art-orbit orbit-two" aria-hidden="true" />
              <Image
                src="/images/referralImage.png"
                alt="Illustration representing the PariVest Refer and Earn program"
                width={700}
                height={620}
                priority
                sizes="(max-width: 767px) 92vw, (max-width: 1199px) 48vw, 580px"
                className="hero-art"
              />
          </div>
        </div>
      </section>

      <Section>
        <Container>
          <ReferralSectionContent />
        </Container>
      </Section>
    </>
  );
}
