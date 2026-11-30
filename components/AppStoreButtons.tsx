import { Apple, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const appStoreUrl = "https://apps.apple.com/us/app/parivest/id1604783661";
const playStoreUrl =
  "https://play.google.com/store/apps/details?id=com.parivest.app";

export function AppStoreButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`app-store-buttons ${compact ? "app-store-compact" : ""}`}>
      <Link
        href={"https://apps.apple.com/us/app/parivest/id1604783661"}
        target="_blank"
      >
        <Image
          src="/images/apple.png"
          alt="apple"
          width={139}
          height={47}
          className="h-auto w-auto"
        />
      </Link>
      <Link
        href={"https://play.google.com/store/apps/details?id=com.parivest.app"}
        target="_blank"
      >
        <Image
          src="/images/android.png"
          alt="google"
          width={139}
          height={47}
          className="h-auto w-auto"
        />
      </Link>
      {/* <a className="store-button" href={appStoreUrl} target="_blank" rel="noopener noreferrer" aria-label="Download PariVest from the Apple App Store">
        <Apple size={22} aria-hidden="true" />
        <span><small>Download on the</small><strong>App Store</strong></span>
      </a>
      <a className="store-button" href={playStoreUrl} target="_blank" rel="noopener noreferrer" aria-label="Get PariVest on Google Play">
        <Play size={21} aria-hidden="true" />
        <span><small>Get it on</small><strong>Google Play</strong></span>
      </a> */}
    </div>
  );
}
