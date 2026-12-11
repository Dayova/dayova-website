import { StoreDownloadLink } from "@/components/store-download-link";
import styles from "./home-final-cta.module.css";

export function HomeFinalCta() {
  return (
    <section id="loslegen" className={styles.section} aria-labelledby="final-cta-title">
      <div className={styles.card}>
        <div className={styles.copy}>
          <h2 id="final-cta-title" className={styles.title}>
            Mach aus Lernstress einen Plan.
          </h2>
          <p className={styles.description}>
            Dein Stoff, deine Lernzeiten, dein nächster Schritt.
          </p>
        </div>
        <div className={styles.actions}>
          <StoreDownloadLink className={styles.download}>Dayova kostenlos testen</StoreDownloadLink>
          <p className={styles.note}>30 Tage kostenlos. Ohne Zahlungsdaten.</p>
        </div>
      </div>
    </section>
  );
}
