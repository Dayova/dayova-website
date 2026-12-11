"use client";

import { useEffect, useRef, useState } from "react";
import {
  Atom02Icon, BookOpen01Icon, Brain01Icon, Briefcase01Icon, Building01Icon,
  BulbIcon, Calculator01Icon, ChartHistogramIcon, Chemistry01Icon,
  CodeIcon, CreditCardIcon, Dna01Icon, EarthIcon, FootballIcon, GlobeIcon,
  ElectricPlugsIcon, GreekHelmetIcon, JusticeScale01Icon, LanguageCircleIcon,
  MapsCircle01Icon, Megaphone01Icon, Mic01Icon,
  MusicNote01Icon, PaintBoardIcon, PaintBrush01Icon, PencilIcon,
  Plant04Icon, Settings01Icon, SparklesIcon, SquareRootSquareIcon, StethoscopeIcon,
  Telescope01Icon, UserGroupIcon, Wrench01Icon,
  TimeManagementCircleIcon,
} from "@hugeicons/core-free-icons";
import { DayovaIcon } from "@/components/ui/huge-icon";
import styles from "./home-subject-carousel.module.css";

// A mix of school, university, and vocational subjects, using the app's icon style.
const subjects = [
  { name: "Mathematik", icon: Calculator01Icon, tone: "yellow" },
  { name: "Deutsch", icon: PencilIcon, tone: "blue" },
  { name: "Psychologie", icon: Brain01Icon, tone: "pink" },
  { name: "Rechnungswesen", icon: CreditCardIcon, tone: "green" },
  { name: "Englisch", icon: LanguageCircleIcon, tone: "coral" },
  { name: "Biologie", icon: Dna01Icon, tone: "green" },
  { name: "Betriebswirtschaft", icon: Briefcase01Icon, tone: "yellow" },
  { name: "Elektrotechnik", icon: ElectricPlugsIcon, tone: "blue" },
  { name: "Chemie", icon: Chemistry01Icon, tone: "pink" },
  { name: "Medizin", icon: StethoscopeIcon, tone: "coral" },
  { name: "Physik", icon: EarthIcon, tone: "blue" },
  { name: "Jura", icon: JusticeScale01Icon, tone: "yellow" },
  { name: "Geschichte", icon: TimeManagementCircleIcon, tone: "coral" },
  { name: "Pflege", icon: StethoscopeIcon, tone: "green" },
  { name: "Erdkunde", icon: MapsCircle01Icon, tone: "green" },
  { name: "Maschinenbau", icon: Settings01Icon, tone: "blue" },
  { name: "Sozialkunde", icon: Mic01Icon, tone: "yellow" },
  { name: "Soziale Arbeit", icon: UserGroupIcon, tone: "pink" },
  { name: "Informatik", icon: CodeIcon, tone: "blue" },
  { name: "Marketing", icon: Megaphone01Icon, tone: "coral" },
  { name: "Kunst", icon: PaintBrush01Icon, tone: "pink" },
  { name: "Architektur", icon: Building01Icon, tone: "yellow" },
  { name: "Musik", icon: MusicNote01Icon, tone: "coral" },
  { name: "Mechatronik", icon: Wrench01Icon, tone: "green" },
  { name: "Sport", icon: FootballIcon, tone: "green" },
  { name: "Astronomie", icon: Telescope01Icon, tone: "blue" },
  { name: "Statistik", icon: ChartHistogramIcon, tone: "yellow" },
  { name: "Umwelt", icon: Plant04Icon, tone: "green" },
  { name: "Ethik", icon: BulbIcon, tone: "pink" },
  { name: "Wirtschaft", icon: CreditCardIcon, tone: "coral" },
  { name: "Weitere Fächer", icon: BookOpen01Icon, tone: "blue" },
  { name: "Gestalten", icon: PaintBoardIcon, tone: "pink" },
  { name: "Naturwissenschaften", icon: Atom02Icon, tone: "green" },
  { name: "Algebra", icon: SquareRootSquareIcon, tone: "yellow" },
  { name: "Antike", icon: GreekHelmetIcon, tone: "coral" },
  { name: "Geografie", icon: GlobeIcon, tone: "green" },
  { name: "Eigene Fächer", icon: SparklesIcon, tone: "blue" },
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
      <div className={styles.window} role="img" aria-label="Fächer für Schule, Ausbildung und Studium, zum Beispiel Deutsch, Psychologie, Rechnungswesen und Elektrotechnik">
        <div className={styles.track} aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className={styles.group} key={copy}>
              {subjects.map(({ name, icon, tone }) => (
                <div className={styles.tile} key={name} data-subject={name} data-tone={tone}>
                  <span className={styles.iconWell}>
                    <DayovaIcon icon={icon} size={80} strokeWidth={2.2} />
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
