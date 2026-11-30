import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  Share2,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, siteUrlForSchema } from "@/lib/metadata";
import {
  getBlogPostBySlug,
  getBlogPosts,
  getAdjacentPosts,
} from "@/lib/contentful/client";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import type { Document } from "@contentful/rich-text-types";
import { ReadingProgress } from "@/components/ReadingProgress";

export const revalidate = 600;

type PageProps = { params: Promise<{ slug: string }> };

type CmsReference = { fields?: Record<string, unknown> };
type CmsAsset = { fields?: { file?: { url?: string }; title?: string } };

function getAuthorName(author: unknown): string | null {
  if (!author) return null;
  if (typeof author === "string") return author;
  const fields = (author as CmsReference).fields;
  if (!fields) return null;
  return (
    (fields.name as string | undefined) ??
    (fields.title as string | undefined) ??
    (fields.fullName as string | undefined) ??
    null
  );
}

function getCategoryRef(
  category: unknown,
): { name: string; slug: string } | null {
  if (!category) return null;
  if (typeof category === "string") return { name: category, slug: "" };
  const fields = (category as CmsReference).fields;
  if (!fields) return null;
  const name =
    (fields.category as string | undefined) ??
    (fields.title as string | undefined) ??
    (fields.name as string | undefined);
  const slug = fields.slug as string | undefined;
  if (!name) return null;
  return { name, slug: slug ?? "" };
}

/** Just the category name — used where we don't need the slug (related grid). */
function getCategoryName(category: unknown): string | null {
  return getCategoryRef(category)?.name ?? null;
}

function getImageUrl(featureImage: unknown): string | null {
  const url = (featureImage as CmsAsset)?.fields?.file?.url;
  return url ? (url.startsWith("//") ? `https:${url}` : url) : null;
}

function getReadingMinutes(content: unknown): number {
  const doc = content as
    | { content?: Array<{ content?: Array<{ value?: string }> }> }
    | undefined;
  if (!doc?.content) return 1;
  let words = 0;
  for (const block of doc.content) {
    for (const child of block.content ?? []) {
      if (child.value) words += child.value.trim().split(/\s+/).length;
    }
  }
  return Math.max(1, Math.round(words / 220));
}

function formatDate(value?: string): string | null {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-NG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};
  const img = getImageUrl(post.fields.featureImage);
  return {
    ...pageMetadata(
      post.fields.title,
      post.fields.excerpt ?? "Read the latest from PariVest.",
      `/blog/${slug}`,
    ),
    openGraph: {
      type: "article",
      title: post.fields.title,
      description: post.fields.excerpt ?? undefined,
      url: `${siteUrlForSchema}/blog/${slug}`,
      images: img ? [{ url: img }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.fields.title,
      description: post.fields.excerpt ?? undefined,
      images: img ? [img] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const {
    title,
    excerpt,
    featureImage,
    date,
    author,
    category,
    content,
    tags,
  } = post.fields;

  const imageUrl = getImageUrl(featureImage);
  const authorName = getAuthorName(author);
  const categoryRef = getCategoryRef(category);
  const publishedDate = typeof date === "string" ? date : undefined;
  const readingMinutes = getReadingMinutes(content);
  const formattedDate = formatDate(publishedDate);

  // Related posts + chronological neighbours
  const [allPosts, { next: nextPost }] = await Promise.all([
    getBlogPosts(50),
    getAdjacentPosts(slug, 100),
  ]);

  const related = allPosts
    .filter((p) => p.fields.slug !== slug)
    .filter((p) =>
      categoryRef
        ? getCategoryName(p.fields.category) === categoryRef.name
        : true,
    )
    .slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: excerpt ?? undefined,
    datePublished: publishedDate,
    dateModified: publishedDate,
    author: authorName
      ? { "@type": "Person", name: authorName }
      : { "@type": "Organization", name: "PariVest" },
    publisher: {
      "@type": "Organization",
      name: "PariVest",
      url: siteUrlForSchema,
    },
    image: imageUrl ?? undefined,
    articleSection: categoryRef?.name ?? undefined,
    keywords: Array.isArray(tags)
      ? tags
          .map((t) => (t as CmsReference)?.fields?.tags)
          .filter((v): v is string => typeof v === "string")
          .join(", ")
      : undefined,
    mainEntityOfPage: `${siteUrlForSchema}/blog/${slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrlForSchema,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrlForSchema}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `${siteUrlForSchema}/blog/${slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema]} />
      <ReadingProgress />

        <Container>
          <div className="blog-post-back">
            <Link href="/blog" className="text-link">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to all articles
            </Link>
          </div>
        </Container>

      <Section>
        <Container>
          <article className="blog-post">
            {categoryRef ? (
              categoryRef.slug ? (
                <Link
                  href={`/blog/category/${categoryRef.slug}`}
                  className="section-kicker"
                >
                  {categoryRef.name}
                </Link>
              ) : (
                <span className="section-kicker">{categoryRef.name}</span>
              )
            ) : null}

            <h1 className="blog-post-title">{title}</h1>

            {excerpt ? <p className="blog-post-lede">{excerpt}</p> : null}

            <div className="blog-post-meta">
              {authorName ? (
                <span className="blog-post-meta-item">
                  <span className="blog-post-author-initial">
                    {authorName.charAt(0).toUpperCase()}
                  </span>
                  <span>By {authorName}</span>
                </span>
              ) : null}
              {formattedDate ? (
                <span className="blog-post-meta-item">{formattedDate}</span>
              ) : null}
              <span className="blog-post-meta-item">
                <Clock size={14} aria-hidden="true" />
                {readingMinutes} min read
              </span>
            </div>

            {imageUrl ? (
              <figure className="blog-post-hero">
                <Image
                  src={imageUrl}
                  alt={title ?? ""}
                  fill
                  sizes="(max-width: 768px) 100vw, 760px"
                  style={{ objectFit: "cover" }}
                  priority
                />
              </figure>
            ) : null}

            {content ? (
              <div className="prose-block blog-post-body">
                {documentToReactComponents(content as unknown as Document, {
                  renderNode: {
                    "embedded-asset-block": (node) => {
                      const target = (
                        node as {
                          data?: {
                            target?: {
                              fields?: {
                                file?: { url?: string };
                                title?: string;
                              };
                            };
                          };
                        }
                      ).data?.target;
                      const file = target?.fields?.file;
                      if (!file?.url) return null;
                      const src = file.url.startsWith("//")
                        ? `https:${file.url}`
                        : file.url;
                      return (
                        <figure className="blog-post-image">
                          <Image
                            src={src}
                            alt={target?.fields?.title ?? ""}
                            width={760}
                            height={400}
                            style={{ height: "auto", width: "100%" }}
                          />
                          {target?.fields?.title ? (
                            <figcaption>{target.fields.title}</figcaption>
                          ) : null}
                        </figure>
                      );
                    },
                  },
                })}
              </div>
            ) : (
              <p className="text-muted">This article has no content yet.</p>
            )}

            <footer className="blog-post-footer">
              {Array.isArray(tags) && tags.length > 0 ? (
                <ul className="blog-post-tags" aria-label="Tags">
                  {tags.map((t, i) => {
                    const label = (t as CmsReference)?.fields?.tags;
                    return typeof label === "string" ? (
                      <li key={i} className="eyebrow-tag">
                        {label}
                      </li>
                    ) : null;
                  })}
                </ul>
              ) : null}

              <div className="blog-post-share">
                <Share2 size={16} aria-hidden="true" />
                <span className="text-muted">Share this article</span>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                    `${siteUrlForSchema}/blog/${slug}`,
                  )}&text=${encodeURIComponent(title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  X (Twitter)
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    `${siteUrlForSchema}/blog/${slug}`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  LinkedIn
                </a>
              </div>
            </footer>
          </article>

          {/* Next article — linear continuation */}
          {nextPost ? (
            <Link
              href={`/blog/${nextPost.fields.slug}`}
              className="next-article-card"
              aria-label={`Read next: ${nextPost.fields.title}`}
            >
              <span className="next-article-label">
                <ArrowRight size={16} aria-hidden="true" />
                Read next
              </span>
              <h3 className="next-article-title">{nextPost.fields.title}</h3>
              {nextPost.fields.excerpt ? (
                <p className="next-article-excerpt">
                  {nextPost.fields.excerpt}
                </p>
              ) : null}
              <span className="next-article-cta">
                Continue reading <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </Link>
          ) : null}

          {/* Related posts — lateral discovery */}
          {related.length > 0 ? (
            <section className="blog-related" aria-labelledby="related-heading">
              <h2 id="related-heading" className="section-kicker">
                More like this
              </h2>
              <div className="grid-layout">
                {related.map((p) => {
                  const relImg = getImageUrl(p.fields.featureImage);
                  const relCat = getCategoryName(p.fields.category);
                  return (
                    <Link
                      key={p.sys.id}
                      href={`/blog/${p.fields.slug}`}
                      className="related-post-card"
                    >
                      {relImg ? (
                        <div className="related-post-image">
                          <Image
                            src={relImg}
                            alt={p.fields.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            style={{ objectFit: "cover" }}
                          />
                        </div>
                      ) : null}
                      {relCat ? (
                        <span className="eyebrow-tag">{relCat}</span>
                      ) : null}
                      <h3>{p.fields.title}</h3>
                      {p.fields.excerpt ? <p>{p.fields.excerpt}</p> : null}
                    </Link>
                  );
                })}
              </div>
            </section>
          ) : null}
        </Container>
      </Section>
    </>
  );
}
