# UI Microcopy & Component Patterns

Slot-aware patterns and character budgets so copy fits real UI layouts across Figma, Pencil (`.pen`), and React/Tailwind without wrapping, clipping, or vague labels.

---

## 1. Slot Character Budgets (Quick Guardrail)

Check node width / container size before drafting. Use these defaults unless the layout gives more room:

| UI Slot | Ideal Length | Hard Ceiling | Structure Rule |
| :--- | :--- | :--- | :--- |
| **Primary / Secondary Button** | 1 to 3 words | ~20 chars | `Verb` or `Verb + Noun` (`"Save changes"`, `"Simpan"`) |
| **Nav Item / Tab** | 1 to 2 words | ~14 chars | Single noun or short plural (`"Billing"`, `"Pengaturan"`) |
| **Input Label** | 1 to 3 words | ~28 chars | Concise noun phrase, no trailing colon (`"Work email"`) |
| **Placeholder** | 2 to 5 words | ~36 chars | Format example only, never instructions (`"name@company.com"`) |
| **Helper Text** | 1 short sentence | ~70 chars | Answers "why" or "format rule" |
| **Inline Form Error** | 1 short sentence | ~75 chars | What failed + how to fix, zero blame |
| **Empty State Title** | 3 to 6 words | ~45 chars | Plain fact or welcoming prompt |
| **Empty State Body** | 1 to 2 lines | ~120 chars | Value of filling it + next step |
| **Modal / Dialog Title** | 3 to 6 words | ~48 chars | Specific question or action (`"Delete workspace?"`) |
| **Toast / Snackbar** | 2 to 6 words | ~55 chars | Past-tense result + optional `Undo` |

---

## 2. Component Recipes (EN + ID)

### A. Buttons & CTAs
- **Rule:** Lead with a specific action verb. Never use `"Submit"`, `"OK"`, `"Yes"`, `"No"`, or `"Click here"`.
- **Destructive pair:** Name the action in the button so the user doesn't guess what `"Yes"` means.
  - Bad: `"Cancel"` / `"OK"`
  - EN Good: `"Keep project"` / `"Delete project"`
  - ID Good: `"Batal"` / `"Hapus proyek"`
- **Async / Loading state:** Swap to present continuous (`"Saving..."` / `"Menyimpan..."`), never leave static `"Save"` clickable without feedback.

### B. Forms, Labels & Validation
- **Never hide instructions in placeholders:** Placeholders vanish on focus. Put rules (`"Min. 8 characters"`) in helper text below the input.
- **Label vs Placeholder:**
  - Label: `"Phone number"` / `"Nomor HP"`
  - Placeholder: `"0812 3456 7890"`
- **Inline Validation (Specific + Actionable):**
  - Bad: `"Invalid input"` / `"Input tidak valid"`
  - EN Good: `"Password must be at least 8 characters."`
  - ID Good: `"Password minimal 8 karakter."`
  - Conflict error (ID): `"Email ini sudah terdaftar. Masuk atau pakai email lain."`

### C. Empty States (3 Distinct Types)
1. **First-use (Onboarding):** Explain what lives here and give 1 primary CTA.
   - EN: **No projects yet** / Create a project to invite teammates and track tasks. / `[New project]`
   - ID: **Belum ada proyek** / Buat proyek pertamamu untuk atur tugas dan undang tim. / `[Buat proyek]`
2. **No search / filter results:** Never say `"No data"`. Tell them how to recover.
   - EN: **No matches for "figma"** / Check spelling or clear your active filters. / `[Clear filters]`
   - ID: **Tidak ada hasil untuk "figma"** / Periksa kata kunci atau reset filter yang aktif. / `[Reset filter]`
3. **Completed / Zero Inbox (Rewarding):** Acknowledge done state cleanly.
   - EN: **All caught up** / You have zero unread notifications.
   - ID: **Semua beres** / Tidak ada notifikasi yang terlewat.

### D. Error Messages & Alerts
Follow the 3-part formula (shorten to parts 1+3 for compact banners):
1. **What happened** (plain language, no raw error codes unless needed for support)
2. **Why / Impact** (especially money/data safety)
3. **Exact next step** (button or instruction)

- **Network / Load Error:**
  - EN: `"Couldn't load your analytics. Check your connection and try again."` `[Retry]`
  - ID: `"Gagal memuat data analitik. Cek koneksi internetmu lalu coba lagi."` `[Muat ulang]`
- **Permission Error:**
  - EN: `"You don't have access to edit billing. Ask a workspace admin for permission."`
  - ID: `"Kamu belum punya akses edit billing. Minta izin ke admin workspace."`
- **No-Blame Phrasing:** Avoid `"You entered the wrong password"`. Prefer `"That email and password don't match"` / `"Kombinasi email dan password belum cocok"`.

### E. Confirmation & Destructive Modals
State the exact object count and whether the action can be undone.
- **Title:** `"Delete 'Q4 Roadmap'?"` / `"Hapus 'Roadmap Q4'?"`
- **Body:** `"This permanently deletes 14 tasks and all attached comments. You can't undo this."` / `"14 tugas dan seluruh komentar di dalamnya akan terhapus permanen dan tidak bisa dikembalikan."`
- **Actions:** Secondary `"Cancel"` / `"Batal"` + Primary Destructive `"Delete permanently"` / `"Hapus permanen"`

### F. Toasts, Badges & Status Pills
- **Toast:** Short, past tense, includes object name when helpful.
  - EN: `"Link copied to clipboard"` / `"Member removed"` `[Undo]`
  - ID: `"Link disalin"` / `"Anggota dihapus"` `[Urungkan]`
- **Status Badges (1-2 words):**
  - EN: `Active`, `Pending`, `Draft`, `Paused`, `Failed`
  - ID: `Aktif`, `Menunggu`, `Draf`, `Dijeda`, `Gagal`
- **Tooltips:** Explain the *consequence* or shortcut, don't repeat the button label (`"Export CSV"` tooltip `"Download filtered rows as CSV (⌘E)"`, not `"Click to export"`).

### G. Onboarding & Auth Screens
- **Login / Signup Title:** Action-focused, not cold (`"Welcome back"` -> `"Sign in to Acme"` or `"Masuk ke akunmu"`).
- **OAuth Divider:** `"or"` / `"atau"` (lowercase, clean).
- **Verification / OTP:** Show destination clearly (`"Enter the 6-digit code sent to adi@acme.id"` / `"Masukkan 6 digit kode yang dikirim ke adi@acme.id"`).
