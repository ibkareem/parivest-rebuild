import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type OverviewCardProps = {
  title: string;
  description: string;
  image: string;
  width: number;
  height: number;
  variant?: "default" | "primary";
  href?: string;
};

export function OverviewCard({
  title,
  description,
  image,
  width,
  height,
  variant = "default",
  href,
}: OverviewCardProps) {
  const isPrimary = variant === "primary";
  const Tag = href ? "a" : "div";

  return (
    <Tag
      href={href}
      className={[
        "group relative flex w-full flex-col overflow-hidden rounded-[24px]",
        "px-8 pt-8 pb-6",
        "transition-[transform,border-color,box-shadow] duration-300 ease-out",
        "hover:-translate-y-1",
        isPrimary
          ? "border-none bg-primary text-white hover:shadow-[var(--pv-shadow-lg)]"
          : "border border-border bg-surface hover:border-primary/40 hover:shadow-[var(--pv-shadow-md)]",
        "lg:w-[337px] xl:w-[377px] xl:min-h-[405px]",
      ].join(" ")}
    >
      {/* corner accent — a soft glow that appears on hover for default, always-on for primary */}
      <div
        aria-hidden="true"
        className={[
          "pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl",
          "transition-opacity duration-500",
          isPrimary
            ? "bg-white/25 opacity-100"
            : "bg-primary/20 opacity-0 group-hover:opacity-100",
        ].join(" ")}
      />

      {/* image well — tinted container, image floats inside */}
      <div
        className={[
          "relative mb-5 flex h-[140px] items-center justify-center rounded-2xl",
          "transition-colors duration-300",
          isPrimary
            ? "bg-white/10"
            : "bg-surface-alt group-hover:bg-primary/[0.06]",
        ].join(" ")}
      >
        <Image
          src={image}
          alt=""
          width={width}
          height={height}
          className="h-[110px] w-auto max-w-[85%] object-contain transition-transform duration-300 ease-out group-hover:scale-105"
        />
      </div>

      {/* text */}
      <h3
        className={[
          "font-display text-[24px] font-bold leading-[1.15] tracking-[-0.03em]",
          isPrimary ? "text-white" : "text-text",
        ].join(" ")}
      >
        {title}
      </h3>

      <p
        className={[
          "mt-2.5 text-[15px] leading-relaxed",
          isPrimary ? "text-white/85" : "text-muted",
        ].join(" ")}
      >
        {description}
      </p>

      {/* footer — arrow slides on hover, reveals CTA intent */}
      <div className="mt-auto flex items-center gap-1.5 pt-5 text-[13px] font-semibold">
        <span
          className={
            isPrimary
              ? "text-white/90"
              : "text-muted group-hover:text-primary transition-colors"
          }
        >
          Learn more
        </span>
        <ArrowUpRight
          size={14}
          aria-hidden="true"
          className={[
            "transition-transform duration-300",
            "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
            isPrimary ? "text-white/90" : "text-muted group-hover:text-primary",
          ].join(" ")}
        />
      </div>
    </Tag>
  );
}
