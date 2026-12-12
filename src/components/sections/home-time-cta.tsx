import Image from "next/image";
import Link from "next/link";

import { StoreDownloadLink } from "@/components/store-download-link";
import styles from "./home-time-cta.module.css";

export function HomeTimeCta() {
  return (
    <section id="download" className={styles.section} aria-labelledby="download-title">
      <div className={styles.content}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Mehr Zeit für dich</p>
          <h2 id="download-title" className={styles.title}>
            <span>Lernen braucht Zeit.</span>{" "}
            <span className={styles.accent}>Dein Leben auch.</span>
          </h2>
        </div>

        <div className={styles.intro}>
          <p className={styles.description}>
            <span>Dein Nachmittag gehört dir.</span>{" "}
            Dayova bringt deinen Prüfungsstoff und deine Lernzeiten in einen Plan.
            So weißt du, was heute dran ist, und kannst danach den Kopf frei bekommen.
          </p>
          <div className={styles.actions}>
            <StoreDownloadLink className={styles.primary}>
              App herunterladen<span className={styles.chevron} aria-hidden="true" />
            </StoreDownloadLink>
            <Link href="/pricing" className={styles.secondary}>
              Preise ansehen<span className={styles.chevron} aria-hidden="true" />
            </Link>
          </div>
          <p className={styles.note}>30 Tage kostenlos testen. Ohne Zahlungsdaten.</p>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.device}>
            <Image src="/images/app-current/mockups/heute-screen-dark.png" alt=""
              width={1206} height={2622} className={styles.screen} unoptimized />
          </div>
        </div>
      </div>
    </section>
  );
}
