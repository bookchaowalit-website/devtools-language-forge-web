// Phrase bank and pure practice logic for the Language Forge desk.
// The phrases are illustrative, authored in the code; nothing is fetched or saved.

export type Phrase = {
  id: string;
  thai: string;
  roman: string;
  meaning: string;
  part: string;
  example: string;
  prompt: string;
  answers: string[];
  correct: number;
};

export const phrases: Phrase[] = [
  { id: "calm", thai: "ใจเย็น", roman: "jai yen", meaning: "stay calm", part: "phrase / gentle", example: "ใจเย็นก่อน แล้วค่อยดูอีกครั้ง", prompt: "Which meaning belongs to this phrase?", answers: ["take a seat", "stay calm", "look around"], correct: 1 },
  { id: "notice", thai: "สังเกต", roman: "sǎng-gèt", meaning: "to notice", part: "verb / attentive", example: "ลองสังเกตเสียงท้ายคำ", prompt: "What are you doing when you sǎng-gèt?", answers: ["to forget", "to carry", "to notice"], correct: 2 },
  { id: "enough", thai: "พอแล้ว", roman: "phɔɔ láew", meaning: "that is enough", part: "phrase / boundary", example: "วันนี้ฝึกเท่านี้พอแล้ว", prompt: "Which line sets a gentle boundary?", answers: ["that is enough", "see you tomorrow", "let us begin"], correct: 0 },
  { id: "together", thai: "ด้วยกัน", roman: "dûay-kan", meaning: "together", part: "adverb / shared", example: "เราลองอ่านประโยคนี้ด้วยกัน", prompt: "What does dûay-kan describe?", answers: ["quickly", "together", "quietly"], correct: 1 },
];

/** Two-digit label used across the desk ("01", "04"). */
export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

/** Index of the phrase after `index`, wrapping back to the first one. */
export function nextIndex(index: number, count: number): number {
  if (count <= 0) return 0;
  return (index + 1) % count;
}

/** Letter shown beside an answer option (0 -> "A"). */
export function optionLetter(index: number): string {
  return String.fromCharCode(65 + index);
}

export function isCorrect(phrase: Phrase, answer: number | null): boolean {
  return answer !== null && answer === phrase.correct;
}

/** Feedback line shown after "Check phrase". */
export function feedback(phrase: Phrase, answer: number | null): string {
  return isCorrect(phrase, answer)
    ? "Good read — this one is ready to use."
    : `Not quite. The useful meaning here is “${phrase.meaning}”.`;
}

/** Share of the set opened so far, 0..1, for the session line. */
export function sessionProgress(index: number, count: number): number {
  if (count <= 0) return 0;
  return Math.min(1, Math.max(0, (index + 1) / count));
}

/** Identity order 0..count-1, used for the first render so server and client markup match. */
export function identityOrder(count: number): number[] {
  return Array.from({ length: Math.max(0, count) }, (_, i) => i);
}

/** Fisher–Yates shuffle of option positions; `random` is injectable so tests are deterministic. */
export function shuffledOrder(count: number, random: () => number = Math.random): number[] {
  const order = identityOrder(count);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** What the session has really done: phrases checked and how many were right (one result per phrase, latest wins). */
export type Tally = Record<string, boolean>;

export function recordResult(tally: Tally, phraseId: string, right: boolean): Tally {
  return { ...tally, [phraseId]: right };
}

export function tallySummary(tally: Tally, total: number): { checked: number; right: number; label: string } {
  const results = Object.values(tally);
  const checked = results.length;
  const right = results.filter(Boolean).length;
  const label = checked === 0 ? `None of ${total} checked yet` : `${checked} of ${total} checked · ${right} right`;
  return { checked, right, label };
}
