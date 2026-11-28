import { useEffect, useRef } from "react";
import heroVideoSrc from "@/assets/cnc-hero.mp4";

export function HeroVideo() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    const wrap = wrapRef.current;
    if (!v || !wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = true;
    let ready = Boolean((window as unknown as { __rkIntroDone?: boolean }).__rkIntroDone);

    const sync = () => {
      if (ready && visible) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    };

    const onIntroDone = () => {
      ready = true;
      sync();
    };

    window.addEventListener("rk:intro-done", onIntroDone);
    const fallback = window.setTimeout(onIntroDone, 2500);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.1 },
    );
    io.observe(wrap);

    sync();

    return () => {
      window.removeEventListener("rk:intro-done", onIntroDone);
      window.clearTimeout(fallback);
      io.disconnect();
      v.pause();
    };
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden bg-[oklch(0.10_0.014_50)]">
      <video
        ref={videoRef}
        src={heroVideoSrc}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.10_0.014_50)/0.55] via-[oklch(0.10_0.014_50)/0.35] to-[oklch(0.10_0.014_50)/0.85]" />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)", opacity: 0.4 }}
      />
    </div>
  );
}
