import type { Metadata } from "next";

import { HomeAppFeatures, HomeLearningExperience } from "@/components/sections/home-app-features";
import { HomeAdaptiveLearning } from "@/components/sections/home-adaptive-learning";
import { HomeLearningTransition } from "@/components/sections/home-learning-transition";
import { JsonLd } from "@/components/seo/json-ld";
import {
  HomeAboutSection,
  HomeDownloadSection,
  HomeHeroSection,
} from "@/components/sections/homepage-sections";
import { siteConfig } from "@/config/site";
import { createPageMetadata, homeShareMetadata } from "@/lib/seo";

const homeDescription =
  "Plane deine Prüfungsvorbereitung mit Dayova: Die Lernplanapp verteilt den Stoff auf deine freien Zeiten und zeigt den nächsten Schritt. 14 Tage testen.";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Lernplanapp für Schüler: Prüfungen planen | Dayova",
    description: homeDescription,
    path: "/",
    absoluteTitle: true,
  }),
  ...homeShareMetadata(),
};

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://dayova.com/#organization",
      name: "Dayova",
      url: "https://dayova.com/",
      foundingDate: "2023",
      areaServed: "DE",
      logo: {
        "@type": "ImageObject",
        url: "https://dayova.com/favicon.png",
        width: 512,
        height: 512,
      },
      email: siteConfig.links.email,
      sameAs: [
        siteConfig.links.instagram,
        siteConfig.links.linkedin,
        siteConfig.links.facebook,
        siteConfig.links.youtube,
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://dayova.com/#website",
      url: "https://dayova.com/",
      name: "Dayova",
      alternateName: "Dayova Lernbegleiter",
      description: homeDescription,
      inLanguage: "de-DE",
      publisher: { "@id": "https://dayova.com/#organization" },
    },
    {
      "@type": "WebPage",
      "@id": "https://dayova.com/#webpage",
      url: "https://dayova.com/",
      name: "Lernplanapp für Schüler: Prüfungen planen | Dayova",
      description: homeDescription,
      isPartOf: { "@id": "https://dayova.com/#website" },
      about: { "@id": "https://dayova.com/#organization" },
      inLanguage: "de-DE",
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeStructuredData} />
      <HomeHeroSection />
      <HomeAboutSection />
      <HomeLearningExperience>
        <HomeLearningTransition />
        <HomeAppFeatures />
      </HomeLearningExperience>
      <HomeAdaptiveLearning />
      <HomeDownloadSection />
    </>
  );
}
