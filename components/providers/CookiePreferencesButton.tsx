"use client";

import { useConsent } from "@/components/providers/ConsentProvider";

export function CookiePreferencesButton() {
  const { openPreferences } = useConsent();
  return <button className="footer-cookie-button" type="button" onClick={openPreferences}>Cookie preferences</button>;
}
