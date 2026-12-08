import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Handshake, Layers3 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Grid } from "@/components/ui/Grid";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/FadeIn";
import { companyDetails } from "@/lib/content";
import { pageMetadata, siteUrlForSchema } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";

export const metadata: Metadata = pageMetadata(
  "About PariVest | A Fintech for Cross-Currency Goals",
  "Learn about PariVest Technologies Limited and its investment and savings platform for customers exploring Naira and Pound-denominated options.",
  "/about",
);

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrlForSchema },
    {
      "@type": "ListItem",
      position: 2,
      name: "About",
      item: `${siteUrlForSchema}/about`,
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumb} />

      {/* Hero-style intro: copy left, image right — mirrors home Hero */}
      <section className="hero-section about-hero">
        <div className="container-shell hero-grid">
          <div className="hero-copy">
            <span className="section-kicker">About PariVest</span>
            <h1>
              Empowering You To Grow
              <br />
              <span>And Manage Your Finances.</span>
            </h1>
            <p className="hero-description">
              PariVest is a real estate investment management company that makes
              UK property investment accessible and rewarding. Invest using
              Naira and earn returns in Pounds — starting with as little as
              ₦10,000 or £10.
            </p>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-art-orbit orbit-one" aria-hidden="true" />
            <div className="hero-art-orbit orbit-two" aria-hidden="true" />
              <Image
                src="/images/aboutImage.png"
                alt="Illustration representing PariVest's mission and cross-currency investment approach"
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
          <div className="about-story-grid">
            <div>
              <span className="section-kicker">Why we exist</span>
              <h2>More clarity between your goals and your options.</h2>
            </div>
            <div className="prose-block">
              <p>
                Unlike traditional real estate platforms that demand large
                upfront payments and long-term commitments, we remove the
                barriers and open the doors to global property investment for
                everyone.
              </p>
              <p>
                For decades, real estate has been one of the world’s safest and
                most reliable asset classes. At PariVest, we bring this
                opportunity to a wider audience by simplifying the process — no
                physical asset ownership, no management hassle, just smart
                investing made easy.
              </p>
              <p>
                Our mission is simple: to help you build a secure financial
                future through innovative real estate-focused investment
                products.
              </p>
            </div>
          </div>
          <Grid columns={3}>
            <Card className="about-value-card">
              <span className="detail-icon">
                <Compass size={22} aria-hidden="true" />
              </span>
              <h3>Clarity you can act on</h3>
              <p>
                Currency, timeline, fees and access rules are laid out plainly —
                so you can compare options and choose with confidence, not
                guesswork.
              </p>
            </Card>
            <Card className="about-value-card">
              <span className="detail-icon blue">
                <Layers3 size={22} aria-hidden="true" />
              </span>
              <h3>Options for every goal</h3>
              <p>
                Whether you&apos;re building pounds from naira or growing
                savings closer to home, each PariVest product is designed for a
                different purpose — with terms that match.
              </p>
            </Card>
            <Card className="about-value-card">
              <span className="detail-icon orange">
                <Handshake size={22} aria-hidden="true" />
              </span>
              <h3>A team in your corner</h3>
              <p>
                Real people, reachable when it matters. Every plan comes with
                the documents that govern it — and someone to talk to when you
                have questions.
              </p>
            </Card>
          </Grid>
        </Container>
      </Section>

      {/* <Section tone="soft">
        <Container>
          <div className="company-facts">
            <div>
              <span className="section-kicker">Company details</span>
              <h2>Who you are dealing with.</h2>
              <p>
                These identifiers are reproduced from the current PariVest
                website and should be verified against the latest corporate and
                licensing records before publication.
              </p>
              <Link href="/security" className="text-link">
                View trust and security details{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <dl>
              <div>
                <dt>Legal entity</dt>
                <dd>{companyDetails.name}</dd>
              </div>
              <div>
                <dt>CAC registration number</dt>
                <dd>RC {companyDetails.cac}</dd>
              </div>
              <div>
                <dt>Cooperative Society Licence</dt>
                <dd>{companyDetails.cooperativeLicence}</dd>
              </div>
              <div>
                <dt>Registered office published</dt>
                <dd>{companyDetails.address}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </Section> */}
    </>
  );
}
