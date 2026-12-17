"use client";

import { useEffect } from "react";

// Remembers which campaign link a visitor arrived through (the utm_ tags on
// the address, for example a Facebook post's link), so a booking made later in
// the visit, or within 30 days on the same browser, can say where it came
// from. Only the campaign tags are kept: nothing about the person. The booking
// form reads them back (src/components/v2/behavior/book-funnel.js) and sends
// them to the CRM with the booking.
export const CAMPAIGN_KEY = "rll_campaign";
const KEEP_MS = 30 * 24 * 3600 * 1000;
const TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

export function CampaignTags() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const tags: Record<string, string> = {};
      for (const name of TAGS) {
        const value = (params.get(name) ?? "").trim().slice(0, 120);
        if (value) tags[name] = value;
      }
      // The newest tagged link wins; a visit with no tags keeps what is stored.
      if (Object.keys(tags).length === 0) return;
      window.localStorage.setItem(CAMPAIGN_KEY, JSON.stringify({ tags, at: Date.now(), keep: KEEP_MS }));
    } catch {
      // Storage switched off: the booking simply carries no campaign.
    }
  }, []);
  return null;
}
