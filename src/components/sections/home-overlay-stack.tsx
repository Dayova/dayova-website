"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./home-overlay-stack.module.css";

export function HomeOverlayStack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = ref.current;
    const previous = stack?.firstElementChild;
    if (!stack || !(previous instanceof HTMLElement)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previousHeight = 0;

    const measure = () => {
      frame = 0;
      const height = previous.offsetHeight;
      if (height !== previousHeight) {
        stack.style.setProperty("--overlay-previous-height", `${height}px`);
        previousHeight = height;
      }
      stack.dataset.overlayReady = String(height > 0 && !reducedMotion.matches);
    };
    const scheduleMeasure = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(previous);
    reducedMotion.addEventListener("change", scheduleMeasure);
    window.addEventListener("resize", scheduleMeasure);
    measure();

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      window.cancelAnimationFrame(frame);
      delete stack.dataset.overlayReady;
      stack.style.removeProperty("--overlay-previous-height");
    };
  }, []);

  return <div ref={ref} className={styles.stack} data-overlay-stack>{children}</div>;
}
