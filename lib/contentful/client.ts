import { createClient } from "contentful";
import type { Asset, Entry } from "contentful";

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
/* Skeletons — the full shape passed to getEntries()                   */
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
    /** Reference to an author entry — kept loose to avoid recursive generic. */
    author?: Entry<AuthorSkeleton>;
    /** Reference to a category entry. */
    category?: Entry<CategorySkeleton>;
    /** Array of tag references. */
    tags?: Entry<TagSkeleton>[];
  };
};

/**
 * Concrete returned type.
 * `sys` comes from the SDK's `Entry`; `fields` is spelled out explicitly
 * to prevent the `never` collapse that `Entry<BlogPostSkeleton>` triggers
 * in recursive/reference contexts.
 */
export type BlogPost = {
  sys: Entry<BlogPostSkeleton>["sys"];
  fields: BlogPostSkeleton["fields"];
};

export type CategoryEntry = {
  sys: Entry<CategorySkeleton>["sys"];
  fields: CategorySkeleton["fields"];
};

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
    const res = await client.getEntries<BlogPostSkeleton>({
      content_type: "post",
      order: ["-sys.createdAt"],
      limit: 200,
    });
    const match = (res.items as unknown as BlogPost[]).find(
      (item) => item.fields.slug === slug,
    );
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
    const match = (res.items as unknown as CategoryEntry[]).find(
      (item) => item.fields.slug === slug,
    );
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

    const filtered = (res.items as unknown as BlogPost[]).filter(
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