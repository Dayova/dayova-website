import Image from "next/image";
import styles from "./home-benefit-visual.module.css";

type BenefitVisual = "steps" | "days" | "today" | "exam";

const labels = {
  steps: "Dayova Lernweg und passende Aufgaben in einer gemeinsamen App Ansicht",
  days: "Dayova verteilt den Lernstoff auf einzelne Lerntage",
  today: "Dayova Kalender mit geplantem Termin und Hausaufgabe",
  exam: "Dayova Übersicht mit Hausaufgaben und Lernplänen",
} as const;

function ScreenImage({ source }: { source: string }) {
  return <Image src={`/images/app-current/webscreens/${source}.webp`} alt=""
    width={1206} height={2622} sizes="(max-width: 699px) 320px, 400px" />;
}

function Phone({ source, className = "" }: { source: string; className?: string }) {
  return <div className={`${styles.phone} ${className}`}><ScreenImage source={source} /></div>;
}

function AppMockup({ source }: { source: string }) {
  return <div className={styles.mockup} data-app-mockup={source}>
    <Image src={`/images/app-current/mockups/${source}-light.png`} alt=""
      width={472} height={960} unoptimized />
  </div>;
}

export function HomeBenefitVisual({ variant }: { variant: BenefitVisual }) {
  return (
    <div className={`${styles.visual} ${styles[variant]}`} data-benefit-visual={variant}
      role="img" aria-label={labels[variant]}>
      <div className={styles.canvas}>
        {variant === "steps" && <>
          <div className={styles.workspace}>
            <div className={styles.pathPane}><ScreenImage source="lernweg" /></div>
            <div className={styles.taskPane}><ScreenImage source="aufgabe" /></div>
          </div>
          <Phone source="lernweg" className={styles.mobilePath} />
        </>}
        {variant === "days" && <AppMockup source="lerntage" />}
        {variant === "today" && <AppMockup source="heute" />}
        {variant === "exam" && <AppMockup source="lernplaene" />}
      </div>
    </div>
  );
}
