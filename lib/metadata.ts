import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://parivest.com";

export function pageMetadata(title: string, description: string, path = ""): Metadata {
  const canonical = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: "PariVest",
      title,
      description,
      images: [{ url: "/og/parivest-og.png", width: 1200, height: 630, alt: "PariVest — Invest in Naira, think in Pounds" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og/parivest-og.png"],
    },
  };
}

export const siteUrlForSchema = siteUrl;
