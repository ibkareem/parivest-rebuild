"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { publishConsent, type ConsentChoice } from "@/lib/analytics";

const STORAGE_KEY = "parivest-consent-v1";

const essentialOnly: ConsentChoice = { necessary: true, analytics: false, marketing: false };

type ConsentContextValue = {
  consent: ConsentChoice;
  ready: boolean;
  saved: boolean;
  saveConsent: (next: ConsentChoice) => void;
  openPreferences: () => void;
  preferencesOpen: boolean;
  closePreferences: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<ConsentChoice>(essentialOnly);
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (
          typeof parsed === "object" &&
          parsed !== null &&
          "analytics" in parsed &&
          "marketing" in parsed &&
          typeof parsed.analytics === "boolean" &&
          typeof parsed.marketing === "boolean"
        ) {
          const restored: ConsentChoice = {
            necessary: true,
            analytics: parsed.analytics,
            marketing: parsed.marketing,
          };
          setConsent(restored);
          publishConsent(restored);
          setSaved(true);
        }
      }
    } catch {
      // Invalid or blocked storage falls back to essential-only consent.
    } finally {
      setReady(true);
    }
  }, []);

  const saveConsent = useCallback((next: ConsentChoice) => {
    const normalized: ConsentChoice = {
      necessary: true,
      analytics: next.analytics,
      marketing: next.marketing,
    };
    setConsent(normalized);
    publishConsent(normalized);
    setSaved(true);
    setPreferencesOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Consent still applies for this session if local storage is unavailable.
    }
  }, []);

  const value = useMemo<ConsentContextValue>(
    () => ({
      consent,
      ready,
      saved,
      saveConsent,
      openPreferences: () => setPreferencesOpen(true),
      preferencesOpen,
      closePreferences: () => setPreferencesOpen(false),
    }),
    [consent, ready, saved, saveConsent, preferencesOpen],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent(): ConsentContextValue {
  const context = useContext(ConsentContext);
  if (!context) throw new Error("useConsent must be used within ConsentProvider");
  return context;
}
