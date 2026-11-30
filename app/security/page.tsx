import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileCheck2, Landmark, LockKeyhole, ShieldAlert } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Container } from "@/components/ui/Container";
import { Grid } from "@/components/ui/Grid";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { companyDetails } from "@/lib/content";
import { pageMetadata, siteUrlForSchema } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata("PariVest Trust & Security | Custody, Risk and Compliance", "Review the company and fund-holding details published by PariVest, plus the important risk and due-diligence questions to ask before investing.", "/security");

const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrlForSchema }, { "@type": "ListItem", position: 2, name: "Trust & security", item: `${siteUrlForSchema}/security` }] };

export default function SecurityPage() {
  return (
    <>
      <JsonLd data={breadcrumb} />
      <PageIntro eyebrow="Trust & security" title="Understand the structure behind the product." description="Trust should come from documents you can inspect, not broad assurances. Here are the details PariVest currently publishes and the questions worth confirming before funding a plan." />
      <Section>
        <Container>
          <Grid columns={2}>
            <Card className="security-card"><span className="detail-icon"><Landmark size={22} aria-hidden="true" /></span><h2>Fund-holding entity</h2><p>The current PariVest FAQ states that client funds are held by <strong>{companyDetails.fundsCustodian}</strong>, described there as a Securities and Exchange Commission-regulated entity.</p><p className="small-note">Before relying on this statement, request current account/custody details and confirm the entity's role in the specific product documents.</p></Card>
            <Card className="security-card"><span className="detail-icon blue"><FileCheck2 size={22} aria-hidden="true" /></span><h2>Published company identifiers</h2><p>PariVest's current website publishes CAC RC {companyDetails.cac} and Cooperative Society Licence No. {companyDetails.cooperativeLicence}.</p><p className="small-note">A company registration or cooperative licence should not be treated as evidence of approval for every investment activity or product.</p></Card>
            <Card className="security-card"><span className="detail-icon orange"><LockKeyhole size={22} aria-hidden="true" /></span><h2>Data and account security</h2><p>The platform requests identity and bank information for verification and payment processing. Review the full privacy notice to understand what is collected, why it is used, and how to exercise your data rights.</p><p className="small-note">The final production deployment should publish the complete, current privacy notice and data-protection contact.</p></Card>
            <Card className="security-card"><span className="detail-icon purple"><ShieldAlert size={22} aria-hidden="true" /></span><h2>Investment and property risk</h2><p>Investment values can move and returns are not guaranteed. Property, currency, counterparty, liquidity, concentration and operational risks may affect the outcome.</p><p className="small-note">Ask for the current property/portfolio information, insurer and policy scope where insurance is referenced.</p></Card>
          </Grid>
          <div className="risk-panel"><ShieldAlert size={21} aria-hidden="true" /><div><strong>Important distinction</strong><p>This page is not a regulatory opinion or a guarantee of capital protection. Verify every licence, custody relationship, insurance policy and product disclosure directly before publication and before making an investment decision.</p></div></div>
          <div className="security-cta"><div><h2>Need a document or clarification?</h2><p>Contact PariVest support for current product agreements, custody details and risk disclosures.</p></div><Link href="/contact" className="button button-primary">Contact support <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
        </Container>
      </Section>
    </>
  );
}
