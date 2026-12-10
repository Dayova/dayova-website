"use client";

import { Fragment, type ReactNode, useEffect, useRef } from "react";
import type { IconSvgElement } from "@hugeicons/react";
import { DashboardSquare01Icon, ArrowReloadHorizontalIcon } from "@hugeicons/core-free-icons";
import { DayovaIcon } from "@/components/ui/huge-icon";
import styles from "./home-app-features.module.css";

function FeatureIllustration({ screen, alt }: { screen: string; alt: string }) {
  return (
    <div className={styles.illustration}>
      <svg viewBox="0 0 520 440" fill="none" role="img" aria-label={alt}>
        {screen === "plans" ? (
          <>
            <g className={styles.paperBack}><rect x="177" y="40" width="292" height="348" rx="48" fill="currentColor" opacity=".14" /></g>
            <g className={styles.paperMiddle}><rect x="131" y="51" width="292" height="348" rx="48" fill="currentColor" opacity=".2" /></g>
            <g className={styles.paperFront}>
              <rect x="80" y="68" width="292" height="348" rx="48" fill="currentColor" opacity=".28" />
              <rect x="118" y="107" width="130" height="17" rx="8.5" fill="currentColor" opacity=".45" />
              {[0, 1, 2].map(i => (
                <g key={i} className={styles.planStep} style={{ animationDelay: `${i * .2}s` }}>
                  <rect x="115" y={155 + i * 72} width="43" height="43" rx="15" fill="currentColor" opacity=".25" />
                  <path d={`M125 ${177 + i * 72}L134 ${186 + i * 72}L149 ${168 + i * 72}`} stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity=".75" />
                  <rect x="180" y={164 + i * 72} width={i === 1 ? 112 : 140} height="12" rx="6" fill="currentColor" opacity=".5" />
                  <rect x="180" y={185 + i * 72} width="78" height="8" rx="4" fill="currentColor" opacity=".23" />
                </g>
              ))}
            </g>
          </>
        ) : screen === "today" ? (
          <g className={styles.calendarArt}>
            <rect x="78" y="66" width="366" height="354" rx="66" fill="currentColor" opacity=".22" />
            <rect x="137" y="30" width="25" height="85" rx="12.5" fill="currentColor" opacity=".6" />
            <rect x="357" y="30" width="25" height="85" rx="12.5" fill="currentColor" opacity=".6" />
            <rect x="114" y="139" width="294" height="8" rx="4" fill="currentColor" opacity=".22" />
            {[0, 1, 2].flatMap(row => [0, 1, 2, 3].map(col => <rect key={`${row}-${col}`} x={115 + col * 76} y={179 + row * 72} width="48" height="48" rx="17" fill="currentColor" opacity=".17" />))}
            <g className={styles.calendarSelection}>
              <rect x="111" y="247" width="56" height="56" rx="20" fill="currentColor" opacity=".65" />
              <path d="M126 275L136 285L153 265" stroke="var(--dayova-page)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        ) : screen === "feedback" ? (
          <>
            <rect x="111" y="47" width="316" height="348" rx="54" fill="currentColor" opacity=".12" transform="rotate(8 269 221)" />
            <rect x="75" y="65" width="316" height="348" rx="54" fill="currentColor" opacity=".2" />
            <rect x="113" y="109" width="146" height="15" rx="7.5" fill="currentColor" opacity=".4" />
            {[116, 196, 276].map((x, i) => <rect className={styles.feedbackBar} key={x} x={x} y={275 - i * 53} width="48" height={90 + i * 53} rx="18" fill="currentColor" opacity={.3 + i * .17} style={{ animationDelay: `${i * -.4}s` }} />)}
            <circle cx="389" cy="105" r="53" fill="currentColor" opacity=".65" />
            <path d="M365 104L381 120L412 88" stroke="var(--dayova-page)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : (
          <>
            <path d="M123 90H320Q410 90 410 180V208Q410 292 326 292H211Q123 292 123 380" stroke="currentColor" strokeWidth="45" strokeLinecap="round" opacity=".13" />
            <path className={styles.pathFlow} d="M123 90H320Q410 90 410 180V208Q410 292 326 292H211Q123 292 123 380" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 18" opacity=".45" />
            <circle cx="123" cy="90" r="53" fill="currentColor" opacity=".55" />
            <path d="M100 90L116 106L146 74" stroke="var(--dayova-page)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <g className={styles.activeStep}>
              <circle cx="410" cy="206" r="63" stroke="currentColor" strokeWidth="7" opacity=".28" />
              <circle cx="410" cy="206" r="46" fill="currentColor" opacity=".38" />
              <path d="M392 206H428M410 188V224" stroke="currentColor" strokeWidth="9" strokeLinecap="round" opacity=".75" />
            </g>
            <g className={styles.nextStep}>
              <circle cx="210" cy="292" r="45" fill="currentColor" opacity=".2" />
              <circle cx="210" cy="292" r="13" fill="currentColor" opacity=".4" />
            </g>
          </>
        )}
      </svg>
    </div>
  );
}

export function HomeLearningExperience({ children }: { children: ReactNode }) {
  return <div data-learning-experience className={styles.experience}>{children}</div>;
}

const features = [
  {
    word: ["Alles", "überblicken."], title: ["App auf. Wissen,", "was heute dran ist."],
    description: "Unter „Heute“ siehst du deine Hausaufgaben, Prüfungen und Lernzeiten. Dein nächster Lernschritt steht schon bereit.",
    icon: DashboardSquare01Icon, color: "lilac", screen: "today", screenAlt: "Illustration: Ein Kalender hebt deinen nächsten Lerntag hervor",
  },
  {
    word: ["Lernplan", "anpassen."], title: ["Dein Lernplan.", "Passt sich dir an."],
    description: "Mal geht es schneller, mal brauchst du mehr Zeit. Dayova passt deinen Lernplan nach jedem Lernschritt an.",
    icon: ArrowReloadHorizontalIcon, color: "blue", screen: "path", screenAlt: "Illustration: Dein Lernpfad mit abgeschlossenen und kommenden Schritten",
  },
] as const;

export type FeatureCardContent = {
  word: readonly [string, string];
  title: readonly string[];
  description: string;
  icon: IconSvgElement;
  color: "blue" | "lilac" | "lime";
  screen: "plans" | "today" | "path" | "feedback";
  screenAlt: string;
};

export function HomeAppFeatures({
  items = features,
  id = "so-funktioniert-dayova",
  labelledBy,
  className = "",
}: {
  items?: readonly FeatureCardContent[];
  id?: string;
  labelledBy?: string;
  className?: string;
} = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const experience = section.closest<HTMLElement>("[data-learning-experience]") ?? section;
    const cards = Array.from(experience.querySelectorAll<HTMLElement>("[data-feature-card]"));
    const surfaces = cards.map((card) => card.firstElementChild as HTMLElement);
    let frame = 0;
    let visible = false;
    let tops: number[] = [];
    const measure = () => {
      experience.style.removeProperty("--stack-card-height");
      const cardHeight = Math.max(...cards.map((card) => card.offsetHeight));
      experience.style.setProperty("--stack-card-height", `${cardHeight}px`);
      const top = Math.max(16, Math.min(96, window.innerHeight - cardHeight - 24));
      experience.style.setProperty("--stack-top", `${top}px`);
      tops = cards.map(() => top);
    };
    const amounts = cards.map(() => 0);
    let previousTime = 0;
    const update = (time: number) => {
      frame = 0;
      const elapsed = previousTime ? Math.min(64, time - previousTime) : 16.7;
      previousTime = time;
      let settling = false;
      const nextTops = cards.map((card) => card.getBoundingClientRect().top);
      // Keep covered cards hidden until the stack leaves the viewport.
      const covered = cards.map((_, i) => !preference.matches && nextTops[i + 1] !== undefined && nextTops[i + 1]! <= tops[i]! + .5);
      cards.forEach((card, i) => { card.style.visibility = covered[i] ? "hidden" : "visible"; });
      surfaces.forEach((surface, i) => {
        const next = nextTops[i + 1];
        const progress = preference.matches || next === undefined ? 0
          : Math.max(0, Math.min(1, (window.innerHeight - next) / Math.max(1, window.innerHeight - tops[i]!)));
        amounts[i] = visible ? amounts[i]! + (progress - amounts[i]!) * (1 - Math.exp(-elapsed / 65)) : progress;
        if (Math.abs(progress - amounts[i]!) < 0.0005) amounts[i] = progress;
        else settling = true;
        surface.style.transform = `translate3d(0, 0, 0) scale(${1 - amounts[i]! * 0.025})`;
        surface.style.setProperty("--stack-shade", String(amounts[i]! * 0.1));
      });
      if (settling && visible) frame = requestAnimationFrame(update);
      else previousTime = 0;
    };
    const schedule = () => { if (visible && !frame) frame = requestAnimationFrame(update); };
    let viewportWidth = window.innerWidth;
    const resize = () => {
      if (window.innerWidth < 768 && window.innerWidth === viewportWidth) return;
      viewportWidth = window.innerWidth;
      measure(); schedule();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry!.isIntersecting;
      if (!frame) frame = requestAnimationFrame(update);
    }, { rootMargin: "100px" });
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.cardRevealed = "true";
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.18 });
    if (!preference.matches) {
      cards.forEach((card) => {
        if (card.getBoundingClientRect().top < window.innerHeight) card.dataset.cardRevealed = "true";
        revealObserver.observe(card);
      });
      section.dataset.featureMotion = "true";
    }
    let measuredWidth = 0;
    const resizeObserver = new ResizeObserver(([entry]) => {
      const width = entry?.contentRect.width ?? 0;
      if (Math.abs(width - measuredWidth) < 1) return;
      measuredWidth = width;
      measure(); schedule();
    });
    resizeObserver.observe(section);
    measure();
    observer.observe(section);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    preference.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      revealObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      preference.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section id={id} ref={sectionRef} className={`${styles.features} ${className}`} aria-labelledby={labelledBy ?? "features-title"}>
      {!labelledBy && <h2 id="features-title" className={styles.srOnly}>So begleitet dich Dayova beim Lernen</h2>}
      <div className={styles.cards}>
        {items.map((feature, index) => (
          <Fragment key={feature.word[0]}>
          <article data-feature-card className={styles.card} style={{ zIndex: index + 2 }} key={feature.word[0]}>
            <div className={`${styles.surface} ${styles[feature.color]}`}>
            <div className={styles.copy}>
              <h3>{feature.title.map((line, index) => <span key={line}>{line}{index === 0 ? " " : null}</span>)}</h3>
              <p>{feature.description}</p>
            </div>
            <div className={styles.visual}>
              <FeatureIllustration screen={feature.screen} alt={feature.screenAlt} />
              <span className={styles.bigWord} aria-hidden="true">
                <span>{feature.word[0]}</span>
                <span className={`${styles.inlineIcon} ${feature.screen === "plans" ? styles.planMotion : feature.screen === "path" ? styles.adaptMotion : styles.overviewMotion}`}><DayovaIcon icon={feature.icon} size={56} strokeWidth={1.5} /></span>
                {feature.word[1] && <span>{feature.word[1]}</span>}
              </span>
            </div>
            </div>
          </article>
          {index < items.length - 1 && <div className={styles.stackGap} aria-hidden="true" />}
          </Fragment>
        ))}
        <div className={styles.stackRunway} aria-hidden="true" />
      </div>
    </section>
  );
}
