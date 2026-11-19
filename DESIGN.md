# Language Forge — Design Contract

Moved onto the shared **App shell** on 2026-11-19 (see `APP-SHELL.md`; `app/app-shell.css` and
`components/app-shell.tsx` are byte-identical copies from productivity-ideas-web).

- Phrase bank = the shell sidebar (a pill row on phones, above the practice card, so the card is on the first screen).
- One open phrase card: Thai word (Noto Sans Thai via `next/font`), romanisation, part of speech, an example line,
  then the multiple-choice check. Picked options carry a 2px edge, a check mark and `aria-pressed`, not just a tint.
- The meaning shows only after "Check phrase"; option order is shuffled on every open after the first render.
- The tally line counts real results for this visit only. No fixed session timers or stage lists.
- Floor: text ≥ 12px, controls ≥ 44px, 3px focus ring, 4.5:1 text in light and dark, forced-colors edges.
