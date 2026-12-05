"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function HomeAboutComparison({ children, className }: { children: ReactNode; className: string | undefined }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    const card = root?.querySelector<HTMLElement>("[data-comparison-after]");
    const track = card?.querySelector<HTMLElement>("[data-comparison-track]");
    const group = track?.firstElementChild;
    if (!card || !track || !group) return;

    const media = window.matchMedia("(hover: hover) and (min-width: 1200px) and (prefers-reduced-motion: no-preference)");
    let loop: Animation | undefined;
    let settle: Animation | undefined;
    const groupGap = () => parseFloat(getComputedStyle(track).rowGap) || 0;
    let period = group.getBoundingClientRect().height + groupGap();

    const offset = () => {
      const transform = getComputedStyle(track).transform;
      return transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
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
        [{ transform: "translateY(0px)" }, { transform: `translateY(-${period}px)` }],
        { duration: period / 48 * 1000, iterations: Infinity, easing: "linear" },
      );
      loop.currentTime = ((-current % period + period) % period) / 48 * 1000;
    };
    const stop = () => {
      if (!loop) return;
      const current = offset();
      cancel();
      track.style.transform = `translateY(${current}px)`;
      const boundary = Math.round(-current / period) * -period;
      const animation = track.animate(
        [{ transform: `translateY(${current}px)` }, { transform: `translateY(${boundary}px)` }],
        { duration: 600, easing: "cubic-bezier(.25, 1, .5, 1)", fill: "forwards" },
      );
      settle = animation;
      void animation.finished.then(() => {
        if (settle === animation) reset();
      }).catch(() => { /* Cancellation is expected on re-entry or resize. */ });
    };
    const resize = new ResizeObserver(() => {
      const nextPeriod = group.getBoundingClientRect().height + groupGap();
      if (Math.abs(nextPeriod - period) < .5) return;
      const current = offset();
      cancel();
      period = nextPeriod;
      track.style.transform = `translateY(${current}px)`;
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
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
