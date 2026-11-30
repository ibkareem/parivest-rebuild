import { createClient } from "contentful";
import type { Asset, Entry } from "contentful";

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
/* Skeletons                                                           */
/* ------------------------------------------------------------------ */

export type AuthorSkeleton = {
  contentTypeId: "author";
  fields: {
    name?: string;
    title?: string;
    fullName?: string;
  };
};

export type CategorySkeleton = {
  contentTypeId: "category";
  fields: {
    category?: string;
    slug?: string;
    title?: string;
    name?: string;
  };
};

export type TagSkeleton = {
  contentTypeId: "tags";
  fields: {
    tags?: string;
    slug?: string;
  };
};

export type BlogPostSkeleton = {
  contentTypeId: "post";
  fields: {
    title: string;
    slug: string;
    excerpt?: string;
    content?: unknown;
    featureImage?: Asset;
    date?: string;
    author?: Entry<AuthorSkeleton>;
    category?: Entry<CategorySkeleton>;
    tags?: Entry<TagSkeleton>[];
  };
};

export type BlogPost = Entry<BlogPostSkeleton>;
export type CategoryEntry = Entry<CategorySkeleton>;

/* ------------------------------------------------------------------ */
/* Fetchers                                                            */
/* ------------------------------------------------------------------ */

export async function getBlogPosts(limit = 12): Promise<BlogPost[]> {
  try {
    const res = await client.getEntries<BlogPostSkeleton>({
      content_type: "post",
      order: ["-sys.createdAt"],
      limit,
    });
    return res.items;
  } catch (error) {
    console.error("[contentful] getBlogPosts failed:", error);
    return [];
  }
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPost | null> {
  try {
    // Fetch a page and filter locally — avoids the strict query key typing.
    const res = await client.getEntries<BlogPostSkeleton>({
      content_type: "post",
      order: ["-sys.createdAt"],
      limit: 200,
    });
    const match = res.items.find((item) => item.fields.slug === slug);
    return match ?? null;
  } catch (error) {
    console.error("[contentful] getBlogPostBySlug failed:", error);
    return null;
  }
}

export async function getCategoryBySlug(
  slug: string,
): Promise<CategoryEntry | null> {
  try {
    const res = await client.getEntries<CategorySkeleton>({
      content_type: "category",
      limit: 100,
    });
    const match = res.items.find((item) => item.fields.slug === slug);
    return match ?? null;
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
    const categoryEntry = await getCategoryBySlug(categorySlug);
    if (!categoryEntry) return [];

    const res = await client.getEntries<BlogPostSkeleton>({
      content_type: "post",
      order: ["-sys.createdAt"],
      limit: 200,
    });

    const filtered = res.items.filter(
      (item) => item.fields.category?.sys.id === categoryEntry.sys.id,
    );

    return filtered.slice(0, limit);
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
    const res = await client.getEntries<BlogPostSkeleton>({
      content_type: "post",
      order: ["-sys.createdAt"],
      limit,
    });
    const posts = res.items;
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
