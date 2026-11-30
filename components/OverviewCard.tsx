import Image from "next/image";

type OverviewCardProps = {
  title: string;
  description: string;
  image: string;
  width: number;
  height: number;
  variant?: "default" | "primary";
  color?: string;
  hoverColor?: string;
};

export function OverviewCard({
  title,
  description,
  image,
  width,
  height,
  variant = "default",
  color = "text-text",
  hoverColor = "hover:bg-primary",
}: OverviewCardProps) {
  const isPrimary = variant === "primary";

  return (
    <div
      className={[
        "group flex w-full flex-col rounded-[24px] px-10 pt-[43px]",
        "transition-colors duration-200 ease-in",
        "lg:w-[337px] xl:w-[377px] xl:min-h-[405px]",
        isPrimary
          ? "border-none bg-primary hover:bg-primary-hover"
          : `border border-border bg-surface ${hoverColor}`,
      ].join(" ")}
    >
      <h2
        className={[
          "font-semibold text-[28px] leading-[28px]",
          "transition-colors duration-200 ease-in",
          isPrimary ? "text-white" : `${color} group-hover:!text-white`,
        ].join(" ")}
      >
        {title}
      </h2>

      <p
        className={[
          "my-[16px] font-medium text-[16px]",
          "transition-colors duration-200 ease-in",
          isPrimary ? "text-white" : "text-muted group-hover:!text-white",
        ].join(" ")}
      >
        {description}
      </p>

      <div className="flex-grow" />

      <div className="relative h-[140px] w-full">
        <Image
          src={image}
          alt=""
          width={width}
          height={height}
          className="h-full w-auto max-w-full object-contain object-left"
        />
      </div>
    </div>
  );
}
