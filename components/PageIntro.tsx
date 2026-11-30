import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function PageIntro({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <section className="page-intro">
      <Container>
        <span className="section-kicker">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {children ? <div className="mt-6">{children}</div> : null}
      </Container>
    </section>
  );
}
