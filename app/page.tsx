import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Partners } from "@/components/Partners";
import {
  FAQPreview,
  FinalAppCTA,
  HowItWorksPreview,
  ProductOverview,
  ProductStats,
  TestimonialsSection,
  TrustPreview,
} from "@/components/HeroContentSections";
import { MobileAppBar } from "@/components/MobileAppBar";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { BannerCard } from "@/components/BannerCard";

export const metadata: Metadata = pageMetadata(
  "PariVest Technologies Limited - Earn Pounds on your Naira Investments",
  "Invest in a portfolio of UK real estate in Naira and receive regular fixed returns in Pounds. Download our mobile app to start today",
  "/",
);

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is PariVest?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "PariVest is a digital platform for investment and savings products, including a UK real-estate investment option, a Naira fixed-income option, Flexi-Save and Target Saver.",
      },
    },
    {
      "@type": "Question",
      name: "Can I invest in UK real estate using Naira?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The FI UK Real Estate product is described as allowing customers to fund an investment in Naira and earn returns in Pounds. Review the applicable plan terms and risks before funding.",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeFaqSchema} />
      <Hero />
      {/* <ProductStats /> */}
      <ProductOverview />
      <HowItWorksPreview />
      <BannerCard
        image="/images/banner-mockup.png"
        text="Invest on your terms — starting from just ₦10,000, with the freedom to add more whenever you choose."
      />
      {/* <TrustPreview /> */}
      <TestimonialsSection />
      <Partners />
      {/* <FAQPreview /> */}
      <FinalAppCTA />
      <MobileAppBar />
    </>
  );
}
