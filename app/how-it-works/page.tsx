import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, Download, FileSearch, Wallet } from "lucide-react";
import { AppStoreButtons } from "@/components/AppStoreButtons";
import { PageIntro } from "@/components/PageIntro";
import { BenefitsList, FinalAppCTA, SupportBand } from "@/components/HeroContentSections";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, siteUrlForSchema } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("How PariVest Works | From signup to tracking", "Learn how to create a PariVest account, review product terms, fund a wallet and track an investment or savings plan.", "/how-it-works");

const steps = [
  { number: "01", icon: Download, title: "Create your account", description: "Download PariVest, register with your details and complete the identity-verification steps needed to access the app." },
  { number: "02", icon: FileSearch, title: "Understand the product", description: "Compare the available investment and savings options. Check the plan currency, minimum amount, duration, payment schedule, fees and withdrawal rules." },
  { number: "03", icon: Wallet, title: "Fund your wallet", description: "Follow the in-app instructions to fund your wallet using an available payment method. Confirm any conversion rate and charges presented before proceeding." },
  { number: "04", icon: BadgeCheck, title: "Confirm and track", description: "Read and accept the applicable plan documents, then monitor your plan and payment information from your PariVest dashboard." },
];

const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrlForSchema }, { "@type": "ListItem", position: 2, name: "How it works", item: `${siteUrlForSchema}/how-it-works` }] };

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd data={breadcrumb} />
      <PageIntro eyebrow="The PariVest journey" title="A clear process. A considered decision." description="Know what happens at each step, from opening your account to tracking a savings or investment plan."><AppStoreButtons /></PageIntro>
      <Section>
        <Container>
          <div className="process-list">
            {steps.map(({ number, icon: Icon, title, description }) => <article key={number} className="process-row"><span className="process-number">{number}</span><span className="process-icon"><Icon size={25} aria-hidden="true" /></span><div><h2>{title}</h2><p>{description}</p></div><ArrowRight className="process-arrow" size={21} aria-hidden="true" /></article>)}
          </div>
        </Container>
      </Section>
      <Section tone="soft"><Container><div className="two-column-section"><div><span className="section-kicker">A few things to check first</span><h2>Make the details part of your decision.</h2><p>Different products have different rules. Confirm the details that affect your money and timeline before you submit an instruction.</p></div><BenefitsList /></div><SupportBand /></Container></Section>
      <FinalAppCTA />
    </>
  );
}
