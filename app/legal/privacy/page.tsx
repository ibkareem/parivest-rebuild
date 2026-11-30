import type { Metadata } from "next";
import { LegalSummary } from "@/components/LegalSummary";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("Privacy Policy | PariVest", "Learn what personal information a financial services website may collect, how it is used and how to contact PariVest about privacy matters.", "/legal/privacy");

export default function PrivacyPage() {
  return <LegalSummary title="Privacy policy" updated="29 November 2026" intro="This page describes the topics that the full PariVest privacy notice should explain. The approved notice must reflect the actual data flows, processors, retention periods and user rights that apply to the live service." sections={[
    { heading: "Information collected", body: "The current PariVest FAQ says the app collects identity and bank details for identity verification and withdrawal processing. The final privacy notice should list each category of personal data, whether it is mandatory, the source of the data and the lawful basis for each purpose." },
    { heading: "How information is used", body: "The complete policy should explain how personal data is used for account creation, identity checks, payment processing, customer support, fraud prevention, legal obligations and service improvement. Do not add purposes that the company does not actually perform." },
    { heading: "Service providers and sharing", body: "The approved notice should identify relevant service-provider categories and, where legally required, the named processors or recipients. It should explain cross-border transfers, safeguards and the circumstances in which information may be disclosed to regulators or law-enforcement authorities." },
    { heading: "Retention and security", body: "Publish accurate retention periods or the criteria used to determine them. Describe the safeguards actually implemented; do not claim encryption, certifications or controls unless they have been verified by the security team." },
    { heading: "Your privacy rights", body: "The final notice should explain the rights available under applicable data-protection law, how to make a request, how identity is verified for requests and how to raise a complaint with the relevant authority." },
    { heading: "Contact", body: "For privacy questions, contact support@parivest.com. A dedicated privacy or data-protection contact should be added here once confirmed by the company." },
  ]} />;
}
