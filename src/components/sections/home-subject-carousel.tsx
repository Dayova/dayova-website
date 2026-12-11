"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Atom02Icon, BookOpen01Icon, BulbIcon, Calculator01Icon, Chemistry01Icon,
  CodeIcon, CreditCardIcon, Dna01Icon, EarthIcon, FootballIcon, GlobeIcon,
  GreekHelmetIcon, LanguageCircleIcon, MapsCircle01Icon, Mic01Icon,
  MusicNote01Icon, PaintBoardIcon, PaintBrush01Icon, PauseIcon, PencilIcon,
  Plant04Icon, PlayIcon, SparklesIcon, SquareRootSquareIcon, Telescope01Icon,
  TimeManagementCircleIcon,
} from "@hugeicons/core-free-icons";
import { DayovaIcon } from "@/components/ui/huge-icon";
import styles from "./home-subject-carousel.module.css";

// Same subject and welcome-screen icons as the app, using its canonical palette.
const subjects = [
  { name: "Mathematik", icon: Calculator01Icon, color: "primary-strong" },
  { name: "Deutsch", icon: PencilIcon, color: "destructive" },
  { name: "Englisch", icon: LanguageCircleIcon, color: "info" },
  { name: "Biologie", icon: Dna01Icon, color: "success" },
  { name: "Chemie", icon: Chemistry01Icon, color: "praxis" },
  { name: "Physik", icon: EarthIcon, color: "theorie" },
  { name: "Geschichte", icon: TimeManagementCircleIcon, color: "wrong" },
  { name: "Erdkunde", icon: MapsCircle01Icon, color: "praxis" },
  { name: "Sozialkunde", icon: Mic01Icon, color: "secondary" },
  { name: "Informatik", icon: CodeIcon, color: "primary-strong" },
  { name: "Kunst", icon: PaintBrush01Icon, color: "hausaufgabe" },
  { name: "Musik", icon: MusicNote01Icon, color: "ueben" },
  { name: "Sport", icon: FootballIcon, color: "wrong" },
  { name: "Astronomie", icon: Telescope01Icon, color: "theorie" },
  { name: "Umwelt", icon: Plant04Icon, color: "success" },
  { name: "Ethik", icon: BulbIcon, color: "info" },
  { name: "Wirtschaft", icon: CreditCardIcon, color: "praxis" },
  { name: "Weitere Fächer", icon: BookOpen01Icon, color: "primary-strong" },
  { name: "Gestalten", icon: PaintBoardIcon, color: "hausaufgabe" },
  { name: "Naturwissenschaften", icon: Atom02Icon, color: "theorie" },
  { name: "Algebra", icon: SquareRootSquareIcon, color: "primary-strong" },
  { name: "Antike", icon: GreekHelmetIcon, color: "wrong" },
  { name: "Geografie", icon: GlobeIcon, color: "praxis" },
  { name: "Eigene Fächer", icon: SparklesIcon, color: "secondary" },
];
const columns = [0, 1, 2].map((column) => subjects.filter((_, index) => index % 3 === column));

export function HomeSubjectCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry?.isIntersecting ?? false));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.carousel} data-active={active} data-paused={paused}>
      <div className={styles.window} role="img" aria-label="Fachkacheln aus Dayova, von Mathematik und Sprachen bis Naturwissenschaften und Kunst">
        <div className={styles.columns} aria-hidden="true">
          {columns.map((column, index) => (
            <div className={styles.column} key={index}>
              <div className={styles.track}>
                {[0, 1].map((copy) => (
                  <div className={styles.group} key={copy}>
                    {column.map(({ name, icon, color }) => (
                      <div className={styles.tile} key={name} data-subject={name}
                        style={{ "--subject-color": `var(--dayova-fixed-${color})` } as CSSProperties}>
                        <DayovaIcon icon={icon} size={64} strokeWidth={1.8} />
                        <span>{name}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <button className={styles.pause} type="button" aria-pressed={paused}
        aria-label={paused ? "Fachkacheln weiterlaufen lassen" : "Fachkacheln pausieren"}
        onClick={() => setPaused(!paused)}>
        <DayovaIcon icon={paused ? PlayIcon : PauseIcon} size={18} />
      </button>
    </div>
  );
}
