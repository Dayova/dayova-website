import { StoreDownloadLink } from "@/components/store-download-link";
import styles from "./home-everyday-benefits.module.css";

const benefits = [
  {
    label: "Dein Unterrichtsstoff",
    title: "Dein Stoff wird überschaubar.",
    description:
      "Dayova teilt deinen Prüfungsstoff in kleine Lernschritte auf. So wird aus vielen Unterlagen eine Vorbereitung, die du Schritt für Schritt angehen kannst.",
    color: "blue",
  },
  {
    label: "Deine Lernzeiten",
    title: "Lernen bekommt seinen Platz.",
    description:
      "Du legst fest, wann du Zeit hast. Dayova verteilt deinen Stoff auf diese Lernzeiten und berücksichtigt dabei deinen Prüfungstermin.",
    color: "lilac",
  },
  {
    label: "Dein nächster Schritt",
    title: "Du weißt, womit du anfängst.",
    description:
      "Beim Öffnen siehst du, was heute ansteht. Dein nächster Lernschritt ist vorbereitet, damit du direkt anfangen kannst.",
    color: "lime",
  },
] as const;

export function HomeEverydayBenefits() {
  return (
    <section
      id="mehr-zeit-fuer-dich"
      className={styles.section}
      aria-labelledby="everyday-benefits-title"
    >
      <div className={styles.intro}>
        <h2 id="everyday-benefits-title" className={styles.heading}>
          <span>Damit nach der Schule</span>
          <span className={styles.muted}>noch Zeit für dich bleibt.</span>
        </h2>
        <div className={styles.lead}>
          <p>
            Dayova teilt deinen Prüfungsstoff ein und plant ihn in deine
            Lernzeiten. So siehst du, womit du heute anfangen kannst.
          </p>
          <StoreDownloadLink className={styles.download}>
            App herunterladen
          </StoreDownloadLink>
        </div>
      </div>

      <div
        className={styles.rail}
        role="list"
        aria-label="Vorteile von Dayova"
        tabIndex={0}
      >
        {benefits.map((benefit, index) => (
          <article className={styles.card} role="listitem" key={benefit.label}>
            <div className={`${styles.panel} ${styles[benefit.color]}`}>
              <span className={styles.label}>{benefit.label}</span>
              <span className={styles.number} aria-hidden="true">
                0{index + 1}
              </span>
              <span className={styles.shapeOne} aria-hidden="true" />
              <span className={styles.shapeTwo} aria-hidden="true" />
            </div>
            <div className={styles.copy}>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
