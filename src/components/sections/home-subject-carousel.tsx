"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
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
import { subjectPalette } from "@/lib/subject-palette";
import styles from "./home-subject-carousel.module.css";

// A mix of school, university, and vocational subjects, using the app's icon style.
const subjects = [
  { name: "Mathematik", icon: Calculator01Icon },
  { name: "Deutsch", icon: PencilIcon },
  { name: "Psychologie", icon: Brain01Icon },
  { name: "Rechnungswesen", icon: CreditCardIcon },
  { name: "Englisch", icon: LanguageCircleIcon },
  { name: "Französisch", icon: LanguageCircleIcon },
  { name: "Latein", icon: BookOpen01Icon },
  { name: "Spanisch", icon: LanguageCircleIcon },
  { name: "Religion", icon: BookOpen01Icon },
  { name: "Biologie", icon: Dna01Icon },
  { name: "Betriebswirtschaft", icon: Briefcase01Icon },
  { name: "Elektrotechnik", icon: ElectricPlugsIcon },
  { name: "Chemie", icon: Chemistry01Icon },
  { name: "Medizin", icon: StethoscopeIcon },
  { name: "Physik", icon: EarthIcon },
  { name: "Jura", icon: JusticeScale01Icon },
  { name: "Geschichte", icon: TimeManagementCircleIcon },
  { name: "Pflege", icon: StethoscopeIcon },
  { name: "Erdkunde", icon: MapsCircle01Icon },
  { name: "Maschinenbau", icon: Settings01Icon },
  { name: "Sozialkunde", icon: Mic01Icon },
  { name: "Soziale Arbeit", icon: UserGroupIcon },
  { name: "Informatik", icon: CodeIcon },
  { name: "Marketing", icon: Megaphone01Icon },
  { name: "Kunst", icon: PaintBrush01Icon },
  { name: "Architektur", icon: Building01Icon },
  { name: "Musik", icon: MusicNote01Icon },
  { name: "Mechatronik", icon: Wrench01Icon },
  { name: "Sport", icon: FootballIcon },
  { name: "Astronomie", icon: Telescope01Icon },
  { name: "Statistik", icon: ChartHistogramIcon },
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
      <div className={styles.window} role="img" aria-label="Fächer für Schule, Ausbildung und Studium, zum Beispiel Deutsch, Psychologie, Rechnungswesen und Elektrotechnik">
        <div className={styles.track} aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className={styles.group} key={copy}>
              {subjects.map(({ name, icon }) => {
                const { gradient, icon: color } = subjectPalette(name);
                return (
                  <div className={styles.tile} key={name} data-subject={name}
                    style={{ "--subject-start": gradient[0], "--subject-end": gradient[1], "--subject-icon": color } as CSSProperties}>
                    <DayovaIcon icon={icon} size={112} strokeWidth={2.2} />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
