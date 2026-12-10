"use client";

import Link from "next/link";
import { useState } from "react";

import styles from "./home-faq.module.css";

const questions = [
  {
    question: "Was ist Dayova?",
    answer: "Dayova ist eine Lernplanapp für deinen Schulalltag. Sie verteilt deinen Prüfungsstoff auf deine freien Lernzeiten und zeigt dir, welcher Lernschritt als Nächstes dran ist.",
  },
  {
    question: "Für wen ist Dayova gemacht?",
    answer: "Für Schülerinnen und Schüler, die ihre Prüfungsvorbereitung übersichtlicher planen möchten. Du bringst deine Themen und Lernzeiten mit. Dayova hilft dir, daraus einen Plan für deinen Alltag zu machen.",
  },
  {
    question: "Wie entsteht mein Lernplan?",
    answer: "Trage deine Prüfung, die Themen und deine freien Zeiten ein. Dayova verteilt den Stoff bis zum Prüfungstermin. Deine Antworten entscheiden danach mit, welche Themen noch einmal in den Plan kommen.",
  },
  {
    question: "Was ist, wenn ich mehr Zeit brauche?",
    answer: "Nicht jeder Lernschritt dauert gleich lange. Dayova passt deinen Lernplan nach den Lernschritten an deine Antworten an. So übst du die Themen weiter, bei denen du noch Unterstützung brauchst.",
  },
  {
    question: "Was kostet Dayova?",
    answer: <>Du kannst Dayova 14 Tage kostenlos und ohne Zahlungsdaten testen. Danach entscheidest du, ob du ein Monatsabo oder ein Jahresabo abschließen möchtest. Die aktuellen Preise findest du auf unserer <Link href="/pricing">Preisseite</Link>.</>,
  },
  {
    question: "Wie kann ich Dayova nutzen?",
    answer: "Installiere Dayova auf Android über Google Play oder auf dem iPhone und iPad über den App Store. Danach kannst du direkt in der App dein Konto erstellen.",
  },
] as const;

export function HomeFaq() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <div className={styles.content}>
        <div className={styles.intro}>
          <h2 id="faq-title" className={styles.title}>
            Antworten auf deine<br />
            Fragen <span>zu Dayova.</span>
          </h2>
          <p className={styles.description}>
            <span>Alles, was du vor deinem ersten Lernplan wissen möchtest.</span>{" "}
            Noch eine Frage? <Link href="/support">Wir helfen dir gern weiter.</Link>
          </p>
        </div>

        <div className={styles.questionsWindow}>
          <div className={styles.list}>
            {questions.map((item, index) => {
              const isOpen = openQuestion === index;
              const questionId = `home-faq-question-${index}`;
              const answerId = `home-faq-answer-${index}`;
              return (
                <article key={item.question} className={styles.item} data-open={isOpen}>
                  <h3 className={styles.question}>
                    <button
                      id={questionId}
                      className={styles.toggle}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenQuestion(isOpen ? null : index)}
                    >
                      <span>{item.question}</span>
                      <span className={styles.icon} aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={answerId}
                    className={styles.answer}
                    role="region"
                    aria-labelledby={questionId}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                  >
                    <div className={styles.answerInner}>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
