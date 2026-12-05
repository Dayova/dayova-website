"use client";

import { useEffect, useRef, type ReactNode } from "react";

function bindTrackMotion(track: HTMLElement, media: MediaQueryList) {
  const card = track.closest("article");
  const group = track.firstElementChild;
  if (!card || !group) return;

  const translate = (distance: number) => `translateX(${distance}px)`;
  const measurePeriod = () => {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return group.getBoundingClientRect().width + gap;
  };

  let loop: Animation | undefined;
  let period = measurePeriod();

  const offset = () => {
    const transform = getComputedStyle(track).transform;
    if (transform === "none") return 0;
    return new DOMMatrixReadOnly(transform).m41;
  };
  const cancel = () => {
    loop?.cancel();
    loop = undefined;
  };
  const reset = () => {
    cancel();
    track.style.removeProperty("transform");
    track.removeAttribute("data-comparison-moving");
  };
  const start = () => {
    if (!media.matches || period <= 0) return;
    const current = offset();
    cancel();
    track.setAttribute("data-comparison-moving", "");
    loop = track.animate(
      [{ transform: translate(0) }, { transform: translate(-period) }],
      { duration: period / 48 * 1000, iterations: Infinity, easing: "linear" },
    );
    loop.currentTime = ((-current % period + period) % period) / 48 * 1000;
  };
  const stop = () => {
    if (!loop) return;
    const current = offset();
    cancel();
    track.style.transform = translate(current);
  };
  const resize = new ResizeObserver(() => {
    const nextPeriod = measurePeriod();
    if (Math.abs(nextPeriod - period) < .5) return;
    const current = offset();
    cancel();
    period = nextPeriod;
    track.style.transform = translate(current);
    if (media.matches && card.matches(":hover")) start();
    else reset();
  });
  resize.observe(group);
  card.addEventListener("pointerenter", start);
  card.addEventListener("pointerleave", stop);
  media.addEventListener("change", reset);

  return () => {
    resize.disconnect();
    card.removeEventListener("pointerenter", start);
    card.removeEventListener("pointerleave", stop);
    media.removeEventListener("change", reset);
    reset();
  };
}

export function HomeAboutComparison({ children, className }: { children: ReactNode; className: string | undefined }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = ref.current?.querySelector<HTMLElement>("[data-comparison-track]");
    if (!track) return;

    const media = window.matchMedia("(hover: hover) and (min-width: 1200px) and (prefers-reduced-motion: no-preference)");
    return bindTrackMotion(track, media);
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
