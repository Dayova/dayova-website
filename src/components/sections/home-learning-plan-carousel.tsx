"use client";

import { useEffect, useRef, useState } from "react";
import {
  Brain01Icon, Calculator01Icon, CreditCardIcon, ElectricPlugsIcon, TranslateIcon,
} from "@hugeicons/core-free-icons";
import { DayovaIcon } from "@/components/ui/huge-icon";
import styles from "./home-learning-plan-carousel.module.css";

const plans = [
  { subject: "Italienisch", title: "Sich vorstellen", icon: TranslateIcon, completed: 4, total: 9 },
  { subject: "Mathematik", title: "Integralrechnung", icon: Calculator01Icon, completed: 0, total: 9 },
  { subject: "Englisch", title: "Intercultural Communication", icon: TranslateIcon, completed: 0, total: 8 },
  { subject: "Psychologie", title: "Grundlagen der Sozialpsychologie", icon: Brain01Icon, completed: 3, total: 10 },
  { subject: "Rechnungswesen", title: "Kosten und Leistungen", icon: CreditCardIcon, completed: 2, total: 8 },
  { subject: "Elektrotechnik", title: "Elektrische Schaltungen", icon: ElectricPlugsIcon, completed: 5, total: 12 },
];

export function HomeLearningPlanCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry?.isIntersecting ?? false));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.carousel} data-plan-carousel data-active={active}
      role="img" aria-label="Beispielhafte Dayova Lernpläne für Schule, Ausbildung und Studium mit Lernfortschritt">
      <div className={styles.track} aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className={styles.group} key={copy}>
            {plans.map(({ subject, title, icon, completed, total }) => (
              <div className={styles.plan} key={subject} data-learning-plan={subject}>
                <DayovaIcon icon={icon} size={104} strokeWidth={1.8} className={styles.watermark} />
                <div className={styles.subject}>{subject}</div>
                <div className={styles.title}>{title}</div>
                <div className={styles.status}>
                  <span className={styles.play}>
                    <svg width="19" height="22" viewBox="0 0 19 22" fill="currentColor" aria-hidden="true">
                      <path d="M2 1.4C1.1.9 0 1.5 0 2.5v17c0 1 1.1 1.6 2 1.1l15-8.5c.9-.5.9-1.7 0-2.2L2 1.4Z" />
                    </svg>
                  </span>
                  <div className={styles.progress}>
                    <span>{completed} von {total}</span>
                    <div className={styles.progressTrack}>
                      <div className={styles.progressFill} style={{ width: `${completed / total * 100}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
