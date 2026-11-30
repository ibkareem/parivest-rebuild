import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { AppStoreButtons } from "@/components/AppStoreButtons";
import { CookiePreferencesButton } from "@/components/providers/CookiePreferencesButton";
import Image from "next/image";
import { PartnerButtons } from "./PartnerButtons";
import Socials from "./Socials";
import { Copyright } from "./Copyright";

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Our Blog" },
];

const supportLinks = [
  { href: "/faq", label: "FAQs" },
  { href: "/tutorials", label: "Tutorials" },
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms-and-conditions", label: "Terms and Conditions" },
  { href: "/referral-policy", label: "Refer and Earn T&C" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-shell">
        <div className="footer-main">
          <div className="footer-brand-col">
            <Link className="brand-lockup" href="/" aria-label="PariVest home">
              <Image
                src="/images/logo.png"
                alt="parivest logo"
                width={183}
                height={37}
              />
            </Link>
            <p className="footer-intro">
              A simpler way to explore investment and savings options across
              Naira and Pounds.
            </p>
            <PartnerButtons />
          </div>
          <div className="footer-link-col">
            <h2>Explore</h2>
            {companyLinks.map((link) => (
              <Link href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="footer-link-col">
            <h2>Support & Legal</h2>
            {supportLinks.map((link) => (
              <Link href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
            <CookiePreferencesButton />
          </div>
          <div className="footer-contact-col">
            <h2>Contact Us</h2>
            <a href="mailto:support@parivest.com">
              <Mail size={16} aria-hidden="true" /> support@parivest.com
            </a>
            <a href="tel:+2349132566810">
              <Phone size={16} aria-hidden="true" /> +234 913 256 6810
            </a>
            <a
              href="https://wa.me/2348179463542"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ArrowUpRight size={16} aria-hidden="true" /> WhatsApp support
              +234 817 946 3542
            </a>
            <a
              href="https://wa.me/2347084893600"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ArrowUpRight size={16} aria-hidden="true" /> Call & WhatsApp +234
              708 489 3600
            </a>
            <p>
              <MapPin size={16} aria-hidden="true" /> Plot 78, Block 28,
              Babatope Bejide Crescent, Off Emma Abimbola Cole Street, Lekki
              Phase 1, Lagos, Nigeria.
            </p>
          </div>
        </div>
        <Socials />
        <div className="footer-legal">
          <Copyright />
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} PariVest Technologies Limited
            </span>
            <span>Made for a more connected financial future.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
