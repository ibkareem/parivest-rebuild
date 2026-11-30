import Link from "next/link";
import { ArrowUpRight, Building2, PiggyBank, Wallet, Target } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  property: Building2,
  fixed: Wallet,
  flexi: PiggyBank,
  target: Target,
};

export function ProductCard({ title, description, tag, icon, href, terms }: {
  title: string;
  description: string;
  tag: string;
  icon: keyof typeof iconMap;
  href: string;
  terms: string;
}) {
  const Icon = iconMap[icon];
  return (
    <article className="product-card">
      <div className="product-card-top"><span className="product-icon"><Icon size={22} aria-hidden="true" /></span><span className="eyebrow-tag">{tag}</span></div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="product-terms">{terms}</div>
      <Link className="text-link" href={href}>Explore product <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </article>
  );
}
