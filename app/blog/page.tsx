import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, siteUrlForSchema } from "@/lib/metadata";
import { getBlogPosts } from "@/lib/contentful/client";

export const metadata: Metadata = pageMetadata(
  "Blog | Insights on Investing, Savings and Cross-Currency Goals",
  "Read the latest from PariVest — guides on UK real-estate investing, Naira and Pound savings, and building long-term wealth.",
  "/blog",
);

export const revalidate = 60;

const POSTS_PER_PAGE = 9;

type PageProps = {
  searchParams: Promise<{ page?: string }>;
};

function getImageUrl(featureImage: unknown): string | null {
  const url = (featureImage as { fields?: { file?: { url?: string } } })?.fields
    ?.file?.url;
  if (!url) return null;
  return url.startsWith("//") ? `https:${url}` : url;
}

function getExcerpt(fields: Record<string, unknown>): string | null {
  const candidate =
    (fields.excerpt as string | undefined) ??
    (fields.summary as string | undefined) ??
    (fields.description as string | undefined);
  return typeof candidate === "string" ? candidate : null;
}

function getDate(fields: Record<string, unknown>): string | null {
  const raw =
    (fields.date as string | undefined) ??
    (fields.publishedDate as string | undefined) ??
    (fields.publishDate as string | undefined);
  if (!raw) return null;
  const d = new Date(raw);
  return Number.isNaN(d.getTime())
    ? null
    : d.toLocaleDateString("en-NG", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
}

function getCategory(fields: Record<string, unknown>): string | null {
  const cat = fields.category as
    | { fields?: Record<string, unknown> }
    | undefined;
  if (!cat?.fields) return null;
  return (
    (cat.fields.category as string | undefined) ??
    (cat.fields.title as string | undefined) ??
    (cat.fields.name as string | undefined) ??
    null
  );
}

/** Build a ?page=N URL. Page 1 has no query string so /blog is canonical. */
function pageHref(page: number): string {
  return page <= 1 ? "/blog" : `/blog?page=${page}`;
}

/** Compact page-number window: 1 … 4 5 [6] 7 8 … 20 */
function getPageWindow(
  current: number,
  total: number,
  radius = 1,
): Array<number | "ellipsis-l" | "ellipsis-r"> {
  const pages: Array<number | "ellipsis-l" | "ellipsis-r"> = [];
  const start = Math.max(2, current - radius);
  const end = Math.min(total - 1, current + radius);

  pages.push(1);
  if (start > 2) pages.push("ellipsis-l");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("ellipsis-r");
  if (total > 1) pages.push(total);

  return pages;
}

export default async function BlogPage({ searchParams }: PageProps) {
  const { page: pageParam } = await searchParams;
  const requestedPage = Number.parseInt(pageParam ?? "1", 10);
  const currentPage =
    Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  // Fetch all posts so we can paginate in memory.
  // (If the library grows past ~100 posts, switch getBlogPosts to accept
  // skip/limit and use Contentful's pagination directly.)
  const allPosts = await getBlogPosts(200);
  const totalPages = Math.max(1, Math.ceil(allPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * POSTS_PER_PAGE;
  const posts = allPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "PariVest Blog",
    url: `${siteUrlForSchema}/blog`,
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.fields.title,
      url: `${siteUrlForSchema}/blog/${post.fields.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={blogSchema} />

      {/* Hero-style intro: copy left, image right — mirrors home Hero */}
      <section className="hero-section blog-hero">
        <div className="container-shell hero-grid">
          <div className="hero-copy">
            <span className="section-kicker">Insights</span>
            <h1>
              Stories, guides and
              <br />
              <span>updates from PariVest.</span>
            </h1>
            <p className="hero-description">
              Practical reads on investing, savings, and building wealth across
              naira and pounds.
            </p>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-art-orbit orbit-one" aria-hidden="true" />
            <div className="hero-art-orbit orbit-two" aria-hidden="true" />
              <Image
                src="/images/blogImage.png"
                alt="Illustration representing PariVest insights, guides and updates"
                width={700}
                height={620}
                priority
                sizes="(max-width: 767px) 92vw, (max-width: 1199px) 48vw, 580px"
                className="hero-art"
              />
          </div>
        </div>
      </section>

      <Section>
        <Container>
          {posts.length === 0 ? (
            <div
              className="surface-card"
              style={{ padding: "2.5rem", textAlign: "center" }}
            >
              <h2 style={{ marginTop: 0 }}>No posts yet</h2>
              <p className="text-muted">New articles will appear here soon.</p>
            </div>
          ) : (
            <>
              <div className="grid-layout">
                {posts.map((post) => {
                  const fields = post.fields as unknown as Record<
                    string,
                    unknown
                  >;
                  const title = post.fields.title;
                  const slug = post.fields.slug;
                  const imageUrl = getImageUrl(post.fields.featureImage);
                  const excerpt = getExcerpt(fields);
                  const formatted = getDate(fields);
                  const category = getCategory(fields);

                  return (
                    <Card key={post.sys.id} className="product-card">
                      <Link
                        href={`/blog/${slug}`}
                        style={{
                          textDecoration: "none",
                          display: "flex",
                          flexDirection: "column",
                          height: "100%",
                        }}
                      >
                        {imageUrl ? (
                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "16 / 9",
                              borderRadius: "14px",
                              overflow: "hidden",
                              marginBottom: "1rem",
                              background: "var(--pv-surface-alt)",
                            }}
                          >
                            <Image
                              src={imageUrl}
                              alt={title}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              style={{ objectFit: "cover" }}
                            />
                          </div>
                        ) : null}

                        {category ? (
                          <span className="eyebrow-tag">{category}</span>
                        ) : null}

                        <h3 style={{ marginTop: category ? ".6rem" : 0 }}>
                          {title}
                        </h3>

                        {excerpt ? <p>{excerpt}</p> : null}

                        <div
                          style={{
                            marginTop: "auto",
                            paddingTop: "1rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: ".5rem",
                          }}
                        >
                          <span className="text-link">
                            Read article{" "}
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </span>
                          {formatted ? (
                            <span
                              className="text-muted"
                              style={{ fontSize: ".72rem" }}
                            >
                              {formatted}
                            </span>
                          ) : null}
                        </div>
                      </Link>
                    </Card>
                  );
                })}
              </div>

              {totalPages > 1 ? (
                <nav className="blog-pagination" aria-label="Blog pagination">
                  {safePage > 1 ? (
                    <Link
                      href={pageHref(safePage - 1)}
                      className="pagination-arrow"
                      aria-label="Previous page"
                    >
                      <ArrowLeft size={16} aria-hidden="true" />
                      <span>Previous</span>
                    </Link>
                  ) : (
                    <span
                      className="pagination-arrow is-disabled"
                      aria-hidden="true"
                    >
                      <ArrowLeft size={16} aria-hidden="true" />
                      <span>Previous</span>
                    </span>
                  )}

                  <ol className="pagination-list">
                    {getPageWindow(safePage, totalPages).map((entry, i) => {
                      if (typeof entry === "string") {
                        return (
                          <li
                            key={`${entry}-${i}`}
                            className="pagination-ellipsis"
                            aria-hidden="true"
                          >
                            …
                          </li>
                        );
                      }
                      const isCurrent = entry === safePage;
                      return (
                        <li key={entry}>
                          {isCurrent ? (
                            <span
                              className="pagination-page is-current"
                              aria-current="page"
                            >
                              {entry}
                            </span>
                          ) : (
                            <Link
                              href={pageHref(entry)}
                              className="pagination-page"
                              aria-label={`Page ${entry}`}
                            >
                              {entry}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ol>

                  {safePage < totalPages ? (
                    <Link
                      href={pageHref(safePage + 1)}
                      className="pagination-arrow"
                      aria-label="Next page"
                    >
                      <span>Next</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  ) : (
                    <span
                      className="pagination-arrow is-disabled"
                      aria-hidden="true"
                    >
                      <span>Next</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  )}
                </nav>
              ) : null}
            </>
          )}
        </Container>
      </Section>
    </>
  );
}
