import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="not-found">
      <Container>
        <span className="section-kicker">404 · Page not found</span>
        <h1>This page seems to have moved.</h1>
        <p>
          The link may be old, or the page may no longer be available. Head back
          to the homepage or explore current products.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link className="button button-primary" href="/">
            {" "}
            <ArrowLeft size={16} aria-hidden="true" /> Back home
          </Link>
          <Link className="button button-secondary" href="/products">
            Explore products <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
