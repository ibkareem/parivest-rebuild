import type { FAQItem } from "@/components/FAQAccordion";

export const products = [
  {
    title: "FI UK Real Estate",
    description:
      "Access a portfolio of UK real estate through an investment plan funded in Naira, with investment returns denominated in Pounds where specified by the plan.",
    tag: "UK property investment",
    icon: "property" as const,
    href: "/products#uk-real-estate",
    terms: "6–24 month terms · £10 minimum",
  },
  {
    title: "Fixed Income NGN",
    description:
      "A Naira-denominated investment option for people who prefer to invest and receive returns in Naira.",
    tag: "Naira investment",
    icon: "fixed" as const,
    href: "/products#fixed-income",
    terms: "6–12 month terms · ₦10,000 minimum",
  },
  {
    title: "Flexi-Save",
    description:
      "Build a savings habit in Naira or Pounds with the flexibility to contribute from your wallet when it suits you.",
    tag: "Flexible savings",
    icon: "flexi" as const,
    href: "/products#flexi-save",
    terms: "GBP and NGN options",
  },
  {
    title: "Target Saver",
    description:
      "Set a savings goal, choose a plan duration and make regular contributions towards a planned expense.",
    tag: "Goal-based savings",
    icon: "target" as const,
    href: "/products#target-saver",
    terms: "3–36 month durations · GBP and NGN options",
  },
];


export const testimonials = [
  {
    name: "Ugochi Obioha",
    quote:
      "It was a good experience. On a scale of 1-100, my experience with PariVest was 96. In addition to getting my returns when due, I also made a profit on the Pound to Naira exchange rate. At the start of my investment with PariVest, £1 was N730. Today, it is N1,250. As a result of this I have made an extra N520 per pound, excluding interest income. This has increased my returns thereby making it a really good investment.",
    image: "/images/testi-image.png",
  },
  {
    name: "Anthony Alao",
    quote:
      "PariVest helped me safeguard my money from local devaluation. I started when ₦1,550 exchanged for £1, and now it's over ₦2,200. With PariVest, I've successfully diversified into Pounds and secured my financial future!",
    image: "/images/ll.png",
  },
  {
    name: "Edionwe Sidor",
    quote:
      "I downloaded the PariVest app and started investing the same day with help from their amazing Customer Care team. When I first saw PariVest on Facebook, I had my doubts, but I decided to give it a try. Since January 2023, it’s been an incredible journey! Beyond protecting my funds from Naira devaluation, PariVest has given me the opportunity to invest globally.",
    image: "/images/aa.png",
  },
];

export const companyDetails = {
  name: "PariVest Technologies Limited",
  url: "https://parivest.com",
  email: "support@parivest.com",
  phone: "+2349132566810",
  address:
    "Plot 78, Block 28, Babatope Bejide Crescent, Off Emma Abimbola Cole Street, Lekki Phase 1, Lagos, Nigeria",
  cac: "1776756",
  cooperativeLicence: "18052",
  fundsCustodian: "Futureview Asset Management Limited",
};
