import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  ChartNoAxesCombined,
  CircleHelp,
  FileCheck2,
  Globe2,
  Landmark,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { AppStoreButtons } from "@/components/AppStoreButtons";
import { ProductCard } from "@/components/sections/ProductCard";
import { Stat } from "@/components/Stat";
import { Testimonial } from "@/components/Testimonial";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Grid } from "@/components/ui/Grid";
import { Section } from "@/components/ui/Section";
import { products, testimonials } from "@/lib/content";
import { OverviewCard } from "./OverviewCard";
import { Stagger, StaggerItem } from "./Stagger";
import { FadeIn } from "./FadeIn";

export function ProductOverview({
  includeAll = true,
}: {
  includeAll?: boolean;
}) {
  const items = includeAll ? products : products.slice(0, 2);
  return (
    <Section id="products">
      <Container>
        <div className="section-heading-row">
          <div>
            <span className="section-kicker">Choose your direction</span>
            <h2>Investment & Savings Products.</h2>
            <p>
              Explore investment and savings options designed around different
              goals, currencies and time horizons.
            </p>
          </div>
          <Link className="text-link section-heading-link" href="/products">
            View all products <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <Stagger>
          <Grid columns={2}>
            {items.map((item) => (
              <StaggerItem key={item.title}>
                <ProductCard {...item} />
              </StaggerItem>
            ))}
          </Grid>
        </Stagger>
      </Container>
    </Section>
  );
}

export function HowItWorksPreview() {
  const steps = [
    {
      title: "Invest In UK Real Estate",
      text: "Where your investment meets real growth — earn in Pounds or Naira.",
      image: "/images/invest.png",
      width: 228,
      height: 227,
      color: "text-primary",
      hoverColor: "hover:bg-primary",
      hoverText: "hover:text-white",
    },
    {
      title: "Save Easy. Earn More. Live Better.",
      text: "Save from anywhere in the world.",
      image: "/images/save.png",
      width: 228,
      height: 227,
      color: "text-primary",
      hoverColor: "hover:bg-primary-hover",
      hoverText: "hover:text-white",
    },
    {
      title: "Protect Your Capital",
      text: "PariVest can help you protect your money from currency devaluation and inflation.",
      image: "/images/protect.png",
      width: 241,
      height: 163,
      color: "text-warning",
      hoverColor: "hover:bg-warning",
      hoverText: "hover:text-white",
    },
    {
      title: "Flexibility",
      text: "Earn returns in Pounds or Naira. With PariVest, the choice is yours.",
      image: "/images/flexibility.png",
      width: 216,
      height: 180,
      color: "text-primary",
      hoverColor: "hover:bg-primary",
      hoverText: "hover:text-white",
    },
    {
      title: "Security & Trust",
      text: "All client funds are held with Securities and Exchange Commission (SEC) regulated entities.",
      image: "/images/save.png",
      width: 228,
      height: 227,
      color: "text-success",
      hoverColor: "hover:bg-success",
      hoverText: "hover:text-white",
    },
    {
      title: "Real Estate Mgt",
      text: "Expert-managed UK property investments that protect, grow, and unlock wealth worldwide.",
      image: "/images/real.png",
      width: 199,
      height: 158,
      color: "text-muted",
      hoverColor: "hover:bg-text",
      hoverText: "hover:text-white",
    },
  ];

  return (
    <Section tone="soft">
      <Container>
        <FadeIn>
          <div className="section-heading centered-heading">
            <span className="section-kicker">A clear journey</span>
            <h2>Start Investing And Saving With PariVest.</h2>
            <p>Grow your money, grow with us — explore our products today.</p>
          </div>
        </FadeIn>

        <div className="steps-grid">
          {steps.map((step, i) => (
            <StaggerItem key={step.title}>
              <OverviewCard
                title={step.title}
                description={step.text}
                image={step.image}
                width={step.width}
                height={step.height}
                variant={i === 1 ? "primary" : "default"}
              />
            </StaggerItem>
          ))}
        </div>

        <div className="center-action">
          <Button href="/how-it-works" variant="secondary">
            Get Started
            <ArrowUpRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </Section>
  );
}

export function CurrencySection() {
  return (
    <Section>
      <Container>
        <div className="currency-panel">
          <FadeIn className="currency-copy">
            <span className="section-kicker">Think across currencies</span>
            <h2>Your goals don’t stop at one border.</h2>
            <p>
              PariVest brings together Naira and Pound-denominated options in
              one app. For each plan, check how contributions are converted,
              which currency your balance is held in and how payouts are made.
            </p>
            <Link className="text-link" href="/products">
              Compare product options{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </FadeIn>
          <FadeIn
            delay={0.15}
            className="currency-visual"
            aria-label="Naira and Pounds currency symbols connected by an exchange path"
          >
            <div className="currency-disc naira">
              ₦<small>NGN</small>
            </div>
            <div className="currency-path">
              <span />
              <ArrowUpRight size={20} aria-hidden="true" />
            </div>
            <div className="currency-disc pound">
              £<small>GBP</small>
            </div>
            <div className="currency-caption">
              Clear terms before you commit
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}

export function TrustPreview() {
  return (
    <Section tone="dark">
      <Container>
        <div className="trust-grid">
          <FadeIn className="trust-copy">
            <span className="section-kicker">Trust starts with clarity</span>
            <h2>Know who’s involved. Know what you’re signing up for.</h2>
            <p>
              The current PariVest website identifies Futureview Asset
              Management Limited as the fund-holding entity and publishes
              company registration details. We bring these details closer to the
              decision point, with a clear reminder to read each product’s own
              terms and risk disclosures.
            </p>
            <Link className="text-link text-link-light" href="/security">
              Explore trust & security{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </FadeIn>
          <Stagger className="trust-points">
            <StaggerItem>
              <span>
                <Landmark size={20} aria-hidden="true" />
              </span>
              <div>
                <strong>Fund-holding entity</strong>
                <p>
                  Futureview Asset Management Limited, as identified in the
                  current PariVest FAQ.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <span>
                <FileCheck2 size={20} aria-hidden="true" />
              </span>
              <div>
                <strong>Published registration details</strong>
                <p>
                  CAC RC 1776756 and Cooperative Society Licence No. 18052, as
                  published on the current website.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <span>
                <ShieldCheck size={20} aria-hidden="true" />
              </span>
              <div>
                <strong>Risk information up front</strong>
                <p>
                  Investment values can fall. Returns are not guaranteed, and
                  plan terms matter.
                </p>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
        <div className="partner-reference-band">
          <span className="partner-reference-label">
            Organisations named in the current website partner panel
          </span>
          <div className="partner-wordmarks">
            <span>Futureview</span>
            <span>NDPC</span>
            <span>flutterwave</span>
            <span>CyberPay</span>
          </div>
          <p>
            Names are shown as text, not recreated logos. Confirm each
            organisation's current role and brand-use permission before launch.
          </p>
        </div>
      </Container>
    </Section>
  );
}

export function TestimonialsSection() {
  return (
    <Section>
      <Container>
        <FadeIn>
          <div className="section-heading">
            <span className="section-kicker">Testimonies</span>
            <h2>What Our Investors Are Saying.</h2>
          </div>
        </FadeIn>
        <Grid columns={3}>
          {testimonials.map((item) => (
            <Testimonial key={item.name} {...item} image={item.image} />
          ))}
        </Grid>
      </Container>
    </Section>
  );
}

export function FAQPreview() {
  return (
    <Section tone="soft">
      <Container>
        <div className="faq-preview-grid">
          <div>
            <span className="section-kicker">Questions, answered</span>
            <h2>Before you take the next step.</h2>
            <p>
              Understand how the app works, the available products and the rules
              that apply to withdrawals and returns.
            </p>
            <Link className="text-link" href="/faq">
              Visit all FAQs <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          {/* <FAQAccordion items={faqs.slice(0, 5)} /> */}
        </div>
      </Container>
    </Section>
  );
}

export function FinalAppCTA() {
  return (
    <Section spacing="md">
      <Container>
        <div className="final-cta">
          <div>
            <span className="section-kicker">Take a closer look</span>
            <h2>Explore PariVest on your phone.</h2>
            <p>Review the products and their latest terms in the app now.</p>
          </div>
          <AppStoreButtons />
        </div>
      </Container>
    </Section>
  );
}

export function ProductStats() {
  return (
    <Section tone="soft" spacing="sm">
      <Container>
        <div className="stats-row">
          <Stat value="4" label="Product options" />
          <Stat value="2" label="Currencies referenced" />
          <Stat value="1" label="Place to track your plans" />
        </div>
      </Container>
    </Section>
  );
}

export function BenefitsList() {
  const benefits = [
    {
      icon: Globe2,
      title: "Access beyond borders",
      text: "Explore a UK property-linked investment option from the PariVest app.",
    },
    {
      icon: Banknote,
      title: "Choose a currency path",
      text: "Review Naira and Pound options with plan-specific conversion and payout information.",
    },
    {
      icon: BadgeCheck,
      title: "Understand the details",
      text: "See minimums, durations and withdrawal conditions before proceeding.",
    },
  ];
  return (
    <div className="benefits-list">
      {benefits.map(({ icon: Icon, title, text }) => (
        <div key={title}>
          <span>
            <Icon size={21} aria-hidden="true" />
          </span>
          <div>
            <strong>{title}</strong>
            <p>{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SupportBand() {
  return (
    <div className="support-band">
      <span className="support-band-icon">
        <CircleHelp size={22} aria-hidden="true" />
      </span>
      <div>
        <strong>Need help choosing what to read next?</strong>
        <p>Our support team can point you to the right product information.</p>
      </div>
      <Link href="/contact" className="text-link">
        Contact support <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}
