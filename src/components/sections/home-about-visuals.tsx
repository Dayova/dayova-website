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
      <div className={tiles.stressTiles} aria-hidden="true">
        <div className={`${tiles.stressTile} ${tiles.homework}`}>
          <span className={tiles.icon}><DayovaIcon icon={TaskDone01Icon} size={19} /></span>
          <strong>Hausaufgaben</strong>
          <span className={tiles.detail}>Aufgaben 3 und 4</span>
          <span className={tiles.meta}>Bis morgen</span>
        </div>
        <div className={`${tiles.stressTile} ${tiles.exam}`}>
          <span className={tiles.icon}><DayovaIcon icon={Calendar03Icon} size={19} /></span>
          <strong>Prüfung</strong>
          <span className={tiles.detail}>Mathearbeit</span>
          <span className={tiles.meta}>Am Freitag</span>
        </div>
        <div className={`${tiles.stressTile} ${tiles.material}`}>
          <span className={tiles.icon}><DayovaIcon icon={BookOpen02Icon} size={19} /></span>
          <strong>Lernstoff</strong>
          <span className={tiles.detail}>Zwei Unterlagen</span>
          <span className={tiles.meta}>Mitschrift und PDF</span>
        </div>
      </div>
    </div>
  );
}

export function NextStepVisual() {
  return (
    <div
      className={styles.planVisual}
      role="img"
      aria-label="Beispiel für einen Lernplan: Dienstag um 16:30 Uhr 25 Minuten lineare Funktionen üben, Donnerstag um 17 Uhr 20 Minuten Wissen festigen."
    >
      <div className={styles.planTrack} data-comparison-track aria-hidden="true">
        <PlanTiles />
        <PlanTiles />
        <PlanTiles />
      </div>
    </div>
  );
}

function PlanTiles() {
  return (
    <div className={tiles.planGroup}>
      <div className={tiles.planTile}>
        <div className={tiles.tileHeading}>
          <DayovaIcon icon={Clock01Icon} size={18} />
          <strong>Deine Lernzeiten</strong>
        </div>
        <div className={tiles.timeSlots}>
          <div className={tiles.timeSlot}>
            <strong>Di · 16:30 Uhr</strong>
            <span>25 Min.</span>
          </div>
          <div className={tiles.timeSlot}>
            <strong>Do · 17:00 Uhr</strong>
            <span>20 Min.</span>
          </div>
        </div>
      </div>
      <div className={`${tiles.planTile} ${tiles.nextTile}`}>
        <div className={tiles.tileHeading}>
          <DayovaIcon icon={Calendar03Icon} size={18} />
          <strong>Dein nächster Schritt</strong>
        </div>
        <div className={tiles.session}>
          <div>
            <span>Dienstag · 16:30 Uhr</span>
            <strong>Lineare Funktionen üben</strong>
          </div>
          <span className={tiles.duration}>25 Min.</span>
        </div>
      </div>
      <div className={`${tiles.planTile} ${tiles.followingTile}`}>
        <div className={tiles.tileHeading}>
          <DayovaIcon icon={BookOpen02Icon} size={18} />
          <strong>Danach</strong>
        </div>
        <div className={tiles.session}>
          <div>
            <span>Donnerstag · 17:00 Uhr</span>
            <strong>Wissen festigen</strong>
          </div>
          <span className={tiles.duration}>20 Min.</span>
        </div>
      </div>
    </div>
  );
}
