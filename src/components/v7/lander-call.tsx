"use client";

// The Call button on the ad landing pages. A tap is reported to the Meta pixel
// as a Contact event and to Google Analytics as a lead ("generate_lead" with
// method "phone_tap", so taps can be told apart from booked calls). Each report
// is sent only when its tag is on the page; without them, nothing extra happens
// and the link simply dials.
export function LanderCall({ href, label }: { href: string; label: string }) {
  function report() {
    const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
    if (fbq) fbq("track", "Contact");
    if (window.gtag) window.gtag("event", "generate_lead", { method: "phone_tap" });
  }
  return <a className="btn" href={href} data-lander-call onClick={report}>Call {label}</a>;
}
