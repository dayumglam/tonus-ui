# UX-Copy-Skill- (`ux-copywriting`)

UX Copywriting & Tone of Voice skill untuk Antigravity, Codex, Claude Code, Cursor, Gemini CLI, dan OpenCode.

Skill ini membantu membuat, mengaudit, dan merapikan microcopy UI, form, error state, modal, serta landing page dalam Bahasa Indonesia dan English di Figma, Pencil (`.pen`), dan React/Next.js. Sebelum menulis atau mengubah teks, skill ini selalu menawarkan pilihan **Tone of Voice**, **sapaan (pronoun lock)**, **kebijakan istilah**, dan **bentuk output** terlebih dahulu.

## Instalasi

### 1. Via `npx` / `npm` langsung dari GitHub (tanpa perlu publish npm)

```bash
# Installer interaktif langsung dari repo GitHub
npx github:dayumglam/UX-Copy-Skill-

# Langsung pasang global ke Antigravity & Codex/Shared (.agents)
npx github:dayumglam/UX-Copy-Skill- install --global --agent antigravity,codex -y

# Atau pasang global CLI supaya bisa cek status kapan saja
npm install -g github:dayumglam/UX-Copy-Skill-
ux-copywriting list
```

*(Jika nanti dipublish ke registry npm, bisa langsung pakai `npx ux-copywriting` dan `npm install -g ux-copywriting`.)*

### 2. Via Antigravity Plugin (`agy plugin list`)

```bash
agy plugin install https://github.com/dayumglam/UX-Copy-Skill-
agy plugin list
```

### 3. Via `skills.sh` (`npx skills`)

```bash
npx skills add dayumglam/UX-Copy-Skill-
```

## Perintah CLI

- `ux-copywriting install` (default): Pasang atau perbarui skill ke agent pilihan (`--global`, `--project`, `--agent <ids>`, `-y`).
- `ux-copywriting list`: Tampilkan status terpasang di semua lokasi agent dan plugin Antigravity (`--json` didukung).
- `ux-copywriting uninstall`: Hapus folder skill `ux-copywriting` dari lokasi target.

## Struktur Repo

```text
UX-Copy-Skill-/
├── assets/logo.svg               # Ikon plugin Antigravity
├── bin/cli.mjs                   # Zero-dependency Node CLI (install / list / uninstall)
├── package.json                  # Manifest npm / GitHub package
├── plugin.json                   # Manifest plugin Antigravity (agy plugin)
├── rules/AGENTS.md               # Rule aktivasi saat dipasang sebagai plugin
└── skills/ux-copywriting/
    ├── SKILL.md                  # Instruksi utama + mandatory choice gate
    ├── VERSION
    ├── references/
    │   ├── tone-profiles.md
    │   ├── ui-microcopy-patterns.md
    │   └── landing-marketing-copy.md
    └── resources/
        └── VOICE.template.md
```

## Lisensi

MIT
