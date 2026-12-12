import Image from "next/image";
import styles from "./home-benefit-visual.module.css";

type BenefitVisual = "steps" | "days" | "today" | "exam";

const labels = {
  steps: "Ein iPhone mit dem Dayova Lernweg liegt auf einem Laptop",
  days: "Dayova verteilt den Lernstoff auf einzelne Lerntage",
  today: "Dayova Kalender mit geplantem Termin und Hausaufgabe",
  exam: "Dayova Übersicht mit Hausaufgaben und Lernplänen",
} as const;

function AppMockup({ source }: { source: string }) {
  return <div className={styles.mockup} data-app-mockup={source}>
    <Image src={`/images/app-current/mockups/${source}-light.png`} alt=""
      width={472} height={960} unoptimized />
  </div>;
}

export function HomeBenefitVisual({ variant }: { variant: BenefitVisual }) {
  return (
    <div className={styles.visual} data-benefit-visual={variant}
      role="img" aria-label={labels[variant]}>
      {variant === "steps" ? (
        <Image src="/images/app-current/mockups/lernweg-laptop-light.png" alt=""
          fill unoptimized className={styles.photo} />
      ) : <div className={styles.canvas}>
        {variant === "days" && <AppMockup source="lerntage" />}
        {variant === "today" && <AppMockup source="heute" />}
        {variant === "exam" && <AppMockup source="lernplaene" />}
      </div>}
    </div>
  );
}
