import { SectionReveal } from "./section-reveal";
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
        <div className={styles.grid}>
          <article data-reveal-item className={`${styles.card} ${styles.planningCard}`}>
            <div className={styles.scatteredForms} aria-hidden="true">
              <div className={styles.form} />
              <div className={styles.form} />
              <div className={styles.form} />
            </div>
            <div className={styles.copy}>
              <h3>Wir kennen den Kopf<br /><span>voller Aufgaben.</span></h3>
            </div>
          </article>
          <article data-reveal-item className={`${styles.card} ${styles.learningCard}`}>
            <div className={styles.stackedForms} aria-hidden="true">
              <div className={`${styles.form} ${styles.fadedForm}`} />
              <div className={styles.form} />
              <div className={`${styles.form} ${styles.fadedForm}`} />
            </div>
            <div className={styles.copy}>
              <h3>Du weißt, was als<br /><span>Nächstes dran ist.</span></h3>
            </div>
          </article>
        </div>
      </div>
    </SectionReveal>
  );
}
