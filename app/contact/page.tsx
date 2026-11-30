import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Container } from "@/components/ui/Container";
import { Grid } from "@/components/ui/Grid";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { companyDetails } from "@/lib/content";
import { pageMetadata, siteUrlForSchema } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata("Contact PariVest | Customer Support in Nigeria", "Contact the PariVest customer support team by email, phone or WhatsApp, or find the published office address in Lekki, Lagos.", "/contact");
const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrlForSchema }, { "@type": "ListItem", position: 2, name: "Contact", item: `${siteUrlForSchema}/contact` }] };

export default function ContactPage() {
  return <><JsonLd data={breadcrumb} /><PageIntro eyebrow="Contact us" title="A real person is a message away." description="Reach out for help with your account, product terms, payments or the documents you need to review." /><Section><Container><Grid columns={2}>
    <Card className="contact-card"><span className="detail-icon"><Mail size={22} aria-hidden="true" /></span><h2>Email support</h2><p>Send your question to our support team.</p><a className="text-link" href={`mailto:${companyDetails.email}`}>{companyDetails.email} <ArrowUpRight size={16} aria-hidden="true" /></a></Card>
    <Card className="contact-card"><span className="detail-icon blue"><Phone size={22} aria-hidden="true" /></span><h2>Call support</h2><p>Phone support is listed on the current PariVest website.</p><a className="text-link" href={`tel:${companyDetails.phone}`}>+234 913 256 6810 <ArrowUpRight size={16} aria-hidden="true" /></a></Card>
    <Card className="contact-card"><span className="detail-icon orange"><MessageCircle size={22} aria-hidden="true" /></span><h2>WhatsApp support</h2><p>Message the listed WhatsApp support line.</p><a className="text-link" href="https://wa.me/2348179463542" target="_blank" rel="noopener noreferrer">Start a WhatsApp chat <ArrowUpRight size={16} aria-hidden="true" /></a></Card>
    <Card className="contact-card"><span className="detail-icon purple"><MapPin size={22} aria-hidden="true" /></span><h2>Office address</h2><p>{companyDetails.address}</p><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Plot+78+Block+28+Babatope+Bejide+Crescent+Lekki+Phase+1+Lagos" target="_blank" rel="noopener noreferrer">View location <ArrowUpRight size={16} aria-hidden="true" /></a></Card>
  </Grid></Container></Section></>;
}
