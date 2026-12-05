"use client";

import { useEffect, useRef, type ReactNode } from "react";

function bindTrackMotion(track: HTMLElement, media: MediaQueryList) {
  const card = track.closest("article");
  const group = track.firstElementChild;
  if (!card || !group) return;

  const horizontal = track.dataset.comparisonTrack === "horizontal";
  const translate = (distance: number) => `translate${horizontal ? "X" : "Y"}(${distance}px)`;
  const measurePeriod = () => {
    const bounds = group.getBoundingClientRect();
    const style = getComputedStyle(track);
    const gap = horizontal ? style.columnGap : style.rowGap;
    return (horizontal ? bounds.width : bounds.height) + (parseFloat(gap) || 0);
  };

  let loop: Animation | undefined;
  let settle: Animation | undefined;
  let period = measurePeriod();

  const offset = () => {
    const transform = getComputedStyle(track).transform;
    if (transform === "none") return 0;
    const matrix = new DOMMatrixReadOnly(transform);
    return horizontal ? matrix.m41 : matrix.m42;
  };
  const cancel = () => {
    loop?.cancel();
    settle?.cancel();
    loop = undefined;
    settle = undefined;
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
    if (horizontal) return;

    const boundary = Math.round(-current / period) * -period;
    const animation = track.animate(
      [{ transform: translate(current) }, { transform: translate(boundary) }],
      { duration: 600, easing: "cubic-bezier(.25, 1, .5, 1)", fill: "forwards" },
    );
    settle = animation;
    void animation.finished.then(() => {
      if (settle === animation) reset();
    }).catch(() => { /* Cancellation is expected on re-entry or resize. */ });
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
    const root = ref.current;
    if (!root) return;

    const media = window.matchMedia("(hover: hover) and (min-width: 1200px) and (prefers-reduced-motion: no-preference)");
    const dispose = Array.from(root.querySelectorAll<HTMLElement>("[data-comparison-track]"), (track) => bindTrackMotion(track, media));
    return () => dispose.forEach((cleanup) => cleanup?.());
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
