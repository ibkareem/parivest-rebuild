import type { Metadata } from "next";
import { Smartphone } from "lucide-react";
import { AppStoreButtons } from "@/components/AppStoreButtons";
import { DownloadActions } from "@/components/DownloadActions";
import { PageIntro } from "@/components/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("Get the PariVest App | iOS and Android", "Download PariVest for iOS or Android to review available investment and savings options and manage your account.", "/download");

export default function DownloadPage() {
  return <><PageIntro eyebrow="The PariVest app" title="Your plans, in one place." description="Download PariVest for iPhone or Android. Create an account, complete verification and review the latest product information from your device." /><Section><Container><div className="download-panel"><span className="download-symbol"><Smartphone size={36} aria-hidden="true" /></span><h2>Choose your app store.</h2><p>For the latest product options, account requirements and terms, use the official PariVest app.</p><DownloadActions /><AppStoreButtons /></div></Container></Section></>;
}
