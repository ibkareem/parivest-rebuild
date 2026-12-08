import type { Metadata } from "next";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, siteUrlForSchema } from "@/lib/metadata";
import { faqs } from "@/lib/faqData";
import Image from "next/image";

export const metadata: Metadata = pageMetadata(
  "PariVest FAQs | Products, Payouts and Withdrawals",
  "Find answers about PariVest accounts, product options, payment schedules, withdrawals, custody and customer support.",
  "/faq",
);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};
const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrlForSchema },
    {
      "@type": "ListItem",
      position: 2,
      name: "FAQs",
      item: `${siteUrlForSchema}/faq`,
    },
  ],
};

export default function FAQPage() {
  return (
    <>
      <JsonLd data={[faqSchema, breadcrumb]} />

      {/* Hero-style intro: copy left, image right — mirrors home Hero */}
      <section className="hero-section faq-hero">
        <div className="container-shell hero-grid">
          <div className="hero-copy">
            <span className="section-kicker">Help centre</span>
            <h1>
              Frequently Asked
              <br />
              <span>Questions (FAQs).</span>
            </h1>
            <p className="hero-description">
              The PariVest app brings users closer to the world of UK real
              estate from the comfort of their homes. Invest in a portfolio of
              UK real estate and earn returns in pounds. If you prefer to get
              your returns in naira, we have an option for you too.
            </p>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-art-orbit orbit-one" aria-hidden="true" />
            <div className="hero-art-orbit orbit-two" aria-hidden="true" />
              <Image
                src="/images/faqImage.png"
                alt="Illustration representing PariVest help centre and customer support"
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
          <div className="faq-page-layout">
            <div>
              <span className="section-kicker">Earn up to 22% returns</span>
              <h2>Safe And Effortless Investment.</h2>
              <p>
                You determine how much and when to invest. You can start with as
                little as N10,000 and increase your investment at any time.
              </p>
            </div>
            <FAQAccordion items={faqs} />
          </div>
        </Container>
      </Section>
    </>
  );
}
