---
name: tonus-ui
description: >-
  Generate, audit, and refine UX microcopy, UI state copy, and product or landing-page
  copy calibrated to a specific Tone of Voice across Figma, Pencil (.pen), and
  React/Next.js codebases in Bahasa Indonesia and English. Always offers interactive
  Tone of Voice, pronoun, terminology, and output choices before writing. Use whenever
  designing or building UI screens, replacing placeholder text, fixing stiff or generic
  copy ("rapikan copy", "sesuaikan tone of voice", "UX writing"), or creating VOICE.md.
---

# Tonus UI: UX Copywriting & Tone of Voice System

Turn UI copy from a design blocker into a fast, repeatable pass that respects layout geometry, brand voice, and Indonesian/English naturalness.

Pair this skill with `antislop-copywriting` (when loaded) so every output avoids AI buzzwords, em dashes (`—`), fabricated stats, and robotic phrasing.

---

## Step 1: Offer Voice & Copy Options Before Writing (Mandatory Gate)

Before drafting final UI writing or editing any Figma/Pencil/code node, **always present interactive choices to the user first** unless they already stated all voice rules in the current prompt or explicitly confirmed an existing `VOICE.md` for this pass.

1. **Inspect target context quietly first (read-only):**
   - Check for an existing `VOICE.md` or `DESIGN.md` voice section.
   - Scan the target Figma frames, Pencil canvas, or code files first (structure + screenshot) so your `(Recommended)` option matches the real product domain and layout.
2. **Always present these 4 calibration questions first** (via `ask_question` or the active tool's choice prompt, falling back to a concise numbered list if unavailable; only skip a dimension already explicitly locked in the user's prompt, and put the best domain match first prefixed with `(Recommended)`):
   1. **Tone of Voice** (`is_multi_select: false`):
      - Pick 3–4 relevant presets from [tone-profiles.md](./references/tone-profiles.md) (e.g., `Trust & Formal B2B`, `Crisp Product / SaaS`, `Warm & Guiding`, `Editorial Craft`, `DevTool`, `Playful Startup`), or `Pakai VOICE.md yang ada` if found.
   2. **Bahasa & Sapaan / Pronoun Lock** (`is_multi_select: false`):
      - `Bahasa Indonesia formal ("Anda" di instruksi, tanpa sapaan di tombol)`
      - `Bahasa Indonesia ringkas (zero-pronoun, tanpa kata "Anda" atau "kamu")`
      - `Bahasa Indonesia kasual ("kamu / -mu")`
      - `English / Bilingual (ID + EN)`
   3. **Kebijakan Istilah & Redaksi Baku** (`is_multi_select: false`):
      - `Tech-Natural + jaga redaksi konten/soal baku` (pertahankan `Email`/`Password`/`Draft`/isi instrumen resmi; rapikan UI chrome, bug, typo, & label)
      - `Tech-Natural + padatkan kalimat panjang agar rapi dan bebas terpotong`
      - `Full KBBI / Indonesia baku ("Kata sandi", "Draf", "Unggah", "Surel")`
   4. **Bentuk Output & Eksekusi** (`is_multi_select: true`):
      - `Terapkan langsung perbaikan ke Figma / Pencil / Code (+ verifikasi screenshot)`
      - `Beri 2-3 variasi opsi tone per slot utama untuk dibandingkan dulu`
      - `Buatkan tabel audit / spesifikasi copy per section & Node ID`
      - `Simpan aturan tone ini ke file VOICE.md`
3. **Respect empty/default choices safely:**
   - If the user replies `"bebas"` or `"pakai rekomendasi"`, lock the `(Recommended)` preset + dials explicitly (`"Using Trust & Formal B2B, Indonesian 'Anda', Tech-Natural"`).
   - If Q4 (`Bentuk Output & Eksekusi`) is left empty or does **not** include direct application, deliver the calibrated UI writing spec in chat first and **do not mutate** Figma/Pencil/code until the user confirms.

---

## Step 2: Inspect Surface & Slot Constraints

Never write copy blind to container width or component anatomy. Check the active surface first:

- **Figma (`figwright`):** Confirm MCP readiness (`ping`), inspect target nodes (`get_design_context`, `scan_text_nodes`, or `get_node`), and note button widths, card line heights, and auto-layout wrapping limits.
- **Pencil (`.pen`):** Always call `get_app_state` first, inspect existing node hierarchy and bounds, and never rely blindly on selection.
- **Codebase (React / Next.js / Tailwind):** Read the target `.tsx` / `.ts` / i18n JSON files first; inspect Tailwind width, `truncate`, `line-clamp-*`, and responsive breakpoints.

Keep slot character budgets from [ui-microcopy-patterns.md](./references/ui-microcopy-patterns.md) in mind before drafting.

---

## Step 3: Draft & Calibrate by Context

Load only the reference file needed for the current task:

- **Voice dials, presets, situational shifts, and Indonesian rules:** Read [tone-profiles.md](./references/tone-profiles.md).
  - Apply **situational tone shifting**: even playful brands switch to calm, unambiguous clarity on destructive confirmations, payment failures, and security errors.
  - Enforce Indonesian **Pronoun Lock** (`kamu` vs `Anda` vs zero-pronoun, never mixed) and **Loanword Lock** (never mix `Password` and `Kata sandi` on the same screen).
- **Buttons, forms, empty states, errors, modals, toasts, auth:** Read [ui-microcopy-patterns.md](./references/ui-microcopy-patterns.md).
- **Landing pages (hero, features, pricing, honest social proof, CTAs):** Read [landing-marketing-copy.md](./references/landing-marketing-copy.md).

---

## Step 4: Output or Apply In-Place

Match the mode to what the user asked for:

### Mode A: Option Generation ("enaknya copy-nya apa?" / "kasih variasi tone")
- Present **2 to 3 distinct variants** grouped by UI slot (e.g., `Headline`, `Subcopy`, `Primary CTA`, `Empty State`).
- Keep options tight to the slot's character budget; add a 1-line note only if a variant risks wrapping or changes user expectation.

### Mode B: Audit & Polish ("rapikan copywritingnya" / "sesuaikan tone-nya")
1. Flag concrete defects across the real screens:
   - **Copy-paste / salah konteks:** judul atau opsi nyasar dari halaman/langkah lain, helper komponen tertinggal.
   - **Catatan internal / dummy bocor:** catatan desainer/dev, teks template Inggris (`Helping text for user`, `@oliviarhye`), referensi halaman internal (`Hal. 29`).
   - **Mismatch kontrol & skala:** label skala slider tidak cocok dengan pertanyaan, instruksi `"centang"` pada radio button, status `"Selesai"` dengan CTA `"Selesaikan"`.
   - **Cacat teknis & kebahasaan:** teks terpotong di tepi kanan (*clipping*), kata menempel tanpa spasi, spasi ganda, typo, AI slop tells, mixed pronouns (`kamu`/`Anda`/`anda`), dan campuran istilah (`Upload`/`Unggah`, `Password`/`Kata sandi`).
2. Output a structured **Temuan Kritis + Spesifikasi / Tabel Before -> After** grouped by section with exact **Node IDs** (or file lines) before or alongside applying edits.

### Mode C: Direct Canvas / Code Application
- **Figma:** Update text nodes in-place via `set_text`, `find_replace_text`, or `batch`. Never rebuild frames or alter locked screens. Capture `get_screenshot` afterward to verify zero text clipping or awkward line wraps.
- **Pencil:** Update text properties in-place while preserving valid `.pen` node schemas. Verify layout integrity after edits.
- **Codebase:** Edit copy in-place via `edit_file`, preserving JSX tags, Tailwind classes, component props, and existing i18n keys.

---

## Step 5: Pre-Delivery Copy Check

Verify every changed string passes before finishing:
- [ ] Matches the locked Tone Dials, Pronoun Lock, and Loanword Policy (or `VOICE.md`)
- [ ] Fits the physical UI slot without overflow, orphan words, or vague `OK`/`Submit` labels
- [ ] Forms separate **Label** (noun), **Placeholder** (format example), and **Helper/Error** (rule + fix)
- [ ] Errors explain what happened + safety/impact + exact recovery step, with zero user blame
- [ ] Passes `antislop-copywriting`: zero buzzwords, zero em dashes (`—`), zero fabricated metrics or testimonials
