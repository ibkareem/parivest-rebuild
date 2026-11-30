import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { HeroBadge } from "@/components/HeroBadge";
import { AppStoreButtons } from "@/components/AppStoreButtons";

export function Hero() {
  return (
    <section className="hero-section">
      <div className="container-shell hero-grid">
        <div className="hero-copy">
          <HeroBadge>No. 1 for UK Real Estate Investment in Nigeria.</HeroBadge>
          <h1>
            Invest in Naira.
            <br />
            <span>Earn in Pounds.</span>
          </h1>
          <p className="hero-description">
            {" "}
            Invest without borders, live without limits.
            <br /> Invest in Naira and earn in Pounds.
          </p>
          {/* <div className="hero-actions">
            <Link href="/download" className="button button-primary button-lg">
              Get started <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link
              href="/products"
              className="button button-secondary button-lg"
            >
              Explore products <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div> */}
          <div className="hero-store-row">
            <AppStoreButtons compact />
          </div>
        </div>
        <div className="hero-art-wrap">
          <div className="hero-art-orbit orbit-one" aria-hidden="true" />
          <div className="hero-art-orbit orbit-two" aria-hidden="true" />
          <Image
            src="/images/heroImage.png"
            alt="Illustration showing a UK property portfolio connected to Naira and Pounds currency symbols"
            width={700}
            height={620}
            priority
            sizes="(max-width: 767px) 92vw, (max-width: 1199px) 48vw, 580px"
            className="hero-art"
          />
          {/* <div className="hero-float-card float-currency"><span className="float-icon">₦</span><span><small>Start in</small><strong>Naira</strong></span><span className="float-arrow">↗</span></div>
          <div className="hero-float-card float-pound"><span className="float-icon pound">£</span><span><small>Invest across</small><strong>Pounds</strong></span><span className="float-arrow">↗</span></div> */}
        </div>
      </div>
      {/* <div className="container-shell hero-bottom-row">
        <span>Built around your financial goals</span>
        <span className="hero-bottom-line" aria-hidden="true" />
        <span>Investment · Savings · Transparency</span>
      </div> */}
    </section>
  );
}
