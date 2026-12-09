"use client";

import { useEffect, useRef, useState } from "react";

// The overview video on the ad landing pages. It starts playing with the sound
// off once it scrolls into view, and one tap turns the sound on and starts it
// over. Visitors who prefer reduced motion get a still poster and the normal
// player controls instead.
export function LanderVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || sound) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      });
    }, { threshold: 0.5 });
    io.observe(v);
    return () => io.disconnect();
  }, [sound]);

  function turnSoundOn() {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.loop = false;
    v.currentTime = 0;
    v.play().catch(() => {});
    setSound(true);
  }

  return (
    <div className="lvid">
      <video ref={ref} muted={!sound} loop={!sound} controls={sound} playsInline preload="metadata" poster="/v7/video-poster.png" aria-label="Rocket Llama Labs overview video, 62 seconds">
        <source src="/v7/video/rocket-llama-overview.mp4" type="video/mp4" />
      </video>
      {sound ? null : (
        <button type="button" className="lvid-sound" onClick={turnSoundOn}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z" /></svg>
          Tap to play with sound
        </button>
      )}
    </div>
  );
}
