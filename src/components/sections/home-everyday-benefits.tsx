"use client";

import { useEffect, useRef, useState } from "react";

import { HomeBenefitVisual } from "./home-benefit-visual";
import { StoreDownloadLink } from "@/components/store-download-link";
import styles from "./home-everyday-benefits.module.css";

const benefits = [
  {
    opening: "Dein Stoff,",
    visual: "steps",
    title: "in kleinen Lernschritten.",
    description:
      "Dayova teilt deinen Prüfungsstoff in kleine Lernschritte auf. So gehst du deine Vorbereitung Schritt für Schritt an.",
  },
  {
    opening: "Deine Lernzeiten,",
    visual: "days",
    title: "fest eingeplant.",
    description:
      "Du legst fest, wann du Zeit hast. Dayova verteilt deinen Stoff auf diese Lernzeiten und berücksichtigt deinen Prüfungstermin.",
  },
  {
    opening: "Dein nächster Schritt,",
    visual: "today",
    title: "schon vorbereitet.",
    description:
      "Beim Öffnen siehst du, was heute ansteht. Dein nächster Lernschritt ist vorbereitet, damit du direkt anfangen kannst.",
  },
  {
    opening: "Dein Prüfungstermin,",
    visual: "exam",
    title: "immer im Blick.",
    description:
      "Dayova berücksichtigt deinen Prüfungstermin bei der Planung. So verteilst du deine Vorbereitung auf die Zeit, die dir noch bleibt.",
  },
] as const;

export function HomeEverydayBenefits() {
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const scrollLayout = useRef({ enabled: false, distance: 0, top: 0, pageTop: 0 });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    const rail = railRef.current;
    if (!stage || !frame || !rail) return;

    const desktop = window.matchMedia("(min-width: 1100px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;

    function syncScroll() {
      animationFrame = 0;
      if (!stage || !rail || !scrollLayout.current.enabled) return;
      const { distance, top, pageTop } = scrollLayout.current;
      const fraction = Math.max(0, Math.min(1, (window.scrollY - pageTop + top) / distance));
      rail.scrollLeft = fraction * distance;
    }

    function onPageScroll() {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(syncScroll);
    }

    function measure() {
      if (!stage || !frame || !rail) return;
      const panel = rail.firstElementChild?.firstElementChild;
      if (!(panel instanceof HTMLElement)) return;

      const carouselTop = desktop.matches ? 112 : 96;
      const bottomSpace = desktop.matches ? 24 : 16;
      const minimumHeight = desktop.matches ? 220 : 160;
      const captionAndControls = frame.offsetHeight - rail.offsetTop - panel.offsetHeight;
      const availableHeight = window.innerHeight - carouselTop - bottomSpace - captionAndControls;

      if (desktop.matches) {
        const panelHeight = Math.max(minimumHeight, Math.min(480, window.innerWidth * (480 / 1420)));
        frame.style.setProperty("--panel-height", `${panelHeight}px`);
      } else {
        const maximumHeight = window.innerWidth < 700 ? 400 : 480;
        const reservedHeight = carouselTop + bottomSpace + captionAndControls;
        // The small viewport stays stable when a mobile browser hides its address bar.
        frame.style.setProperty("--panel-height", `clamp(${minimumHeight}px, calc(100svh - ${reservedHeight}px), ${maximumHeight}px)`);
      }

      const distance = Math.max(0, rail.scrollWidth - rail.clientWidth);
      const enabled = !reducedMotion.matches && distance > 0 && availableHeight >= minimumHeight;
      // Keep the full composition height and let the frame sit higher on short
      // desktops so the captions and carousel controls remain in view.
      const top = desktop.matches
        ? Math.min(carouselTop - rail.offsetTop, window.innerHeight - bottomSpace - frame.offsetHeight)
        : carouselTop - rail.offsetTop;
      const section = stage.closest("section");
      const stack = section?.parentElement;
      // The overlay pins the whole section after the carousel finishes. Measure
      // its natural page position so reversing or using the slider stays exact.
      const pageTop = section && stack?.hasAttribute("data-overlay-stack")
        ? window.scrollY + stack.getBoundingClientRect().top +
          stage.getBoundingClientRect().top - section.getBoundingClientRect().top
        : window.scrollY + stage.getBoundingClientRect().top;
      scrollLayout.current = { enabled, distance, top, pageTop };
      stage.dataset.scrollDriven = String(enabled);
      stage.style.height = enabled ? `${frame.offsetHeight + distance}px` : "auto";
      frame.style.top = enabled ? `${top}px` : "auto";
      if (enabled) syncScroll();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(rail);
    desktop.addEventListener("change", measure);
    reducedMotion.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onPageScroll, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", measure);
      reducedMotion.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onPageScroll);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  function moveCarousel(value: number) {
    const rail = railRef.current;
    const stage = stageRef.current;
    if (!rail || !stage) return;
    const fraction = value / 100;
    rail.scrollLeft = fraction * (rail.scrollWidth - rail.clientWidth);
    setProgress(value);
    if (scrollLayout.current.enabled) {
      const { distance, top, pageTop } = scrollLayout.current;
      window.scrollTo({
        top: pageTop - top + fraction * distance,
        behavior: "instant",
      });
    }
  }

  return (
    <section
      id="mehr-zeit-fuer-dich"
      className={styles.section}
      aria-labelledby="everyday-benefits-title"
    >
      <div className={styles.intro}>
        <h2 id="everyday-benefits-title" className={styles.heading}>
          <span>Damit nach der Schule</span>{" "}
          <span className={styles.muted}>noch Zeit für dich bleibt.</span>
        </h2>
        <div className={styles.lead}>
          <p>
            Dayova teilt deinen Prüfungsstoff ein und plant ihn in deine
            Lernzeiten. So siehst du, womit du heute anfangen kannst.
          </p>
          <StoreDownloadLink className={styles.download}>
            App herunterladen
          </StoreDownloadLink>
        </div>
      </div>

      <div ref={stageRef} className={styles.stage}>
        <div ref={frameRef} className={styles.frame}>
          <div
            ref={railRef}
            id="everyday-benefits-cards"
            className={styles.rail}
            role="list"
            aria-label="Vorteile von Dayova"
            tabIndex={0}
            onScroll={(event) => {
              const rail = event.currentTarget;
              const distance = rail.scrollWidth - rail.clientWidth;
              setProgress(distance > 0 ? (rail.scrollLeft / distance) * 100 : 0);
            }}
          >
            {benefits.map((benefit) => (
              <article className={styles.card} role="listitem" key={benefit.opening}>
                <div className={styles.panel}>
                  <HomeBenefitVisual variant={benefit.visual} />
                </div>
                <div className={styles.copy}>
                  <h3>
                    <span className={styles.muted}>{benefit.opening}</span>
                    <span>{benefit.title}</span>
                  </h3>
                  <p>{benefit.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.progress}>
            <input
              className={styles.slider}
              type="range"
              min="0"
              max="100"
              step="0.1"
              value={progress}
              aria-label="Karten durchsehen"
              aria-controls="everyday-benefits-cards"
              aria-valuetext={`${Math.round(progress)} Prozent`}
              onChange={(event) => moveCarousel(Number(event.currentTarget.value))}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
