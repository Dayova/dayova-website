"use client";

import { useEffect, useRef, useState } from "react";
import { brandPetal } from "@/components/brand-geometry";
import {
  introTiming, paintFlower, paintPetalFlights, phase, projectHeaderLetters,
  prepareHeaderLetters, restoreHeaderLetters, type ProjectedLetters,
} from "./home-intro-motion";
import styles from "./home-intro.module.css";

type IntroPhase = "loading" | "playing" | "docking" | "landed" | "complete";

// Client navigation keeps this module alive; a full page load resets it.
let introStarted = false;

function isHomepageDocument() {
  if (typeof window === "undefined") return true;
  const navigation = performance.getEntriesByType("navigation")[0];
  return !navigation || new URL(navigation.name).pathname === "/";
}

export function HomeIntro() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ownsIntro = useRef(false);
  const [stage, setStage] = useState<IntroPhase>(() =>
    introStarted || !isHomepageDocument() ? "complete" : "loading",
  );

  useEffect(() => {
    if (!ownsIntro.current) {
      if (introStarted || !isHomepageDocument()) return;
      introStarted = true;
      // Keep ownership through React's development effect setup/cleanup cycle.
      ownsIntro.current = true;
    }
    const root = rootRef.current;
    if (!root) return;
    const scene = root.querySelector<HTMLElement>("[data-intro-scene]")!;
    const backdrop = root.querySelector<HTMLElement>("[data-intro-backdrop]")!;
    const wordmark = document.querySelector<SVGSVGElement>("header [data-header-wordmark]");
    const paths = Array.from(document.querySelectorAll<SVGPathElement>("header [data-header-wordmark-letter]"));
    if (!wordmark || paths.length !== 6) {
      const skipFrame = requestAnimationFrame(() => setStage("complete"));
      return () => cancelAnimationFrame(skipFrame);
    }

    const letters = prepareHeaderLetters(paths);
    const flower = {
      circles: Array.from(root.querySelectorAll<SVGCircleElement>("[data-intro-circle]")),
      petals: Array.from(root.querySelectorAll<SVGPathElement>("[data-intro-petal]")),
      contours: Array.from(root.querySelectorAll<SVGPathElement>("[data-intro-contour]")),
      circleGroup: root.querySelector<SVGGElement>("[data-intro-circles]")!,
    };
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const previousOverflow = document.body.style.overflow;
    let frame = 0;
    let elapsed = 0;
    let previousTime = 0;
    let cancelled = false;
    let finished = false;
    let currentStage: IntroPhase = "loading";
    let viewport = { width: innerWidth, height: innerHeight };
    let flights: ProjectedLetters = [];
    const setPhase = (next: IntroPhase) => {
      if (currentStage !== next) { currentStage = next; setStage(next); }
    };
    const measure = () => {
      viewport = { width: innerWidth, height: innerHeight };
      const center = { x: viewport.width / 2, y: viewport.height * .46 };
      const scale = Math.min(420, viewport.width * .82, viewport.height * .62) / 440;
      scene.style.transform = `translate3d(${center.x - 220}px, ${center.y - 220}px, 0) scale(${scale})`;
      const matrix = wordmark.getScreenCTM();
      if (matrix) flights = projectHeaderLetters(letters, matrix, { center, scale });
    };
    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(frame);
      restoreHeaderLetters(letters);
      document.body.style.overflow = previousOverflow;
      setPhase("complete");
    };
    const paint = (t: number) => {
      paintFlower(flower, Math.min(t, introTiming.flightStart));
      backdrop.style.opacity = String(1 - phase(t, introTiming.flightStart, 750));
      if (t >= introTiming.flightStart) {
        const ink = getComputedStyle(wordmark).color.match(/[\d.]+/g)?.slice(0, 3).map(Number) ?? [26, 26, 26];
        paintPetalFlights(flower, flights, t, ink);
        setPhase(t >= introTiming.lastArrival ? "landed" : "docking");
        if (t >= introTiming.lastArrival) document.body.style.overflow = previousOverflow;
      } else paths.forEach(path => path.setAttribute("opacity", "0"));
    };
    const tick = (now: number) => {
      if (cancelled || finished) return;
      if (!document.hidden) elapsed += Math.max(0, now - previousTime);
      previousTime = now;
      if (elapsed >= introTiming.duration) { finish(); return; }
      paint(elapsed);
      frame = requestAnimationFrame(tick);
    };
    const resize = () => { if (!finished) { measure(); paint(elapsed); } };
    const motionChange = () => { if (preference.matches) finish(); };
    const visibilityChange = () => { previousTime = performance.now(); };
    const skip = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Tab") finish();
    };
    const fallback = setTimeout(finish, 9000);
    let assetTimeout: ReturnType<typeof setTimeout> | undefined;

    if (preference.matches || window.scrollY > 8 || window.location.hash) finish();
    else {
      document.body.style.overflow = "hidden";
      measure();
      paint(0);
      const images = Array.from(document.querySelectorAll<HTMLImageElement>("[data-hero-devices] img"));
      const ready = Promise.allSettled([document.fonts.ready, ...images.map(image => image.decode().catch(() => undefined))]);
      const timeout = new Promise<void>(resolve => { assetTimeout = setTimeout(resolve, 600); });
      void Promise.race([ready, timeout]).then(() => {
        if (cancelled || finished) return;
        clearTimeout(assetTimeout);
        measure();
        setPhase("playing");
        previousTime = performance.now();
        frame = requestAnimationFrame(tick);
      });
    }
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", skip);
    preference.addEventListener("change", motionChange);
    document.addEventListener("visibilitychange", visibilityChange);
    return () => {
      cancelled = true;
      clearTimeout(fallback);
      clearTimeout(assetTimeout);
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      restoreHeaderLetters(letters);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", skip);
      preference.removeEventListener("change", motionChange);
      document.removeEventListener("visibilitychange", visibilityChange);
    };
  }, []);

  return (
    <>
      <noscript><style>{`[data-home-intro] { display: none !important; } [aria-labelledby="home-hero-title"] *, [aria-labelledby="home-hero-title"]::before, body:has(#home-hero-title) header * { animation: none !important; } [data-header-brand-mark] { opacity: 0 !important; } [data-header-wordmark] { transform: translateX(-38px); }`}</style></noscript>
      <div ref={rootRef} className={styles.intro} data-home-intro={stage} aria-hidden="true">
        <div data-intro-backdrop className={styles.backdrop} />
        <div data-intro-scene className={styles.scene}>
          <svg viewBox="-220 -220 440 440" width="440" height="440" focusable="false">
            <g data-intro-circles fill="#00baff">
              {Array.from({ length: 9 }, (_, index) => <circle data-intro-circle key={index} r="87" fillOpacity=".58" />)}
            </g>
            <g fill="#00baff">
              {Array.from({ length: 6 }, (_, index) => <path data-intro-petal key={index} d={brandPetal} opacity="0" />)}
            </g>
            <g fill="none" stroke="#00a6e6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {Array.from({ length: 6 }, (_, index) => <path data-intro-contour key={index} d={brandPetal} pathLength="1" strokeDasharray="1" strokeDashoffset="1" opacity="0" />)}
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}
