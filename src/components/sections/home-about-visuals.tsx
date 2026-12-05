import {
  ArrowReloadHorizontalIcon,
  BookOpen02Icon,
  Calendar03Icon,
  Clock01Icon,
  Dumbbell01Icon,
  Flag02Icon,
  TaskDone01Icon,
  Tick02Icon,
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
      <div className={tiles.stressTrack} data-comparison-track aria-hidden="true">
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

export function LearningPathVisual() {
  return (
    <div
      className={styles.planVisual}
      role="img"
      aria-label="Beispiel für einen Lernweg: Grundlagen abgeschlossen. Am Dienstag um 16:30 Uhr 25 Minuten lineare Funktionen üben, am Donnerstag um 17 Uhr wiederholen. Die Mathearbeit ist am Freitag."
    >
      <div className={styles.pathGraphic} aria-hidden="true">
        <div className={tiles.pathLesson}>
          <div className={tiles.lessonTitle}>
            <strong>Lineare Funktionen</strong>
            <span className={tiles.practiceTag}>Üben</span>
          </div>
          <div className={tiles.lessonDetails}>
            <span><DayovaIcon icon={Clock01Icon} size={14} />Di · 16:30 Uhr</span>
            <span className={tiles.duration}>25 Min.</span>
          </div>
        </div>
        <div className={tiles.pathMap}>
          <svg className={tiles.pathLines} viewBox="0 0 360 280" preserveAspectRatio="none" fill="none">
            <path className={tiles.progressLine} d="M94 35H229Q268 35 268 74V104" />
            <path d="M268 104V132Q268 177 223 177H112V213Q112 251 150 251H248" />
          </svg>
          <div className={`${tiles.pathStep} ${tiles.completedStep}`}>
            <span className={tiles.node}><DayovaIcon icon={Tick02Icon} size={25} /></span>
            <span className={tiles.pathLabel}>Grundlagen</span>
          </div>
          <div className={`${tiles.pathStep} ${tiles.activeStep}`}>
            <span className={tiles.activeRing} />
            <span className={tiles.node}><DayovaIcon icon={Dumbbell01Icon} size={28} /></span>
          </div>
          <div className={`${tiles.pathStep} ${tiles.reviewStep}`}>
            <span className={tiles.node}><DayovaIcon icon={ArrowReloadHorizontalIcon} size={22} /></span>
            <span className={tiles.pathLabel}>Wiederholen <small>Do · 17:00 Uhr</small></span>
          </div>
          <div className={`${tiles.pathStep} ${tiles.examStep}`}>
            <span className={tiles.node}><DayovaIcon icon={Flag02Icon} size={22} /></span>
            <span className={tiles.pathLabel}>Mathearbeit <small>Freitag</small></span>
          </div>
        </div>
      </div>
    </div>
  );
}
