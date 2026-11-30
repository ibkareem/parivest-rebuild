import type { HTMLAttributes, ReactNode } from "react";

type SectionProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  tone?: "default" | "soft" | "dark" | "brand";
  spacing?: "sm" | "md" | "lg";
};

export function Section({ children, className = "", tone = "default", spacing = "lg", ...props }: SectionProps) {
  return <section className={`section section-${tone} section-${spacing} ${className}`.trim()} {...props}>{children}</section>;
}
