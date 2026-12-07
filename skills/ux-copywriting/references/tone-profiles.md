# Tone of Voice Profiles & Bilingual Calibration

Use this reference to calibrate voice consistently across Figma, Pencil (`.pen`), and React/Next.js interfaces in both Bahasa Indonesia and English.

---

## 1. The 4-Axis Tone Matrix (Score 1 to 5)

Define every product voice along four measurable dials instead of vague adjectives like "nice" or "professional":

| Axis | 1 (Left Pole) | 3 (Balanced) | 5 (Right Pole) |
| :--- | :--- | :--- | :--- |
| **Formality** | Conversational / casual (`kamu`, contractions) | Natural neutral (`kamu` or zero-pronoun, clean verbs) | Formal / institutional (`Anda`, full words, zero slang) |
| **Directness** | Soft / explanatory (gentle context first) | Clear / helpful (action + brief reason) | Blunt / ultra-terse (verb-first, minimal words) |
| **Warmth** | Detached / utilitarian (system-like clarity) | Encouraging / human (calm, polite, grounded) | Expressive / empathetic (celebratory, personal) |
| **Energy** | Quiet / restrained (editorial, calm) | Confident / crisp (modern product voice) | Bold / punchy (opinionated, lively, high-contrast) |

---

## 2. Named Presets (Pick One to Unblock Fast)

When a project lacks `VOICE.md`, propose the closest preset based on product domain:

### A. Crisp Product / SaaS (Default for tools, dashboards, B2B apps)
- **Dials:** Formality `2-3`, Directness `4`, Warmth `3`, Energy `3`
- **Traits:** Clear verbs, zero fluff, calm error recovery, respects user time.
- **EN Example:** `"No invoices match that filter. Clear filters to see all 24."`
- **ID Example:** `"Belum ada invoice yang cocok. Hapus filter untuk lihat semua data."`

### B. Warm Consumer / Lifestyle (E-commerce, habit apps, consumer fintech)
- **Dials:** Formality `2`, Directness `3`, Warmth `4`, Energy `3`
- **Traits:** Friendly, `kamu` pronoun, reassuring without emojis everywhere or cheesy puns.
- **EN Example:** `"Your order is packed and waiting for pickup."`
- **ID Example:** `"Pesananmu sudah dikemas dan siap dijemput kurir."`

### C. Editorial Craft / Studio (Design tools, portfolios, premium brands)
- **Dials:** Formality `3`, Directness `4`, Warmth `2`, Energy `2`
- **Traits:** Sharp, restrained, intentional phrasing. Lets whitespace and typography breathe.
- **EN Example:** `"Published to production. Changes are live for everyone."`
- **ID Example:** `"Sudah tayang. Perubahan ini langsung terlihat oleh semua pengunjung."`

### D. Trust & Fintech / Enterprise (Banking, healthcare, security, legal)
- **Dials:** Formality `4-5`, Directness `4`, Warmth `2-3`, Energy `1-2`
- **Traits:** Precise, zero ambiguity, `Anda` (in ID), states exact consequences and amounts.
- **EN Example:** `"Transfer failed. Your Rp 250,000 balance was not deducted."`
- **ID Example:** `"Transfer gagal diproses. Saldo Anda sebesar Rp250.000 tidak terpotong."`

### E. DevTool / Technical (APIs, CLI, developer dashboards)
- **Dials:** Formality `2`, Directness `5`, Warmth `2`, Energy `2`
- **Traits:** Exact technical terms, zero marketing fluff, actionable diagnostics.
- **EN Example:** `"API key expired. Generate a new key in Project Settings."`
- **ID Example:** `"API key kedaluwarsa. Buat key baru di Pengaturan Proyek."`

### F. Bold / Playful Startup (Social, youth, creator apps)
- **Dials:** Formality `1-2`, Directness `4`, Warmth `4`, Energy `4-5`
- **Traits:** Short punchy rhythm, natural Indonesian phrasing, witty only where error stakes are low.
- **EN Example:** `"Nothing here yet. Drop your first idea to get rolling."`
- **ID Example:** `"Masih kosong nih. Upload karya pertamamu sekarang."`
- **Guardrail:** Even in Playful voice, **drop humor on high-stakes errors** (payment failure, data loss, auth lockouts). Switch to calm clarity.

---

## 3. Situational Tone Shifting (Same Brand, Different Moment)

Never keep one flat emotional level across every UI state. Adjust **Warmth** and **Directness** by user emotion:

| UI Moment | User Mindset | Shift |
| :--- | :--- | :--- |
| **Success / Milestone** | Relieved, accomplished | Slightly warmer, specific outcome (`"Invoice #104 sent to Dina"`) |
| **Empty State (First Use)** | Curious, unsure what to do | Guiding, motivating (`Action + outcome` in 1-2 lines) |
| **Form Validation** | Focused, mid-task | Crisp, zero blame, exact fix (`"Use at least 8 characters"`) |
| **Destructive Action** | Cautious, needs certainty | Neutral, explicit about irreversibility (`"Delete 3 files permanently?"`) |
| **System / Payment Error** | Frustrated or anxious | Calm, transparent, reassure safety (`"Card declined. Nothing was charged."`) |

---

## 4. Bahasa Indonesia UX Writing Rules (Anti-Translationese)

AI copy fails fastest in Indonesian by translating English word-for-word or mixing pronouns randomly. Enforce these locks:

### A. Pronoun Lock (Pick ONE per product)
1. **Casual / Modern Product (`kamu` / `-mu`):**
   - Use for SaaS, consumer apps, productivity, creator tools.
   - Prefer natural suffixes (`akunmu`, `proyekmu`, `datamu`) over repetitive `milik kamu`.
2. **Formal / Trust (`Anda`):**
   - Use for banking, enterprise, compliance, government, medical.
   - Keep consistent across buttons, helpers, and error alerts (`"Periksa kembali nomor rekening Anda"`).
3. **Zero-Pronoun (Cleanest for tight UI & buttons):**
   - Best when space is tight or tone is neutral/editorial.
   - Instead of `"Apakah Anda yakin ingin keluar?"`, write `"Keluar dari akun?"`.
   - Instead of `"Simpan perubahan Anda"`, write `"Simpan perubahan"` or `"Simpan"`.

### B. Loanword & Term Policy (Lock per project)
Pick **one** policy and apply globally across screens:
- **Tech-Natural ID (Most common for Indonesian startups/apps):** Keep universally understood product terms (`Workspace`, `Dashboard`, `Email`, `Password`, `Link`, `Export`, `Filter`, `Login`) when translating them feels clunky, while keeping verbs and connectors natural Indonesian (`"Kirim link reset ke emailmu"`).
- **Standard Indonesian (`KBBI / Formal`):** Use `Dasbor`, `Surel`, `Kata sandi`, `Tautan`, `Masuk`, `Ekspor`, `Saring` consistently. Never mix `Password` in heading with `Kata sandi` in placeholder on the same form.

### C. Translationese Kill List (Before -> After)

| Awkward Translation (Avoid) | Natural Indonesian UX Copy (Use) |
| :--- | :--- |
| `"Apakah Anda yakin ingin menghapus ini?"` | `"Hapus proyek ini?"` (plus clear consequence in body) |
| `"Terjadi kesalahan yang tidak terduga."` | `"Gagal memuat halaman. Coba muat ulang."` |
| `"Tidak ada item yang ditemukan."` | `"Belum ada item"` or `"Pencarian tidak cocok"` |
| `"Masukkan alamat email Anda yang valid."` | `"Format email belum tepat. Contoh: nama@domain.com"` |
| `"Klik di sini untuk mempelajari lebih lanjut."` | `"Pelajari cara kerja billing"` (name the destination) |
| `"Berhasil disimpan!"` (generic) | `"Perubahan tersimpan"` or `"Profil diperbarui"` |
| `"Sesi Anda telah berakhir, silakan login ulang."` | `"Sesi berakhir. Masuk lagi untuk lanjut."` |
| `"Tunggu sebentar..."` | `"Menyimpan perubahan..."` or `"Memuat laporan..."` |

---

## 5. English Naturalness & Anti-Slop Guardrails

- **Prefer simple Anglo-Saxon verbs over corporate Latinate words:** `use` not `utilize`, `start` not `commence`, `fix` not `remediate`, `show` not `surface`, `speed up` not `accelerate`.
- **Match `antislop-copywriting` bans:** Never write *unlock, elevate, empower, seamless, next-level, cutting-edge, revolutionize, game-changer*, em dashes (`—`), forced rule-of-three lists, or fake social proof numbers.
- **Sentence case by default:** Use sentence case (`"Create new project"`) for headings, labels, and buttons unless the design system explicitly specifies Title Case or uppercase micro-eyebrows.
