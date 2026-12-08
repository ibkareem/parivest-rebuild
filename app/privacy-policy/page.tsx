import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { PrivacySectionContent } from "./PrivacySectionContent";

export const metadata: Metadata = pageMetadata(
  "Privacy Policy | PariVest Technologies Limited",
  "Read PariVest's Privacy Policy. We are committed to protecting our client's personal information which we obtain to provide our services.",
  "/privacy-policy",
);

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Hero-style intro: copy left, image right */}
      <section className="hero-section privacy-hero">
        <div className="container-shell hero-grid">
          <div className="hero-copy">
            <span className="section-kicker">Legal</span>
            <h1>
              Privacy
              <br />
              <span>Policy.</span>
            </h1>
            <p className="hero-description">
              We are committed to protecting our client&apos;s personal
              information which we obtain to provide our services.
            </p>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-art-orbit orbit-one" aria-hidden="true" />
            <div className="hero-art-orbit orbit-two" aria-hidden="true" />
              <Image
                src="/images/privacyImage.png"
                alt="Illustration representing data privacy and security"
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
          <PrivacySectionContent />
        </Container>
      </Section>
    </>
  );
}
