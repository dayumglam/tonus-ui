<div align="center">
  <img src="./assets/logo.svg" alt="UX-Copy-Skill- logo" width="64" height="64" />
  <h1>UX-Copy-Skill- (<code>ux-copywriting</code>)</h1>
  <p>
    Skill UX Copywriting &amp; Tone of Voice untuk Figma, Pencil (<code>.pen</code>), dan React/Next.js dalam Bahasa Indonesia dan English.
    <br />
    Selalu menawarkan pilihan Tone of Voice, sapaan, istilah, dan mode output sebelum menulis atau mengubah teks UI.
  </p>
</div>

---

## Ringkasan Fitur

- **Gerbang Pilihan Wajib di Awal (`Step 1`):** Sebelum membuat atau merapikan copy, AI akan menginspeksi layar/kode secara read-only lalu menanyakan 4 pilihan:
  1. **Tone of Voice** (Trust & Formal B2B, Crisp SaaS, Warm & Guiding, Editorial Craft, DevTool, atau Playful)
  2. **Bahasa & Sapaan (Pronoun Lock)** (`Anda`, `kamu / -mu`, zero-pronoun, English, atau bilingual)
  3. **Kebijakan Istilah & Redaksi Baku** (`Tech-Natural + jaga redaksi konten/soal baku`, `Tech-Natural + padatkan teks panjang`, atau `Full KBBI`)
  4. **Bentuk Output & Eksekusi** (terapkan langsung ke Figma/Pencil/Kode, beri 2–3 variasi per slot, tabel audit Before -> After, atau simpan `VOICE.md`)
- **Audit Cacat Nyata di Canvas & Kode:** Mendeteksi teks copy-paste lintas layar, catatan internal/dummy bocor, label skala/kontrol tidak cocok, teks terpotong (*clipping*), spasi rusak, typo, serta inkonsistensi istilah.
- **Anti-Slop Guardrail:** Menghindari buzzword AI generik, metrik/testimoni palsu, terjemahan kaku, dan pencampuran sapaan dalam satu alur.

---

## Instalasi

Pilih metode yang paling sesuai dengan workflow Anda:

### 1. Antigravity Plugin (`agy plugin list`)

```bash
agy plugin install https://github.com/dayumglam/UX-Copy-Skill-
agy plugin list
```

### 2. Via `npx` / `npm` langsung dari GitHub

Tidak perlu menunggu rilis npm untuk langsung memakai CLI maupun subcommand `list`:

```bash
# Installer interaktif
npx github:dayumglam/UX-Copy-Skill-

# Langsung pasang global ke Antigravity & Codex/Shared (.agents)
npx github:dayumglam/UX-Copy-Skill- install --global --agent antigravity,codex -y

# Pasang permanen sebagai perintah global
npm install -g github:dayumglam/UX-Copy-Skill-
ux-copywriting list
```

### 3. Via `skills.sh` (Lintas IDE & Agent)

```bash
npx skills add dayumglam/UX-Copy-Skill-
```

Cocok jika Anda memakai banyak editor sekaligus (Antigravity, Cursor, VS Code Copilot, Cline, Codex, Claude Code, OpenCode, Zed, dan lainnya).

---

## Pemakaian di Non-CLI Chat & IDE Lain

Skill ini tidak terbatas di terminal. Cara pakainya di lingkungan non-CLI:

| Lingkungan | Cara Pakai | Kemampuan |
| :--- | :--- | :--- |
| **Antigravity IDE & Antigravity 2.0 (Desktop)** | Otomatis aktif setelah terpasang di `~/.gemini/config/skills/` atau `.agents/skills/` | Chat biasa dengan link Figma, screenshot, atau file proyek. Jika widget pilihan tidak tersedia, otomatis fallback ke daftar bernomor di chat. |
| **Cursor, Codex App, Claude Code/Desktop, OpenCode** | Pasang via `npx github:dayumglam/UX-Copy-Skill-` atau `npx skills add` | Aktif langsung di panel chat GUI masing-masing IDE/app. |
| **VS Code (Copilot) / Cline / IDE lain** | Pasang via `npx skills add dayumglam/UX-Copy-Skill-`, atau tempel isi `rules/AGENTS.md` + `skills/ux-copywriting/SKILL.md` ke rule/prompt proyek | Bisa mengaudit dan mengedit copy di kode; edit Figma langsung tetap butuh MCP Figma (`figwright` / Figma Dev Mode MCP). |
| **Web Chat (ChatGPT, Gemini web, Claude.ai)** | Tempel isi `skills/ux-copywriting/SKILL.md` (dan file di `references/`) ke Custom Instructions / Project / Gem | Tetap memunculkan pilihan Tone of Voice bernomor dan menyusun tabel Before -> After dari screenshot atau daftar teks yang Anda kirim. |

---

## Perintah CLI (`ux-copywriting`)

| Perintah | Fungsi |
| :--- | :--- |
| `ux-copywriting install` | Pasang atau perbarui skill (default jika subcommand tidak ditulis). |
| `ux-copywriting list` | Cek status & versi terpasang di semua target global, project, dan `agy plugin` (alias: `ls`, `status`). |
| `ux-copywriting uninstall` | Hapus folder skill `ux-copywriting` dari target yang dipilih (alias: `remove`, `rm`). |

**Opsi CLI:**
- `-g, --global` : Target direktori home user (default di mode non-interaktif)
- `-p, --project` : Target direktori proyek aktif saat ini
- `--agent <ids>` : Pilih agent tertentu (`antigravity,codex,claude,cursor,gemini,opencode,all`)
- `-y, --yes` : Lewati prompt interaktif dan pakai setelan default
- `--json` : Output JSON pada perintah `list`

---

## Contoh Prompt di Chat

```text
Buatkan UI writing untuk frame Figma ini: https://www.figma.com/design/...
```

```text
Rapikan copy dan sesuaikan tone of voice halaman checkout ini tanpa mengubah struktur layout.
```

```text
Audit error state, empty state, dan label tombol di folder src/components/auth lalu buat VOICE.md.
```

---

## Struktur Repo

```text
UX-Copy-Skill-/
├── assets/
│   └── logo.svg                              # Ikon plugin Antigravity
├── dist/
│   └── cli.js                                # Hasil compile TypeScript CLI (dipakai bin/npx)
├── src/
│   └── cli.ts                                # Source TypeScript CLI (install / list / uninstall)
├── package.json                              # Manifest npm / GitHub package
├── plugin.json                               # Manifest plugin Antigravity (agy plugin)
├── tsconfig.json                             # Konfigurasi TypeScript (strict)
├── rules/
│   └── AGENTS.md                             # Rule aktivasi saat dipasang sebagai plugin
└── skills/
    └── ux-copywriting/
        ├── SKILL.md                          # Instruksi utama & mandatory choice gate
        ├── VERSION                           # Versi skill (1.0.0)
        ├── references/
        │   ├── landing-marketing-copy.md     # Blueprint copy landing page & CTA
        │   ├── tone-profiles.md              # 4-axis tone matrix, preset & aturan ID/EN
        │   └── ui-microcopy-patterns.md      # Budget karakter & pola tombol, form, error, modal
        └── resources/
            └── VOICE.template.md             # Template VOICE.md untuk proyek
```

---

## Lisensi

[MIT](./LICENSE)
