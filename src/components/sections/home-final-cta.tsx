import { brandPetal } from "@/components/brand-geometry";
import { StoreDownloadLink } from "@/components/store-download-link";
import styles from "./home-final-cta.module.css";

function AppLogo() {
  return (
    <svg className={styles.logo} viewBox="0 0 240 248" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="final-cta-logo-fill" x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor="var(--dayova-fixed-primary-strong)" />
          <stop offset="1" stopColor="var(--dayova-fixed-primary-accent)" />
        </linearGradient>
        <linearGradient id="final-cta-logo-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset=".2" stopColor="white" stopOpacity="0" />
          <stop offset=".37" stopColor="white" stopOpacity=".15" />
          <stop offset=".53" stopColor="white" stopOpacity=".02" />
          <stop offset=".66" stopColor="white" stopOpacity=".12" />
          <stop offset=".83" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <path id="final-cta-logo-face" d="M120 10C207 10 230 32 230 119V125C230 211 207 234 120 234S10 211 10 125V119C10 32 33 10 120 10Z" />
      </defs>
      <path d="M120 4C213 4 236 28 236 120V128C236 220 212 244 120 244S4 220 4 128V120C4 28 28 4 120 4Z" fill="var(--dayova-fixed-primary-strong)" />
      <use href="#final-cta-logo-face" fill="url(#final-cta-logo-fill)" />
      <use href="#final-cta-logo-face" fill="url(#final-cta-logo-sheen)" stroke="white" strokeOpacity=".23" strokeWidth="1.7" />
      <g transform="translate(66 68) scale(.421875)" fill="white">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <path key={angle} d={brandPetal} transform={`rotate(${angle} 128 128)`} />
        ))}
      </g>
    </svg>
  );
}

export function HomeFinalCta() {
  return (
    <section id="loslegen" className={styles.section} aria-labelledby="final-cta-title">
      <div className={styles.content}>
        <div className={styles.logoFrame}><AppLogo /></div>
        <h2 id="final-cta-title" className={styles.title}>
          Weniger Lernchaos.<br /><span>Mehr Zeit für dich.</span>
        </h2>
        <StoreDownloadLink className={styles.download}>Dayova herunterladen</StoreDownloadLink>
        <p className={styles.note}>30 Tage kostenlos testen. Ohne Zahlungsdaten.</p>
      </div>
    </section>
  );
}
