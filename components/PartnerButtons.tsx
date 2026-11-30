import Image from "next/image";
import Link from "next/link";

const partners = [
  {
    src: "/images/ndpc-footer.png",
    alt: "NDPC",
    href: "https://ndpc.gov.ng", // replace with real URL
    label: "Visit NDPC",
  },
  {
    src: "/images/scuml.png",
    alt: "SCUML",
    href: "https://scuml.efcc.gov.ng", // replace with real URL
    label: "Visit SCUML",
  },
];

export function PartnerButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`partner-buttons ${compact ? "partner-buttons-compact" : ""}`}
    >
      {partners.map((partner) => (
        <Link
          key={partner.src}
          href={partner.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={partner.label}
        >
          <Image
            src={partner.src}
            alt={partner.alt}
            width={109}
            height={43}
            className="h-auto w-auto"
          />
        </Link>
      ))}
    </div>
  );
}