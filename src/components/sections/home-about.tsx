import { Dumbbell02Icon, NoteIcon, Task01Icon } from "@hugeicons/core-free-icons";
import { DayovaIcon } from "@/components/ui/huge-icon";
import { SectionReveal } from "./section-reveal";
import styles from "./home-about.module.css";

function LearningPhone() {
  return (
    <svg className={styles.phone} viewBox="0 0 280 400" role="img" aria-label="Dayova Lernweg im iPhone mit blau markiertem Wissenscheck und gerundeten Kacheln für die nächsten Lernschritte">
      <defs>
        <linearGradient id="about-phone-body" x2="1" y2="1"><stop stopColor="var(--dayova-fixed-light2)"/><stop offset="1" stopColor="var(--dayova-fixed-border)"/></linearGradient>
        <path id="about-step-shape" d="M0-25C21-25 25-21 25 0S21 25 0 25-25 21-25 0-21-25 0-25Z"/>
        <clipPath id="about-phone-screen"><rect x="12" y="12" width="256" height="376" rx="38"/></clipPath>
      </defs>
      <rect x="1" y="1" width="278" height="398" rx="48" fill="url(#about-phone-body)"/>
      <rect x="12" y="12" width="256" height="376" rx="38" fill="white"/>
      <rect x="105" y="19" width="70" height="20" rx="10" fill="var(--dayova-fixed-light2)"/>
      <circle cx="165" cy="29" r="3" fill="var(--dayova-fixed-border)"/>
      <g clipPath="url(#about-phone-screen)">
      <text x="140" y="62" textAnchor="middle" fill="var(--dayova-fixed-text)" fontSize="12" fontWeight="600" fontFamily="inherit">Dein Lernweg</text>
      <path d="M140 118C140 151 199 153 199 187S174 256 140 256 81 291 81 325" fill="none" stroke="var(--dayova-fixed-path1)" strokeWidth="4.5" strokeLinecap="round"/>
      <g transform="translate(140 118)" aria-hidden="true">
        <use href="#about-step-shape" transform="scale(1.48)" fill="white" stroke="var(--dayova-fixed-primary)" strokeWidth="2.8"/>
        <use href="#about-step-shape" transform="translate(0 3) scale(1.06)" fill="var(--dayova-fixed-primary-strong)"/>
        <use href="#about-step-shape" transform="scale(1.06)" fill="var(--dayova-fixed-primary)" stroke="var(--dayova-fixed-primary-strong)" strokeWidth="1.3"/>
        <g transform="translate(-13 -13)"><DayovaIcon icon={Task01Icon} size={26} strokeWidth={2.5} color="var(--dayova-fixed-on-primary)" /></g>
      </g>
      {[
        { x: 199, y: 187, icon: NoteIcon },
        { x: 140, y: 256, icon: Dumbbell02Icon },
        { x: 81, y: 325, icon: NoteIcon },
      ].map(({ x, y, icon }) => (
        <g key={y} transform={`translate(${x} ${y})`} aria-hidden="true">
          <use href="#about-step-shape" transform="translate(0 3)" fill="var(--dayova-fixed-path-locked-base)" opacity=".65"/>
          <use href="#about-step-shape" fill="var(--dayova-fixed-path1)" stroke="var(--dayova-fixed-path-locked-base)" strokeOpacity=".45" strokeWidth="1.5"/>
          <g transform="translate(-12 -12)"><DayovaIcon icon={icon} size={24} strokeWidth={2.2} color="var(--dayova-fixed-path3)" /></g>
        </g>
      ))}
      </g>
      <rect x="106" y="380" width="68" height="4" rx="2" fill="var(--dayova-fixed-border)"/>
    </svg>
  );
}

export function HomeAboutSection() {
  return (
    <SectionReveal className={styles.section}>
      <div className={`dayova-container ${styles.container}`}>
        <div data-reveal-item>
        <span className={styles.eyebrow}>Das steckt hinter Dayova</span>
        <h2 id="about-title" className={styles.heading}>Wir kennen den Lernstress.<br /><span>Deshalb gibt es Dayova.</span></h2>
        </div>
        <div className={styles.grid}>
          <article data-reveal-item className={`${styles.card} ${styles.planningCard}`}>
            <div className={styles.copy}><h3>Wir kennen den Kopf<br />voller Aufgaben.</h3><p>Aus unserer Lernbegleitung entstand Dayova. Damit du deinen Lernalltag leichter planen kannst.</p></div>
          </article>
          <article data-reveal-item className={`${styles.card} ${styles.learningCard}`}>
            <div className={styles.copy}><h3>Du weißt, was als<br />Nächstes dran ist.</h3><p>Dayova macht aus deinem Stoff einen Lernplan, der zu deinem Alltag passt.</p></div>
            <div className={styles.appPreview}><LearningPhone /></div>
          </article>
        </div>
      </div>
    </SectionReveal>
  );
}
