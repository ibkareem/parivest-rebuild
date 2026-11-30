export type ConsentChoice = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  twq?: (...args: unknown[]) => void;
  snaptr?: (...args: unknown[]) => void;
  __parivestConsent?: ConsentChoice;
};

export function publishConsent(consent: ConsentChoice): void {
  if (typeof window === "undefined") return;
  (window as AnalyticsWindow).__parivestConsent = consent;
}

export function initializeGoogleAnalytics(id: string): void {
  if (typeof window === "undefined" || !id) return;
  const target = window as AnalyticsWindow;
  target.dataLayer = target.dataLayer ?? [];
  target.gtag = target.gtag ?? ((...args: unknown[]) => target.dataLayer?.push(args));
  target.gtag("js", new Date());
  target.gtag("config", id, { anonymize_ip: true });
}

export function trackEvent(name: string, parameters?: Record<string, string | number | boolean>): void {
  if (typeof window === "undefined") return;
  const target = window as AnalyticsWindow;
  if (!target.__parivestConsent?.analytics) return;
  target.gtag?.("event", name, parameters ?? {});
}
