"use client";

import { useEffect } from "react";

// The Meta (Facebook) pixel for our own ads. It reports a page view on every
// public page, and the booking form reports "Schedule" when a call is booked
// (src/components/v2/behavior/book-funnel.js), so Meta can tell which ad led
// to a booking. The pixel ID is public: it is visible in the page source of
// any site that uses one. Leave it empty to switch the pixel off.
export const META_PIXEL_ID = "2131244044162202";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

export function MetaPixel() {
  useEffect(() => {
    if (!META_PIXEL_ID || window.fbq) return;
    // Meta's standard loader: calls queue until fbevents.js arrives. The
    // script itself reports later page views as the visitor moves between
    // pages, so one PageView here is enough.
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as Fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
    fbq("init", META_PIXEL_ID);
    fbq("track", "PageView");
  }, []);
  return null;
}
