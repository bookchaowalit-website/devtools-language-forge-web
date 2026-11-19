"use client";

import { useState } from "react";
import { AppFoot, AppTop, Pill } from "@/components/app-shell";
import { feedback, identityOrder, isCorrect, nextIndex, optionLetter, phrases, recordResult, shuffledOrder, tallySummary, type Phrase, type Tally } from "@/lib/language-forge";

const SOURCE = "https://github.com/bookchaowalit-website/devtools-language-forge-web";

/** The practice desk: a phrase bank on the left, one open phrase with a multiple-choice check on the right. */
export function PracticeDesk({ items = phrases, random = Math.random }: { items?: Phrase[]; random?: () => number }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  // First render keeps the authored order (server and client markup match); every later open shuffles.
  const [order, setOrder] = useState<number[]>(() => identityOrder(items[0]?.answers.length ?? 0));
  const [answer, setAnswer] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [tally, setTally] = useState<Tally>({});

  if (items.length === 0) {
    return (
      <div className="as">
        <a className="as-skip" href="#main">Skip to content</a>
        <AppTop name="Language Forge" tagline="Thai phrase practice" />
        <main id="main" className="as-page">
          <div className="as-empty"><strong>No phrases yet</strong>Add a phrase to lib/language-forge.ts to start practising.</div>
        </main>
        <AppFoot source={SOURCE} />
      </div>
    );
  }

  const phrase = items[phraseIndex];
  const summary = tallySummary(tally, items.length);
  const right = isCorrect(phrase, answer);

  const open = (index: number) => {
    setPhraseIndex(index);
    setOrder(shuffledOrder(items[index].answers.length, random));
    setAnswer(null);
    setSubmitted(false);
  };
  const check = () => {
    if (answer === null) return;
    setSubmitted(true);
    setTally((current) => recordResult(current, phrase.id, isCorrect(phrase, answer)));
  };
  const startOver = () => {
    setTally({});
    open(0);
  };

  return (
    <div className="as">
      <a className="as-skip" href="#main">Skip to content</a>
      <AppTop name="Language Forge" tagline="Thai phrase practice" />
      <div className="as-body">
        <aside className="as-side" aria-labelledby="bank-title">
          <h2 id="bank-title">Phrase bank</h2>
          <ul className="as-lists">
            {items.map((item, index) => {
              const result = tally[item.id];
              return (
                <li key={item.id}>
                  <button type="button" aria-current={index === phraseIndex ? "true" : undefined} onClick={() => open(index)}>
                    <span lang="th" className="lf-thai">{item.thai}</span>
                    <span className="as-count">{result === undefined ? item.roman : result ? "Right" : "Try again"}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <main id="main" className="as-main">
          <div className="as-head">
            <div>
              <h1>Make a phrase stay with you</h1>
              <p>Read one Thai phrase, say it out loud, then pick what it means.</p>
            </div>
            <p className="lf-tally" role="status">{summary.label}</p>
          </div>

          <section className="lf-card" aria-labelledby="phrase-title">
            <p className="as-eyebrow">Phrase {phraseIndex + 1} of {items.length}</p>
            <h2 id="phrase-title" lang="th" className="lf-thai lf-word">{phrase.thai}</h2>
            <p className="lf-roman">{phrase.roman}</p>
            <Pill tone="grey">{phrase.part}</Pill>

            <figure className="lf-example">
              <figcaption>In a line</figcaption>
              <blockquote lang="th" className="lf-thai">{phrase.example}</blockquote>
            </figure>

            <p id="prompt" className="lf-prompt">{phrase.prompt}</p>
            <ul className="lf-options" role="group" aria-labelledby="prompt">
              {order.map((position, slot) => {
                const text = phrase.answers[position];
                const picked = answer === position;
                const isRight = submitted && position === phrase.correct;
                const isWrongPick = submitted && picked && !isRight;
                return (
                  <li key={text}>
                    <button type="button" className="lf-option" aria-pressed={picked} data-result={isRight ? "right" : isWrongPick ? "wrong" : undefined} onClick={() => { setAnswer(position); setSubmitted(false); }}>
                      <span className="lf-letter" aria-hidden="true">{picked ? "✓" : optionLetter(slot)}</span>
                      <span className="lf-option-text">{text}</span>
                      {isRight ? <Pill tone="green">Right answer</Pill> : isWrongPick ? <Pill tone="red">Your pick</Pill> : null}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="lf-actions">
              <button type="button" className="as-button" disabled={answer === null} onClick={check}>Check phrase</button>
              <button type="button" className="as-plain" onClick={() => open(nextIndex(phraseIndex, items.length))}>Next phrase <span aria-hidden="true">→</span></button>
              <button type="button" className="as-plain" onClick={startOver}>Start over</button>
            </div>
            <div role="status" className="lf-feedback-slot">
              {submitted ? (
                <p className="lf-feedback" data-result={right ? "right" : "wrong"}>
                  {feedback(phrase, answer)} <span className="lf-meaning">Meaning: {phrase.meaning}.</span>
                </p>
              ) : null}
            </div>
          </section>

          <p className="as-note">Illustrative content: four phrases written into this page. There is no live translation, audio or saving; a reload starts over. Say the phrase before you check — a little uncertainty is part of remembering it.</p>
        </main>
      </div>
      <AppFoot source={SOURCE} />
    </div>
  );
}
