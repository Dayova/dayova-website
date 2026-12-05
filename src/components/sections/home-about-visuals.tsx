import styles from "./home-about.module.css";

// Replaceable concept artwork, not interactive product controls.
export function LearningStressVisual() {
  return (
    <div className={styles.stressVisual} aria-hidden="true">
      <div className={`${styles.note} ${styles.examNote}`}>
        <span className={styles.noteLabel}>Prüfung am Freitag</span>
        <strong>Mathematik</strong>
        <span className={styles.paperLine} />
        <span className={styles.paperLine} />
        <span className={styles.paperLine} />
      </div>
      <div className={`${styles.note} ${styles.tasksNote}`}>
        <span className={styles.noteLabel}>Auch noch offen</span>
        <span className={styles.unchecked}>Hausaufgaben</span>
        <span className={styles.unchecked}>Bio wiederholen</span>
        <span className={styles.unchecked}>Vokabeln lernen</span>
      </div>
      <span className={styles.question}>Wo fange ich an?</span>
    </div>
  );
}

export function NextStepVisual() {
  return (
    <div className={styles.planVisual} aria-hidden="true">
      <div className={styles.planTrack} data-comparison-track>
        <PlanSheet />
        <PlanSheet />
      </div>
    </div>
  );
}

function PlanSheet() {
  return (
      <div className={styles.planSheet}>
        <div className={styles.planHeader}>
          <span className={styles.appMark}>d.</span>
          <span>Dein Lernplan</span>
          <span className={styles.planMenu}>···</span>
        </div>
        <div className={styles.planBody}>
          <span className={styles.noteLabel}>Ein Schritt nach dem anderen</span>
          <strong className={styles.today}>Heute.</strong>
          <div className={styles.step}>
            <span className={styles.stepDot}>✓</span>
            <div><span className={styles.noteLabel}>Geschafft</span><strong>Grundlagen wiederholen</strong></div>
          </div>
          <div className={`${styles.step} ${styles.currentStep}`}>
            <span className={styles.stepDot}>↗</span>
            <div>
              <span className={styles.noteLabel}>Jetzt: Mathematik</span>
              <strong>Lineare Funktionen</strong>
              <span className={styles.stepMeta}>20 Minuten · Üben</span>
            </div>
          </div>
          <div className={`${styles.step} ${styles.laterStep}`}>
            <span className={styles.stepDot} />
            <div><span className={styles.noteLabel}>Danach</span><strong>Wissen festigen</strong></div>
          </div>
        </div>
        <div className={styles.planFooter}>Dein nächster Schritt steht bereit.<span>↗</span></div>
      </div>
  );
}
