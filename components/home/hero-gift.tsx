"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { GiftBoxArt } from "@/components/home/gift-box-art";
import { cn } from "@/lib/utils/cn";

// three.js loads only in the browser, after the page, in its own bundle.
const GiftBoxScene = dynamic(() => import("@/components/three/gift-box-scene").then((m) => m.GiftBoxScene), {
  ssr: false,
});

type Mode = "art" | "tap" | "3d";

/** Decides whether this visitor gets the 3D gift box or the lightweight illustrated one. */
function chooseMode(): Mode {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "art";
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return "art";
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 2) return "art";
  try {
    const canvas = document.createElement("canvas");
    if (!canvas.getContext("webgl2") && !canvas.getContext("webgl")) return "art";
  } catch {
    return "art";
  }
  return "3d";
}

/**
 * Hero gift: the illustrated box renders first (fast, no JavaScript needed), then is replaced by
 * the 3D box once it's ready. Scrolling through the hero, or tapping the box, opens it.
 */
export function HeroGift({ className }: { className?: string }) {
  const [mode, setMode] = useState<Mode>("art");
  const [ready, setReady] = useState(false);
  const [lowPower, setLowPower] = useState(false);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const tapped = useRef(false);

  useEffect(() => {
    // Reading browser capabilities is only possible after hydration.
    const phone = window.matchMedia("(max-width: 640px)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLowPower(phone || (navigator.hardwareConcurrency ?? 8) <= 4);
    // On phones the 3D box loads only when tapped, so the page stays fast for everyone else.
    const decide = () => {
      const chosen = chooseMode();
      setMode(chosen === "3d" && phone ? "tap" : chosen);
    };
    // Fetch the 3D code only once the page has loaded and the browser is idle, so it never
    // delays the first paint or typing on slow phones.
    let idle: number | undefined;
    const start = () => {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(decide, { timeout: 3000 })
        : window.setTimeout(decide, 1500);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (idle !== undefined) (window.cancelIdleCallback ?? window.clearTimeout)(idle);
    };
  }, []);

  useEffect(() => {
    if (mode !== "3d") return;
    const el = root.current;
    if (!el) return;
    const section = el.closest("section") ?? el;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrolled = Math.min(Math.max(-rect.top / (rect.height * 0.7), 0), 1);
      progress.current = Math.max(scrolled, tapped.current ? 1 : 0);
    };
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(section);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [mode]);

  return (
    <div
      ref={root}
      className={cn("relative aspect-square w-full max-w-md", className)}
      data-hero-gift={mode === "3d" && ready ? "3d" : "art"}
      onClick={() => {
        tapped.current = !tapped.current;
        progress.current = tapped.current ? 1 : 0;
      }}
    >
      <GiftBoxArt
        className={cn("absolute inset-0 max-w-none transition-opacity duration-700", ready && "opacity-0")}
      />
      {mode === "tap" ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            tapped.current = true;
            progress.current = 1;
            setMode("3d");
          }}
          className="bg-navy/80 text-white-cool absolute bottom-4 left-1/2 min-h-11 -translate-x-1/2 rounded-full px-5 text-sm backdrop-blur"
        >
          Tap to open in 3D
        </button>
      ) : null}
      {mode === "3d" && visible ? (
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            ready ? "opacity-100" : "opacity-0",
          )}
        >
          <GiftBoxScene progress={progress} lowPower={lowPower} onReady={() => setReady(true)} />
        </div>
      ) : null}
    </div>
  );
}
