"use client";

import { useEffect, useState } from "react";
import { Cookie, X } from "lucide-react";
import { useConsent } from "@/components/providers/ConsentProvider";

export function CookieConsent() {
  const { consent, ready, saved, saveConsent, preferencesOpen, openPreferences, closePreferences } = useConsent();
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    setAnalytics(consent.analytics);
    setMarketing(consent.marketing);
  }, [consent]);

  if (!ready || (saved && !preferencesOpen)) return null;

  return (
    <div className="consent-layer" role="region" aria-label="Cookie preferences">
      <section className="consent-card" aria-labelledby="cookie-title">
        <div className="flex items-start gap-3">
          <span className="consent-icon"><Cookie aria-hidden="true" size={20} /></span>
          <div className="min-w-0 flex-1">
            <h2 id="cookie-title" className="text-lg font-semibold">Your privacy, your choice</h2>
            <p className="mt-1 text-sm leading-6 text-muted">
              Essential cookies keep the site working. Analytics and advertising tags stay off unless you allow them.
            </p>
          </div>
          {preferencesOpen ? (
            <button type="button" className="icon-button -mr-2 -mt-2" onClick={closePreferences} aria-label="Close cookie settings">
              <X size={18} aria-hidden="true" />
            </button>
          ) : null}
        </div>
        {preferencesOpen ? (
          <div className="mt-4 space-y-3 border-t border-ui pt-4">
            <label className="consent-option">
              <span><strong>Necessary</strong><small>Required for core site functions. Always active.</small></span>
              <input type="checkbox" checked disabled aria-label="Necessary cookies are always active" />
            </label>
            <label className="consent-option">
              <span><strong>Analytics</strong><small>Helps us understand site performance and usage.</small></span>
              <input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} />
            </label>
            <label className="consent-option">
              <span><strong>Marketing</strong><small>Enables advertising measurement and support widgets.</small></span>
              <input type="checkbox" checked={marketing} onChange={(event) => setMarketing(event.target.checked)} />
            </label>
            <div className="flex flex-wrap gap-2 pt-1">
              <button className="button button-primary button-sm" type="button" onClick={() => saveConsent({ necessary: true, analytics, marketing })}>Save preferences</button>
              <button className="button button-secondary button-sm" type="button" onClick={() => saveConsent({ necessary: true, analytics: false, marketing: false })}>Reject optional</button>
            </div>
          </div>
        ) : (
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="button button-primary button-sm" type="button" onClick={() => saveConsent({ necessary: true, analytics: true, marketing: true })}>Accept all</button>
            <button className="button button-secondary button-sm" type="button" onClick={() => saveConsent({ necessary: true, analytics: false, marketing: false })}>Reject optional</button>
            <button className="button button-ghost button-sm" type="button" onClick={openPreferences}>Preferences</button>
          </div>
        )}
        <p className="mt-3 text-xs text-muted">You can change your choice at any time from the footer.</p>
      </section>
    </div>
  );
}
