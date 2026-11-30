import Image from "next/image";

const partners = [
  { src: "/images/FutureView.png", alt: "FutureView" },
  { src: "/images/NDPC.png", alt: "NDPC" },
  { src: "/images/flutterwave.png", alt: "Flutterwave" },
  { src: "/images/CyberPay.png", alt: "CyberPay" },
];

export const Partners = () => {
  return (
    <section className="section-sm">
      <h2 className="text-center font-display text-[28px] font-semibold text-[var(--pv-text)] md:text-[36px]">
        Our Partners
      </h2>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-6">
        {partners.map((partner) => (
          <Image
            key={partner.src}
            src={partner.src}
            alt={partner.alt}
            width={160}
            height={80}
            className="h-auto w-[120px] object-contain sm:w-[140px] md:w-[160px]"
          />
        ))}
      </div>
    </section>
  );
};
