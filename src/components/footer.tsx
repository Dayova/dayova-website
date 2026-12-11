"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { SocialLinks } from "@/components/social-links";
import { CookieSettingsButton } from "@/components/analytics-consent";
import { footerNavigation, primaryNavigation } from "@/content/navigation";
import { BrandMark } from "@/components/brand-mark";
import styles from "./footer.module.css";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    const animations: Animation[] = [];
    const groups = Array.from(footer.querySelectorAll<HTMLElement>("[data-footer-reveal]"));
    groups.forEach(group => group.dataset.revealReady = "true");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const group = entry.target as HTMLElement;
        observer.unobserve(group);
        const elements = Array.from(group.querySelectorAll<HTMLElement>("a, button"));
        if (!elements.length) { group.removeAttribute("data-reveal-ready"); return; }
        const batch = elements.map((element, index) => element.animate([
          { opacity: 0, transform: "translate3d(0, 24px, 0)" },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ], { duration: 650, delay: index * 60, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" }));
        animations.push(...batch);
        batch.at(-1)!.onfinish = () => {
          group.removeAttribute("data-reveal-ready");
          batch.forEach(animation => animation.cancel());
        };
      });
    }, { threshold: .18 });
    groups.forEach(group => observer.observe(group));
    const showAll = () => {
      if (!preference.matches) return;
      observer.disconnect();
      groups.forEach(group => group.removeAttribute("data-reveal-ready"));
      animations.forEach(animation => animation.cancel());
    };
    preference.addEventListener("change", showAll);
    return () => {
      observer.disconnect();
      groups.forEach(group => group.removeAttribute("data-reveal-ready"));
      animations.forEach(animation => animation.cancel());
      preference.removeEventListener("change", showAll);
    };
  }, []);

  const legalLinks = footerNavigation.find((group) => group.title === "Rechtliches")!.links;

  return (
    <footer ref={footerRef} className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div data-footer-reveal="brand">
            <Link className={styles.brand} href="/" aria-label="Dayova Startseite">
              <BrandMark /><span>dayova</span>
            </Link>
          </div>
          <nav data-footer-reveal="links" className={styles.navigation} aria-label="Footer Navigation">
            {primaryNavigation.map((link) => (
              <Link href={link.href} key={link.href}>{link.label}</Link>
            ))}
            <Link href="/support">Support</Link>
          </nav>
          <div data-footer-reveal="social" className={styles.social}>
            <SocialLinks iconsOnly />
          </div>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copyright}>Copyright © 2026 dayova</p>
          <nav className={styles.legal} aria-label="Rechtliche Informationen">
            {legalLinks.filter((link) => link.href !== "/support").map((link) => (
              <Link href={link.href} key={link.href}>{link.label}</Link>
            ))}
            <CookieSettingsButton />
          </nav>
        </div>
      </div>
    </footer>
  );
}
