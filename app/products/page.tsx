import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Check,
  CircleAlert,
  PiggyBank,
  Target,
  Wallet,
} from "lucide-react";
import { AppStoreButtons } from "@/components/AppStoreButtons";
import { MobileAppBar } from "@/components/MobileAppBar";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageIntro } from "@/components/PageIntro";
import { ProductCard } from "@/components/sections/ProductCard";
import { Container } from "@/components/ui/Container";
import { Grid } from "@/components/ui/Grid";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";
import { faqs, products } from "@/lib/content";
import { pageMetadata, siteUrlForSchema } from "@/lib/metadata";
import Image from "next/image";

export const metadata: Metadata = pageMetadata(
  "PariVest Products | UK Property, Fixed Income & Savings",
  "Compare PariVest's UK real-estate investment, Fixed Income NGN, Flexi-Save and Target Saver options. Check the latest terms in the app.",
  "/products",
);

const productSchemas = products.map((item) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: item.title,
  description: item.description,
  brand: { "@type": "Brand", name: "PariVest" },
  category: item.tag,
}));
const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrlForSchema },
    {
      "@type": "ListItem",
      position: 2,
      name: "Products",
      item: `${siteUrlForSchema}/products`,
    },
  ],
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={[...productSchemas, breadcrumb]} />
      <PageIntro
        eyebrow="Investment & savings"
        title="Find a plan that fits your priorities."
        description="Start Investing And Saving With PariVest.
Grow your wealth the smart way."
      >
        <AppStoreButtons />
      </PageIntro>
      <Section>
        <Container>
          <div className="section-heading">
            <span className="section-kicker">Our Products</span>
            <h2>Build a portfolio with purpose.</h2>
            {/* <p>
              These products are different by currency, holding period and
              access rules. They are not interchangeable.
            </p> */}
          </div>
          <Grid columns={2}>
            <div id="uk-real-estate" className="product-detail-card">
              <div className="detail-icon">
                <Building2 size={23} aria-hidden="true" />
              </div>
              <span className="eyebrow-tag">UK property investment</span>
              <h3>FI UK Real Estate</h3>
              <p>
                Invest in our portfolio of UK real estate with naira and receive
                your returns in pounds.
              </p>
              <ul>
                <li>
                  Convert your naira to pounds and get fantastic returns in
                  pounds.
                </li>
                <li>Invest from 6 to 24 months.</li>
                <li>Earn up to 12% per annum in pounds.</li>
                <li>Receive quarterly interest payments to your wallet.</li>
                <li>No withdrawal before maturity.</li>
                <li>Minimum investment of £10.</li>
              </ul>
              <p className="product-detail-footnote">
                <Image src="/images/uk.png" alt="flag" width={56} height={56} />
                {/* Review investment currency, FX conversion rate, payout currency,
                fees and the property / portfolio risk disclosures for the
                selected plan. */}
              </p>
            </div>
            <div id="fixed-income" className="product-detail-card">
              <div className="detail-icon blue">
                <Wallet size={23} aria-hidden="true" />
              </div>
              <span className="eyebrow-tag">Naira investment</span>
              <h3>Fixed Income NGN</h3>
              <p>
                Invest in our Fixed Income Naira product and receive your
                returns in Naira.
              </p>
              <ul>
                <li>Invest in naira and get fantastic returns in naira.</li>
                <li>Invest from 6 to 12 months.</li>
                <li>Earn up to 22% per annum in naira.</li>
                <li>Receive quarterly interest payments to your wallet.</li>
                <li>No withdrawal before maturity.</li>
                <li>Minimum investment of N10,000.</li>
              </ul>
              <Image src="/images/ng.png" alt="flag" width={56} height={56} />
            </div>
            <div id="flexi-save" className="product-detail-card">
              <div className="detail-icon orange">
                <PiggyBank size={23} aria-hidden="true" />
              </div>
              <span className="eyebrow-tag">Flexible savings</span>
              <h3>Flexi-Save</h3>
              <p>
                Our Flexi-Save plans let you save in Pounds or Naira, directly
                from your wallet. Contribute as much or as little as you want,
                whenever you choose.
              </p>
              <ul>
                <li>Save in pounds or naira for as long as you want.</li>
                <li>Pay from your pounds or naira wallet.</li>
                <li>Earn up to 12% compound interest on your money.</li>
                <li>You get one free withdrawal every month.</li>
                <li>
                  Pay a small fee on subsequent withdrawals within the same
                  month.
                </li>
                <li>
                  An initial 30 days withdrawal restriction is placed on all new
                  plans.
                </li>
              </ul>
              <p className="product-detail-footnote">
                <Image
                  src="/images/nguk.png"
                  alt="flag"
                  width={56}
                  height={56}
                />
              </p>
            </div>
            <div id="target-saver" className="product-detail-card">
              <div className="detail-icon purple">
                <Target size={23} aria-hidden="true" />
              </div>
              <span className="eyebrow-tag">Goal-based savings</span>
              <h3>Target Saver</h3>
              <p>
                Turn your goals into reality with our Target Saver plans. Save
                in Pounds or Naira — for a new car, rent, or that special
                purchase — and hit your target with ease
              </p>
              <ul>
                <li>
                  Set your savings goals and we will work out a plan that suits
                  your needs.
                </li>
                <li>Create plans from 3 to 36 months.</li>
                <li>Earn up to 16% compound interest on your money.</li>
                <li>
                  Make regular payments from your naira or pounds wallets.
                </li>
                <li>
                  If you miss a payment, we will tell you the amount to pay to
                  get back on track.
                </li>
                <li>
                  Capital and interest are paid into your wallet on maturity.
                </li>
                <li>
                  You can break your plan if you need emergency access to your
                  money.
                </li>
              </ul>
              <p className="product-detail-footnote">
                <Image
                  src="/images/nguk.png"
                  alt="flag"
                  width={56}
                  height={56}
                />
              </p>
            </div>
          </Grid>
          {/* <div className="risk-panel">
            <CircleAlert size={21} aria-hidden="true" />
            <div>
              <strong>Important: read the plan terms before investing.</strong>
              <p>
                Investment values and returns are not guaranteed. Currency
                movements, fees, liquidity restrictions and changes in the value
                of underlying assets can affect outcomes. Past performance is
                not a reliable indicator of future results.
              </p>
            </div>
          </div> */}
        </Container>
      </Section>
      {/* <Section tone="soft">
        <Container>
          <div className="faq-preview-grid">
            <div>
              <span className="section-kicker">Product questions</span>
              <h2>What to understand before funding.</h2>
              <p>
                Start with the practical rules that affect access to your money
                and when returns are paid.
              </p>
              <Link href="/faq" className="text-link">
                More product FAQs <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <FAQAccordion items={faqs.slice(2, 7)} />
          </div>
        </Container>
      </Section> */}
      <Section spacing="md">
        <Container>
          <div className="final-cta">
            <div>
              <span className="section-kicker">See live plan details</span>
              <h2>Get on your mobile device.</h2>
              <p>
                Download from your official app store.
              </p>
            </div>
            <AppStoreButtons />
          </div>
        </Container>
      </Section>
      <MobileAppBar />
    </>
  );
}
