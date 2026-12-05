import { LearningStressVisual, NextStepVisual } from "./home-about-visuals";
import { HomeAboutComparison } from "./home-about-comparison";
import { SectionReveal } from "./section-reveal";
import styles from "./home-about.module.css";

export function HomeAboutSection() {
  return (
    <SectionReveal className={styles.section}>
      <div className={styles.container}>
        <h2 id="about-title" className={styles.heading} data-reveal-item>
          Wir kennen den Lernstress.<br />
          <span>Deshalb gibt es Dayova.</span>
        </h2>
        <HomeAboutComparison className={styles.grid}>
          <article data-reveal-item className={`${styles.card} ${styles.planningCard}`}>
            <LearningStressVisual />
            <div className={styles.copy}>
              <p className={styles.context}>Hausaufgaben, Prüfungen, Lernstoff …</p>
              <div className={styles.statement}>
                <h3>Wir kennen den Kopf voller Aufgaben.</h3>{" "}
                <p>Und die Frage: Wo fange ich an?</p>
              </div>
            </div>
          </article>
          <article data-reveal-item data-comparison-after className={`${styles.card} ${styles.learningCard}`}>
            <NextStepVisual />
            <div className={styles.copy}>
              <span className={styles.wordmark}><BrandMark />dayova</span>
              <div className={styles.statement}>
                <h3>Du weißt, was als Nächstes dran ist.</h3>{" "}
                <p>Dein Stoff wird zum Lernplan, passend zu deinem Alltag.</p>
              </div>
            </div>
          </article>
        </HomeAboutComparison>
      </div>
    </SectionReveal>
  );
}
import { BrandMark } from "@/components/brand-mark";
