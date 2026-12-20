"use client";

import { useEffect } from "react";

// The Google tag for Google Analytics (account "Rocket Llama Labs", property
// "rocketllamalabs.com"). It reports page views on every public page. The tag
// ID is public: it is visible in the page source of any site that uses one.
// Leave it empty to switch the tag off.
export const GOOGLE_TAG_ID = "GTM-PR2CVHQZ";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function GoogleTag() {
  useEffect(() => {
    if (!GOOGLE_TAG_ID || document.getElementById("google-tag")) return;
    // Google's standard loader. gtag has to push the arguments object itself,
    // not an array copy, or the tag ignores the call.
    window.dataLayer = window.dataLayer || [];
    const gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    } as (...args: unknown[]) => void;
    gtag("js", new Date());
    const s = document.createElement("script");
    s.id = "google-tag";
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`;
    document.head.appendChild(s);
  }, []);
  return null;
}
