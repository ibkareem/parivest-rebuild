"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function RouteAnnouncer() {
  const pathname = usePathname();
  const [announcement, setAnnouncement] = useState("Page loaded");

  useEffect(() => {
    const title = document.title.replace(/\s\|\sPariVest$/, "");
    setAnnouncement(`${title} page loaded`);
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [pathname]);

  return <p className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</p>;
}
