# 01 — Business process (As-Is / To-Be)

devtools-language-forge-web คือโต๊ะฝึกวลีไทย/อังกฤษฝั่งเบราว์เซอร์ จากวลีตัวอย่าง 4 รายการที่เขียนในโค้ด ผู้เรียนเลือกวลี ตอบข้อเลือกตอบ 1 ข้อต่อวลี และเห็นผลพร้อมความหมายหลังกดตรวจ คะแนนนับเฉพาะการเยี่ยมครั้งนั้น ไม่มี API, storage หรือบัญชี

Last reviewed: 2026-11-28 · commit `06b0b65`

## As-Is (จากโค้ดวันนี้)

```mermaid
flowchart LR
  V["Learner browser"] --> PAGE["GET / PracticeDesk (App shell)"]
  BANK["lib/language-forge.ts phrases (4 authored)"] --> PAGE
  PAGE --> FIRST["first render: phrase 1, options in authored order"]
  PAGE -->|"pick a phrase in the bank"| OPEN["open a phrase (later opens): Thai, romanisation, part of speech, example"]
  OPEN --> SHUF["options shuffled on each later open"]
  FIRST --> PICK["pick an option"]
  SHUF --> PICK
  PICK --> CHECK{"option picked?"}
  CHECK -->|"no"| DIS["Check phrase stays disabled"]
  CHECK -->|"yes: Check phrase"| FB["feedback: right or not, then Meaning"]
  FB --> TALLY["tally: checked and right counts (this visit)"]
  FIRST -->|"Next phrase / Start over, any time (no check needed)"| OPEN
  PICK -->|"Next phrase (wraps) / Start over (clears tally, phrase 1)"| OPEN
  TALLY -->|"Next phrase / Start over"| OPEN
  PAGE -.->|"errors only, if DSN set"| SENTRY["Sentry (request, user, breadcrumbs, extra, URL queries removed; error text otherwise sent)"]
  PUSH["push or PR to main"] --> CI["GitHub CI: lint, typecheck, tests 90% gate, build, security scan (no deploy job)"]
  PUSH -.->|"separate path, not gated by CI unless Deployment Checks set"| DEPLOY["Vercel Git deploy of main [ต้องยืนยัน]"]
```

Sources: `lib/language-forge.ts`, `components/practice-desk.tsx`, `app/page.tsx`, `next.config.ts` (`/more-projects` 308 to bookchaowalit.com), `lib/sentry.ts`, `.github/workflows/ci.yml`, `README.md`, `PRODUCT.md`

ข้อเท็จจริงสำคัญจากโค้ด:

- ไม่มี API route, ไม่มี storage; โหลดซ้ำแล้วคะแนนและความคืบหน้าหายทั้งหมด
- ความหมาย (`Meaning:`) แสดงหลังกด `Check phrase` เท่านั้น; `Next phrase` และ `Start over` กดได้ทันที (มีแต่ `Check phrase` ที่ถูกปิดจนกว่าจะเลือกคำตอบ)
- ลำดับตัวเลือกของการ render ครั้งแรกเป็น identity เพื่อให้ HTML ฝั่งเซิร์ฟเวอร์ตรงกับ client แล้วสุ่มทุกครั้งที่เปิดวลีหลังจากนั้น
- ตาม PRODUCT.md โปรเจกต์ Vercel เชื่อม repo นี้โดยตรง push to main deploy production (ตรวจ 2026-10-23); ไม่มี workflow deploy ใน repo จึง [ต้องยืนยัน] สถานะวันนี้
- `NEXT_PUBLIC_SENTRY_DSN` บน production: [ต้องยืนยัน]; เมื่อเปิด Sentry `beforeSend` (`lib/sentry.ts`) ลบ request, user, breadcrumbs, extra, contexts นอก platform, ตัด query/hash และลบ frame vars แต่ไม่ได้กรองข้อมูลอื่นในข้อความ error; error report เป็นข้อยกเว้นของ "ไม่มี API" ฝั่งแอป

## To-Be

ไม่มี To-Be ที่เขียนไว้

## Gap

| ID | As-Is → To-Be | Status | Owner | Evidence |
|---|---|---|---|---|
| G1 | ไม่มี To-Be ที่เขียนไว้ (PRODUCT.md ระบุเฉพาะสิ่งที่ทำได้และไม่ได้) → owner กำหนดเป้าหมายของ Language Forge หรือยืนยันว่า As-Is คือสถานะสุดท้าย | decide | owner | `PRODUCT.md` §What does not work; ไม่มี spec/ADR/plan ใน repo |

## Open questions

- Vercel Git link ยังชี้ repo นี้และ deploy จาก `main` อยู่หรือไม่
- `NEXT_PUBLIC_SENTRY_DSN` ตั้งบน production หรือไม่
