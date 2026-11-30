"use client";

import Script from "next/script";
import { useConsent } from "@/components/providers/ConsentProvider";

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
const metaId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const xPixelId = process.env.NEXT_PUBLIC_X_PIXEL_ID;
const snapId = process.env.NEXT_PUBLIC_SNAP_PIXEL_ID;
const tawkProperty = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID;
const tawkWidget = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID;

const safeJson = (value: string) => JSON.stringify(value).replace(/</g, "\\u003c");

export function AnalyticsProvider() {
  const { consent, ready } = useConsent();
  const allowAnalytics = ready && consent.analytics;
  const allowMarketing = ready && consent.marketing;

  return (
    <>
      {allowAnalytics && gaId && !gtmId ? (
        <Script
          id="parivest-ga4"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};window.gtag('js',new Date());window.gtag('config',${safeJson(gaId)},{anonymize_ip:true});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(${safeJson(gaId)});document.head.appendChild(s);})();`,
          }}
        />
      ) : null}
      {allowAnalytics && gtmId ? (
        <Script
          id="parivest-gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});(function(w,d,s,l,i){var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode?.insertBefore(j,f);})(window,document,'script','dataLayer',${safeJson(gtmId)});`,
          }}
        />
      ) : null}
      {allowMarketing && metaId ? (
        <Script
          id="parivest-meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode?.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${safeJson(metaId)});fbq('track','PageView');`,
          }}
        />
      ) : null}
      {allowMarketing && xPixelId ? (
        <Script
          id="parivest-x-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',a=t.getElementsByTagName(n)[0],a.parentNode?.insertBefore(u,a))}(window,document,'script');twq('config',${safeJson(xPixelId)});`,
          }}
        />
      ) : null}
      {allowMarketing && snapId ? (
        <Script
          id="parivest-snap-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(e,t,n){if(e.snaptr)return;var a=e.snaptr=function(){a.handleRequest?a.handleRequest.apply(a,arguments):a.queue.push(arguments)};a.queue=[];var s='script';var r=t.createElement(s);r.async=!0;r.src=n;var u=t.getElementsByTagName(s)[0];u.parentNode?.insertBefore(r,u)}(window,document,'https://sc-static.net/scevent.min.js');snaptr('init',${safeJson(snapId)});snaptr('track','PAGE_VIEW');`,
          }}
        />
      ) : null}
      {allowMarketing && tawkProperty && tawkWidget ? (
        <Script
          src={`https://embed.tawk.to/${encodeURIComponent(tawkProperty)}/${encodeURIComponent(tawkWidget)}`}
          strategy="lazyOnload"
        />
      ) : null}
    </>
  );
}
