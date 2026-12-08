import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <section
      className="hero-section"
      aria-label="Loading page"
      aria-busy="true"
    >
      <div className="container-shell hero-grid">
        {/* Left Column: Copy Skeleton */}
        <div className="hero-copy">
          {/* Kicker */}
          <div className="loading-line loading-short" />

          {/* Title (two lines) */}
          <div
            className="loading-line loading-title"
            style={{ marginTop: "1rem" }}
          />
          <div
            className="loading-line loading-title"
            style={{ width: "60%", marginTop: ".5rem" }}
          />

          {/* Description */}
          <div
            className="loading-line loading-copy"
            style={{ marginTop: "1.5rem" }}
          />
          <div
            className="loading-line loading-copy"
            style={{ width: "40%", marginTop: ".5rem" }}
          />

          {/* Optional: Store Buttons / CTA Skeleton */}
          <div
            className="loading-line"
            style={{
              width: "160px",
              height: "54px",
              marginTop: "1.5rem",
              borderRadius: "13px",
            }}
          />
        </div>

        {/* Right Column: Image Skeleton */}
        <div className="hero-art-wrap">
          {/* Orbits (keep them visible for visual continuity) */}
          <div className="hero-art-orbit orbit-one" aria-hidden="true" />
          <div className="hero-art-orbit orbit-two" aria-hidden="true" />

          {/* Main Image Placeholder */}
          <div
            className="loading-line hero-art"
            style={{
              width: "min(100%, 640px)",
              aspectRatio: "700 / 620",
              borderRadius: "24px",
              background: "var(--pv-surface-alt)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
