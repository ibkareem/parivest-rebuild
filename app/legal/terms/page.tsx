import type { Metadata } from "next";
import { LegalSummary } from "@/components/LegalSummary";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("Terms of Use | PariVest", "Read the main topics that should be covered in PariVest website terms and customer agreements. The live signed product terms take precedence.", "/legal/terms");

export default function TermsPage() {
  return <LegalSummary title="Terms of use" updated="29 November 2026" intro="The summary below outlines topics that should be addressed in the complete website terms. Customers must review the current product agreement and risk disclosures in the PariVest app before making a commitment." sections={[
    { heading: "Using the website and app", body: "The full terms should explain account eligibility, identity verification, acceptable use, account security responsibilities, service availability and when PariVest may restrict or suspend access." },
    { heading: "Investment and savings products", body: "Each product is governed by its own agreement and disclosure. The complete terms should define the parties, product structure, currency denomination, contribution and funding mechanics, payment schedule, fees, maturity, withdrawal and termination rules." },
    { heading: "Risk and returns", body: "Investment returns are not guaranteed. The full documents should describe market, property, currency, counterparty, liquidity and operational risks relevant to each product. Any rate or illustration must state its assumptions and whether it is fixed, variable, gross or net." },
    { heading: "Payments and withdrawals", body: "The approved terms should specify payment providers, processing windows, fees, failed or reversed payments, withdrawal cut-off times, source-of-funds rules and the treatment of requests made outside stated operating hours." },
    { heading: "Complaints and disputes", body: "Publish the current complaints process, escalation contacts, applicable law and dispute-resolution route. Those details must be confirmed by PariVest's legal and compliance advisers." },
    { heading: "Contact", body: "For general questions, email support@parivest.com. The relevant product agreement and any signed customer documents should be reviewed alongside this website information." },
  ]} />;
}
