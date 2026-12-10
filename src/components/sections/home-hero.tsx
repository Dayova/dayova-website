import Image from "next/image";
import type { ReactNode } from "react";
import { Download02Icon } from "@hugeicons/core-free-icons";
import { DayovaIcon } from "@/components/ui/huge-icon";
import { HomeIntro } from "./home-intro";
import { StoreDownloadLink } from "@/components/store-download-link";
import styles from "./home-hero.module.css";

type HomeHeroSectionProps = {
  id?: string;
  titleLines?: readonly string[];
  description?: string;
  eyebrow?: string;
  actions?: ReactNode;
  intro?: boolean;
  className?: string;
};

export function HomeHeroSection({
  id = "home-hero-title",
  titleLines = ["Dein Lernen im Griff.", "Mehr Zeit für dich."],
  description = "Plane deine Hausaufgaben, bereite dich auf Prüfungen vor und lerne gezielt weiter. Dayova zeigt dir, was du schon kannst und was als Nächstes ansteht.",
  eyebrow,
  actions,
  intro = true,
  className = "",
}: HomeHeroSectionProps = {}) {
  return (
    <>
      {intro && <HomeIntro />}
    <section className={`${styles.hero} ${className}`} aria-labelledby={id} data-hero-ready={intro ? undefined : "true"}>
      <div className={styles.panel}>
        <div className={styles.copy} data-hero-copy>
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
          <h1 id={id} className={styles.title}>
            {titleLines.map(line => <span key={line} className={styles.titleLine}>{line}</span>)}
          </h1>
          <p className={styles.description}>
            {description}
          </p>
          <div className={styles.action}>
            {actions ?? <StoreDownloadLink variant="dark" className={styles.download}>
              <span>App herunterladen</span>
              <span className={styles.downloadIcon} aria-hidden="true">
                <DayovaIcon icon={Download02Icon} size={20} />
              </span>
            </StoreDownloadLink>}
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.mockup} data-hero-devices>
            <Image
              src="/images/app-current/hero-phones-light.png"
              alt="Dayova Tagesübersicht und Lernweg"
              width={1366}
              height={1024}
              sizes="(max-width: 699px) 148vw, (max-width: 1099px) 88vw, 1086px"
              loading="eager"
              className={styles.lightScreen}
            />
            <Image
              src="/images/app-current/hero-phones-dark.png"
              alt="Dayova Tagesübersicht und Lernweg"
              width={1366}
              height={1024}
              sizes="(max-width: 699px) 148vw, (max-width: 1099px) 88vw, 1086px"
              loading="eager"
              className={styles.darkScreen}
            />
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
