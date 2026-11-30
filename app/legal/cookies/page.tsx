import type { Metadata } from "next";
import { LegalSummary } from "@/components/LegalSummary";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("Cookie Policy | PariVest", "Understand how essential, analytics and marketing cookies are handled on the PariVest website and how to update your preferences.", "/legal/cookies");

export default function CookiesPage() {
  return <LegalSummary title="Cookie policy" updated="29 November 2026" intro="The website uses essential browser storage for core preferences and can load optional analytics or marketing technologies only after a visitor gives consent." sections={[
    { heading: "Essential storage", body: "A necessary preference stores the cookie choices selected by the visitor and the light/dark appearance preference. These settings support the website experience and do not enable advertising measurement." },
    { heading: "Analytics technologies", body: "Analytics tags such as Google Analytics or Google Tag Manager are disabled unless analytics consent is granted and the relevant integration is configured by the site owner." },
    { heading: "Marketing and support technologies", body: "Marketing tags such as Meta, X and Snap pixels, and the Tawk support widget, are disabled unless marketing consent is granted and the relevant integration is configured." },
    { heading: "Changing your preferences", body: "Use the Cookie preferences control in the website footer to reopen the settings panel. You can accept all optional technologies, reject optional technologies or save a custom selection." },
    { heading: "Policy maintenance", body: "Before launch, list every cookie and local-storage key used by the production site and its vendors, including its purpose, provider, expiry and category. This inventory should be rechecked whenever a new tag is introduced." },
  ]} />;
}
