import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://parivest.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/products",
    "/about",
    "/faq",
    "/blog",
    "/tutorials",
    "/contact",
    "/privacy-policy",
    "/referral-policy",
    "/terms-and-conditions",
  ];
  return pages.map((page) => ({
    url: `${siteUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: page === "" ? "weekly" : "monthly",
    priority: page === "" ? 1 : page === "/products" ? 0.9 : 0.7,
  }));
}
