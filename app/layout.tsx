import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Manrope } from "next/font/google";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import { CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ConsentProvider } from "@/components/providers/ConsentProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { JsonLd } from "@/components/JsonLd";
import { RouteAnnouncer } from "@/components/RouteAnnouncer";
import { companyDetails } from "@/lib/content";
import { siteUrlForSchema } from "@/lib/metadata";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  preload: true,
});

const siteUrl = siteUrlForSchema;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "PariVest Technologies Limited - Earn Pounds on your Naira Investments",
  description:
    "Invest in a portfolio of UK real estate in Naira and receive regular fixed returns in Pounds. Download our mobile app to start today",
  applicationName: "PariVest",
  keywords: [
    "Investment",
    "parivest",
    "pounds",
    "naira",
    "savings",
    "earn in pounds",
    "invest naira",
  ],
  formatDetection: { telephone: false, address: false, email: false },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
  itunes: {
    appId: "1604783661",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "PariVest",
    title:
      "PariVest Technologies Limited - Earn Pounds on your Naira Investments",
    description:
      "Invest in a portfolio of UK real estate in Naira and receive regular fixed returns in Pounds. Download our mobile app to start today",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8f2" },
    { media: "(prefers-color-scheme: dark)", color: "#101a1b" },
  ],
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: companyDetails.name,
  url: companyDetails.url,
  email: companyDetails.email,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Plot 78, Block 28, Babatope Bejide Crescent, Off Emma Abimbola Cole Street, Lekki Phase 1",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
};

const financialServiceSchema = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "PariVest",
  url: companyDetails.url,
  description:
    "A digital platform offering investment and savings products, including a UK real-estate investment option.",
  areaServed: { "@type": "Country", name: "Nigeria" },
  provider: { "@type": "Organization", name: companyDetails.name },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <Script
          id="parivest-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `try{var saved=localStorage.getItem('parivest-theme');var system=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=saved==='dark'||saved==='light'?saved:system;}catch(e){document.documentElement.dataset.theme='light';}`,
          }}
        />
        <JsonLd data={[organizationSchema, financialServiceSchema]} />
      </head>
      <body className={`${inter.variable} ${manrope.variable}`}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <ThemeProvider>
          <ConsentProvider>
            <MotionProvider>
              <AnalyticsProvider />
              <RouteAnnouncer />
              <Header />
              <main id="main-content" tabIndex={-1}>
                {children}
              </main>
              <Footer />
              <CookieConsent />
            </MotionProvider>
          </ConsentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
