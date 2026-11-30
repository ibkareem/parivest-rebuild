import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://parivest.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/products", "/how-it-works", "/about", "/security", "/faq", "/contact", "/download", "/legal/privacy", "/legal/terms", "/legal/cookies"];
  return pages.map((page) => ({ url: `${siteUrl}${page}`, lastModified: new Date(), changeFrequency: page === "" ? "weekly" : "monthly", priority: page === "" ? 1 : page === "/products" || page === "/security" ? 0.9 : 0.7 }));
}
