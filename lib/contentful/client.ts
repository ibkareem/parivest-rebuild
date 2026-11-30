import { createClient } from "contentful";
import type { Entry, Asset } from "contentful";

/* ------------------------------------------------------------------ */
/* Clients                                                             */
/* ------------------------------------------------------------------ */

const spaceId = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;

if (!spaceId || !accessToken) {
  throw new Error(
    "[contentful] Missing CONTENTFUL_SPACE_ID or CONTENTFUL_ACCESS_TOKEN. " +
      "Add them to .env.local (and your hosting env vars) before building.",
  );
}

export const client = createClient({ space: spaceId, accessToken });

export const previewClient = process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN
  ? createClient({
      host: "preview.contentful.com",
      space: spaceId,
      accessToken: process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN,
    })
  : client;

/* ------------------------------------------------------------------ */
/* Types — mirror the real Contentful model                            */
/* ------------------------------------------------------------------ */

export type BlogPostSkeleton = {
  contentTypeId: "post";
  fields: {
    title: string;
    slug: string;
    excerpt?: string;
    content?: unknown;
    featureImage?: Asset;
    date?: string;
    author?: Entry<{ name?: string; title?: string; fullName?: string }>;
    category?: Entry<{ category?: string; slug?: string }>;
    tags?: Entry<{ tags?: string; slug?: string }>[];
  };
};

/**
 * Intersection re-asserts the `fields` shape so `.fields.slug` etc. are
 * always visible to TypeScript — `Entry<T>` widens `fields` to `{}` in
 * some generic positions otherwise.
 */
export type BlogPost = Entry<BlogPostSkeleton["fields"]> & {
  fields: BlogPostSkeleton["fields"];
};

export type CategoryEntry = Entry<{ category: string; slug: string }> & {
  fields: { category: string; slug: string };
};

/* ------------------------------------------------------------------ */
/* Fetchers                                                            */
/* ------------------------------------------------------------------ */

export async function getBlogPosts(limit = 12): Promise<BlogPost[]> {
  try {
    const res = await client.getEntries<BlogPostSkeleton["fields"]>({
      content_type: "post",
      order: ["-sys.createdAt"],
      limit,
    });
    return res.items as unknown as BlogPost[];
  } catch (error) {
    console.error("[contentful] getBlogPosts failed:", error);
    return [];
  }
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPost | null> {
  try {
    const res = await client.getEntries<BlogPostSkeleton["fields"]>({
      content_type: "post",
      "fields.slug": slug,
      limit: 1,
    });
    return (res.items[0] as unknown as BlogPost) ?? null;
  } catch (error) {
    console.error("[contentful] getBlogPostBySlug failed:", error);
    return null;
  }
}

export async function getCategoryBySlug(
  slug: string,
): Promise<CategoryEntry | null> {
  try {
    const res = await client.getEntries<{ category: string; slug: string }>({
      content_type: "category",
      "fields.slug": slug,
      limit: 1,
    });
    return (res.items[0] as unknown as CategoryEntry) ?? null;
  } catch (error) {
    console.error("[contentful] getCategoryBySlug failed:", error);
    return null;
  }
}

export async function getPostsByCategory(
  categorySlug: string,
  limit = 50,
): Promise<BlogPost[]> {
  try {
    const cat = await client.getEntries<{ category: string; slug: string }>({
      content_type: "category",
      "fields.slug": categorySlug,
      limit: 1,
    });
    const categoryEntry = cat.items[0];
    if (!categoryEntry) return [];

    const res = await client.getEntries<BlogPostSkeleton["fields"]>({
      content_type: "post",
      "fields.category.sys.id": categoryEntry.sys.id,
      order: ["-sys.createdAt"],
      limit,
    });
    return res.items as unknown as BlogPost[];
  } catch (error) {
    console.error("[contentful] getPostsByCategory failed:", error);
    return [];
  }
}

export async function getAdjacentPosts(
  slug: string,
  limit = 100,
): Promise<{ next: BlogPost | null; prev: BlogPost | null }> {
  try {
    const res = await client.getEntries<BlogPostSkeleton["fields"]>({
      content_type: "post",
      order: ["-sys.createdAt"],
      limit,
    });
    const posts = res.items as unknown as BlogPost[];
    const idx = posts.findIndex((p) => p.fields.slug === slug);
    if (idx === -1) return { next: null, prev: null };
    return {
      next: posts[idx + 1] ?? null,
      prev: posts[idx - 1] ?? null,
    };
  } catch (error) {
    console.error("[contentful] getAdjacentPosts failed:", error);
    return { next: null, prev: null };
  }
}
