import Link from "next/link";
import { ArrowUpRight, FileWarning } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function LegalSummary({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: { heading: string; body: string }[] }) {
  return <><section className="legal-intro"><Container><span className="section-kicker">Legal information</span><h1>{title}</h1><p>{intro}</p><span className="legal-updated">Draft content prepared for review · {updated}</span></Container></section><Section><Container><div className="legal-notice"><FileWarning size={21} aria-hidden="true" /><div><strong>Publication check required</strong><p>This is a website content framework, not a substitute for PariVest’s full legal documents. Replace or approve it with the current counsel-reviewed policy before publishing. The live policy and signed customer agreement should govern.</p></div></div><article className="legal-article">{sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}</article><div className="legal-help"><p>Questions about this information?</p><Link href="/contact" className="text-link">Contact PariVest support <ArrowUpRight size={16} aria-hidden="true" /></Link></div></Container></Section></>;
}
