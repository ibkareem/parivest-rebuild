"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Deliberately do not log customer data or the error message to the browser console.
    void error.digest;
  }, [error.digest]);

  return (
    <section className="not-found">
      <Container>
        <span className="section-kicker">Something went wrong</span>
        <h1>We couldn’t load that page.</h1>
        <p>
          Please try again. Your account and product information remain
          available through the PariVest app.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            className="button button-primary"
            type="button"
            onClick={reset}
          >
            <RefreshCw size={16} aria-hidden="true" /> Try again
          </button>
          <Link className="button button-secondary" href="/">
            Go to homepage
          </Link>
        </div>
      </Container>
    </section>
  );
}
