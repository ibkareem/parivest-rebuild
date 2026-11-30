"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";

const links = {
  ios: "https://apps.apple.com/us/app/parivest/id1604783661",
  android: "https://play.google.com/store/apps/details?id=com.parivest.app",
  smart: "https://onelink.to/79gn9s",
};

type Platform = "ios" | "android" | "other";

export function DownloadActions() {
  const [platform, setPlatform] = useState<Platform>("other");

  useEffect(() => {
    const agent = navigator.userAgent;
    if (/iPad|iPhone|iPod/.test(agent)) setPlatform("ios");
    else if (/Android/i.test(agent)) setPlatform("android");
  }, []);

  const destination = platform === "ios" ? links.ios : platform === "android" ? links.android : links.smart;
  const label = platform === "ios" ? "Continue to the App Store" : platform === "android" ? "Continue to Google Play" : "Open PariVest download link";

  return (
    <div className="download-actions">
      <a className="button button-primary button-lg" href={destination} target="_blank" rel="noopener noreferrer">
        <Download size={17} aria-hidden="true" /> {label} <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <p className="text-xs text-muted">Your device is detected locally. You can also choose a store below.</p>
    </div>
  );
}
