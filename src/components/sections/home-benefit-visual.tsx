import Image from "next/image";
import styles from "./home-benefit-visual.module.css";

type BenefitVisual = "steps" | "days" | "today" | "exam";

const screens = {
  steps: { source: "lernweg", label: "Dayova Lernweg mit kleinen Lernschritten und einer Beispielaufgabe" },
  days: { source: "lerntage", label: "Dayova verteilt den Lernstoff auf einzelne Lerntage" },
  today: { source: "heute", label: "Dayova Heute Ansicht mit vorbereitetem Wissenscheck" },
  exam: { source: "lernweg-detail", label: "Dayova Lernplan mit Prüfungstermin und geöffnetem Wissenscheck" },
} as const;

function AppScreen({ source, className = "" }: { source: string; className?: string }) {
  return (
    <div className={`${styles.phone} ${className}`}>
      <Image src={`/images/app-current/webscreens/${source}.webp`} alt=""
        width={1206} height={2622} sizes="(max-width: 699px) 260px, 310px" />
    </div>
  );
}

export function HomeBenefitVisual({ variant }: { variant: BenefitVisual }) {
  const screen = screens[variant];
  return (
    <div className={`${styles.visual} ${styles[variant]}`} role="img" aria-label={screen.label}>
      <AppScreen source={screen.source} className={styles.primary} />
      {variant === "steps" && <AppScreen source="aufgabe" className={styles.secondary} />}
      {variant === "exam" && <div className={styles.detail}>
          <Image src="/images/app-current/webscreens/lernweg-detail.webp" alt=""
            width={1206} height={2622} sizes="(max-width: 699px) 240px, 370px" />
        </div>}
    </div>
  );
}
