import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { DayovaIcon } from "@/components/ui/huge-icon";
import { LearningStressVisual, NextStepVisual } from "./home-about-visuals";
import { SectionReveal } from "./section-reveal";
import styles from "./home-about.module.css";

export function HomeAboutSection() {
  return (
    <SectionReveal className={styles.section}>
      <div className={`dayova-container ${styles.container}`}>
        <h2 id="about-title" className={styles.heading} data-reveal-item>
          Wir kennen den Lernstress.<br />
          <span>Deshalb gibt es Dayova.</span>
        </h2>
        <div className={styles.grid}>
          <article data-reveal-item className={`${styles.card} ${styles.planningCard}`}>
            <LearningStressVisual />
            <div className={styles.copy}>
              <div className={styles.statement}>
                <h3>Wir kennen den Kopf voller Aufgaben.</h3>{" "}
                <p>Aus unserer Lernbegleitung entstand Dayova. Damit du deinen Lernalltag leichter planen kannst.</p>
              </div>
              <Link href="/about" className={styles.link}>
                <span aria-hidden="true"><DayovaIcon icon={ArrowUpRight01Icon} size={18} /></span>
                Unsere Geschichte
              </Link>
            </div>
          </article>
          <article data-reveal-item className={`${styles.card} ${styles.learningCard}`}>
            <NextStepVisual />
            <div className={styles.copy}>
              <div className={styles.statement}>
                <h3>Du weißt, was als Nächstes dran ist.</h3>{" "}
                <p>Dayova macht aus deinem Stoff einen Lernplan, der zu deinem Alltag passt.</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </SectionReveal>
  );
}
