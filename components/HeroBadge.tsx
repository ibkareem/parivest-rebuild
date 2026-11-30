import Image from "next/image";

export function HeroBadge({
  children = "Built for investors thinking beyond one currency",
}: {
  children?: React.ReactNode;
}) {
  return (
    <span className="hero-badge">
      <Image
        src="/images/users-badge.png"
        alt="Users"
        width={112}
        height={35}
      />
      {children}
    </span>
  );
}
