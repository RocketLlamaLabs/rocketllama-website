"use client";

// The Call button on the ad landing pages. A tap is reported to the Meta pixel
// as a Contact event when the pixel is on the page; without it, nothing extra
// happens and the link simply dials.
export function LanderCall({ href, label }: { href: string; label: string }) {
  function report() {
    const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
    if (fbq) fbq("track", "Contact");
  }
  return <a className="btn" href={href} data-lander-call onClick={report}>Call {label}</a>;
}
