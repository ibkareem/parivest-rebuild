import type { Metadata } from "next";
import Image from "next/image";
import type { EntryFieldTypes } from "contentful";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, siteUrlForSchema } from "@/lib/metadata";
import { client } from "@/lib/contentful/client";
import TutorialCard from "./TutorialCard";

export const metadata: Metadata = pageMetadata(
  "Tutorials | Learn How to Use PariVest",
  "Watch step-by-step tutorials on how to make the most of your PariVest account. Learn about investing, saving, and managing your portfolio.",
  "/tutorials",
);

export const revalidate = 60;

type VideoSkeleton = {
  contentTypeId: "video";
  fields: {
    name: EntryFieldTypes.Text;
    excerpt?: EntryFieldTypes.Text;
    dateAndTime?: EntryFieldTypes.Date;
    thumbnail?: EntryFieldTypes.AssetLink;
    video?: EntryFieldTypes.AssetLink;
  };
};

export default async function TutorialsPage() {
  const response = await client.getEntries<VideoSkeleton>({
    content_type: "video",
  });
  const videos = response.items;

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "PariVest Tutorials",
    url: `${siteUrlForSchema}/tutorials`,
    itemListElement: videos.map((video, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: video.fields.name || "Tutorial Video",
    })),
  };

  return (
    <>
      <JsonLd data={schema} />

      <section className="hero-section tutorials-hero">
        <div className="container-shell hero-grid">
          <div className="hero-copy">
            <span className="section-kicker">Tutorials</span>
            <h1>
              Learn how to make
              <br />
              <span>the most of PariVest.</span>
            </h1>
            <p className="hero-description">
              Watch step-by-step guides on investing, saving, and managing your
              portfolio across Naira and Pounds.
            </p>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-art-orbit orbit-one" aria-hidden="true" />
            <div className="hero-art-orbit orbit-two" aria-hidden="true" />
            <Image
              src="/images/tutorialsImage.png"
              alt="Illustration representing PariVest tutorials and video guides"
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
          {videos.length === 0 ? (
            <div
              className="surface-card"
              style={{ padding: "2.5rem", textAlign: "center" }}
            >
              <h2 style={{ marginTop: 0 }}>No tutorials yet</h2>
              <p className="text-muted">New videos will appear here soon.</p>
            </div>
          ) : (
            <div className="grid-layout">
              {videos.map((video) => (
                <TutorialCard
                  key={video.sys.id}
                  post={
                    video.fields as unknown as Parameters<
                      typeof TutorialCard
                    >[0]["post"]
                  }
                />
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
