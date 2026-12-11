import { SectionReveal } from "./section-reveal";
import { HomeSubjectCarousel } from "./home-subject-carousel";
import { HomeLearningPlanCarousel } from "./home-learning-plan-carousel";
import styles from "./home-about.module.css";

export function HomeAboutSection() {
  return (
    <SectionReveal className={styles.section}>
      <div className={styles.container}>
        <div data-reveal-item className={styles.intro}>
          <span className={styles.eyebrow}>Das steckt hinter Dayova</span>
          <h2 id="about-title" className={styles.heading}>
            Wir kennen den Lernstress.<br />
            <span>Deshalb gibt es Dayova.</span>
          </h2>
        </div>
        <div className={styles.grid} data-comparison-grid>
          <article data-reveal-item data-comparison-card="subjects" tabIndex={0}
            aria-labelledby="learning-stress-title" className={`${styles.card} ${styles.planningCard}`}>
            <HomeSubjectCarousel />
            <div className={styles.copy}>
              <h3 id="learning-stress-title">Du willst mit dem Lernen anfangen,<span> aber dein Kopf ist voll und du weißt nicht, was zuerst dran ist.</span></h3>
            </div>
          </article>
          <article data-reveal-item data-comparison-card="plans" tabIndex={0}
            aria-labelledby="learning-solution-title" className={`${styles.card} ${styles.learningCard}`}>
            <div className={styles.learningContent}>
              <HomeLearningPlanCarousel />
              <div className={styles.copy}>
                <h3 id="learning-solution-title">Dayova plant deinen Lernstoff ein.<span> Du weißt, was heute dran ist. Damit Zeit für dich bleibt.</span></h3>
              </div>
            </div>
          </article>
        </div>
      </div>
    </SectionReveal>
  );
}
