import {
  BookOpen02Icon,
  Calendar03Icon,
  Clock01Icon,
  TaskDone01Icon,
} from "@hugeicons/core-free-icons";
import { DayovaIcon } from "@/components/ui/huge-icon";
import styles from "./home-about.module.css";
import tiles from "./home-about-visuals.module.css";

export function LearningStressVisual() {
  return (
    <div
      className={styles.stressVisual}
      role="img"
      aria-label="Beispiel für einen vollen Schulalltag: Mathehausaufgaben bis morgen, eine Mathearbeit am Freitag und zwei Unterlagen zum Lernen."
    >
      <div className={tiles.stressTrack} data-comparison-track="horizontal" aria-hidden="true">
        <StressTiles />
        <StressTiles />
      </div>
    </div>
  );
}

function StressTiles() {
  return (
    <div className={tiles.stressGroup}>
      <div className={`${tiles.stressTile} ${tiles.homework}`}>
        <span className={tiles.icon}><DayovaIcon icon={TaskDone01Icon} size={22} /></span>
        <strong>Hausaufgaben</strong>
        <span className={tiles.detail}>Aufgaben 3 und 4</span>
        <span className={tiles.meta}>Bis morgen</span>
      </div>
      <div className={`${tiles.stressTile} ${tiles.exam}`}>
        <span className={tiles.icon}><DayovaIcon icon={Calendar03Icon} size={22} /></span>
        <strong>Prüfung</strong>
        <span className={tiles.detail}>Mathearbeit</span>
        <span className={tiles.meta}>Am Freitag</span>
      </div>
      <div className={`${tiles.stressTile} ${tiles.material}`}>
        <span className={tiles.icon}><DayovaIcon icon={BookOpen02Icon} size={22} /></span>
        <strong>Lernstoff</strong>
        <span className={tiles.detail}>Zwei Unterlagen</span>
        <span className={tiles.meta}>Mitschrift und PDF</span>
      </div>
    </div>
  );
}

export function NextStepVisual() {
  return (
    <div
      className={styles.planVisual}
      role="img"
      aria-label="Beispiel für einen Lernplan: Dienstag um 16:30 Uhr 25 Minuten lineare Funktionen üben, Donnerstag um 17 Uhr 20 Minuten Aufgaben wiederholen."
    >
      <div className={styles.planTrack} data-comparison-track="vertical" aria-hidden="true">
        <PlanTiles />
        <PlanTiles />
      </div>
    </div>
  );
}

function PlanTiles() {
  return (
    <div className={tiles.planGroup}>
      <div className={`${tiles.planTile} ${tiles.weekPreview}`}>
        <strong>Diese Woche</strong>
        <div className={tiles.weekDays}>
          <span>Mo</span><strong>Di</strong><span>Mi</span><strong>Do</strong><span>Fr</span>
        </div>
      </div>
      <div className={`${tiles.planTile} ${tiles.weekPlan}`}>
        <div className={tiles.planHeading}>
          <span className={tiles.planIcon}><DayovaIcon icon={Calendar03Icon} size={22} /></span>
          <div>
            <strong>Deine Lernzeiten</strong>
            <span>Mathearbeit am Freitag</span>
          </div>
        </div>
        <div className={tiles.sessions}>
          <div className={tiles.session}>
            <span className={tiles.day}>Di</span>
            <div>
              <strong>Lineare Funktionen üben</strong>
              <span>16:30 Uhr</span>
            </div>
            <span className={tiles.duration}>25 Min.</span>
          </div>
          <div className={tiles.session}>
            <span className={tiles.day}>Do</span>
            <div>
              <strong>Aufgaben wiederholen</strong>
              <span>17:00 Uhr</span>
            </div>
            <span className={tiles.duration}>20 Min.</span>
          </div>
        </div>
        <div className={tiles.planFooter}>
          <DayovaIcon icon={Clock01Icon} size={16} />
          <span>45 Minuten eingeplant</span>
        </div>
      </div>
      <div className={`${tiles.planTile} ${tiles.examPreview}`}>
        <span>Freitag</span>
        <strong>Mathearbeit</strong>
        <span>Lineare Funktionen</span>
      </div>
    </div>
  );
}
