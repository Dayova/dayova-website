"use client";

import { useEffect, useRef, useState } from "react";
import {
  Atom02Icon, BookOpen01Icon, BulbIcon, Calculator01Icon, Chemistry01Icon,
  CodeIcon, CreditCardIcon, Dna01Icon, EarthIcon, FootballIcon, GlobeIcon,
  GreekHelmetIcon, LanguageCircleIcon, MapsCircle01Icon, Mic01Icon,
  MusicNote01Icon, PaintBoardIcon, PaintBrush01Icon, PencilIcon,
  Plant04Icon, SparklesIcon, SquareRootSquareIcon, Telescope01Icon,
  TimeManagementCircleIcon,
} from "@hugeicons/core-free-icons";
import { DayovaIcon } from "@/components/ui/huge-icon";
import styles from "./home-subject-carousel.module.css";

// Same subject and welcome-screen icons as the app.
const subjects = [
  { name: "Mathematik", icon: Calculator01Icon },
  { name: "Deutsch", icon: PencilIcon },
  { name: "Englisch", icon: LanguageCircleIcon },
  { name: "Biologie", icon: Dna01Icon },
  { name: "Chemie", icon: Chemistry01Icon },
  { name: "Physik", icon: EarthIcon },
  { name: "Geschichte", icon: TimeManagementCircleIcon },
  { name: "Erdkunde", icon: MapsCircle01Icon },
  { name: "Sozialkunde", icon: Mic01Icon },
  { name: "Informatik", icon: CodeIcon },
  { name: "Kunst", icon: PaintBrush01Icon },
  { name: "Musik", icon: MusicNote01Icon },
  { name: "Sport", icon: FootballIcon },
  { name: "Astronomie", icon: Telescope01Icon },
  { name: "Umwelt", icon: Plant04Icon },
  { name: "Ethik", icon: BulbIcon },
  { name: "Wirtschaft", icon: CreditCardIcon },
  { name: "Weitere Fächer", icon: BookOpen01Icon },
  { name: "Gestalten", icon: PaintBoardIcon },
  { name: "Naturwissenschaften", icon: Atom02Icon },
  { name: "Algebra", icon: SquareRootSquareIcon },
  { name: "Antike", icon: GreekHelmetIcon },
  { name: "Geografie", icon: GlobeIcon },
  { name: "Eigene Fächer", icon: SparklesIcon },
];

export function HomeSubjectCarousel() {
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
    <div ref={ref} className={styles.carousel} data-active={active}>
      <div className={styles.window} role="img" aria-label="Fachkacheln aus Dayova, von Mathematik und Sprachen bis Naturwissenschaften und Kunst">
        <div className={styles.track} aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className={styles.group} key={copy}>
              {subjects.map(({ name, icon }) => (
                <div className={styles.tile} key={name} data-subject={name}>
                  <span className={styles.iconWell}>
                    <DayovaIcon icon={icon} size={80} strokeWidth={1.8} />
                  </span>
                  <span className={styles.label}>{name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
