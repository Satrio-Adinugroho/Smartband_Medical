# Upstream dan cakupan audit

Sumber adalah `plugin87/ux-ui-agent-skills` pada commit `615d3196cb8d69641df11424bf77111712619dfb`. Lisensi MIT dan pemberitahuan hak cipta Thientan Soparat disalin langsung ke [LICENSE](LICENSE).

Skill ini merupakan adaptasi instruksi `apply-aesthetic` untuk Codex. Versi ini mengganti path khusus Claude dengan referensi lokal, mempertahankan alur brief, arah visual, token, dan tinjauan, serta menggunakan token proyek yang sudah ada. Katalog sistem, installer npm, hook, MCP, dan skrip pengujian upstream berada di luar paket lokal.

## Sumber yang ditinjau

- [SKILL.md asli](https://github.com/plugin87/ux-ui-agent-skills/blob/615d3196cb8d69641df11424bf77111712619dfb/.claude/skills/apply-aesthetic/SKILL.md)
- [Aesthetic systems](https://github.com/plugin87/ux-ui-agent-skills/blob/615d3196cb8d69641df11424bf77111712619dfb/taste/aesthetic-systems.md), [design taste](https://github.com/plugin87/ux-ui-agent-skills/blob/615d3196cb8d69641df11424bf77111712619dfb/taste/design-taste.md), dan [motion choreography](https://github.com/plugin87/ux-ui-agent-skills/blob/615d3196cb8d69641df11424bf77111712619dfb/taste/motion-choreography.md), diringkas dalam [panduan lokal](references/aesthetic-directions.md).

## Pemeriksaan statis skrip

| Skrip upstream | Perilaku yang ditinjau |
|---|---|
| `scripts/design_systems.py` | Membaca indeks atau spesifikasi lokal dan mencetak hasil pencarian, katalog, atau indeks. |
| `scripts/library.mjs` | Mengambil spesifikasi dari GitHub atau mirror yang dikonfigurasi, memeriksa checksum, lalu menulis hasil ke direktori tujuan. Mode paksa dapat mengganti file yang sudah ada. |
| `scripts/contrast.py` | Menghitung rasio kontras dari pasangan warna yang diberikan. Skor kontras saja tidak memverifikasi kesesuaian halaman. |
| `scripts/verify_screen_economy.mjs` | Menjalankan browser untuk memeriksa halaman lokal. Skrip bergantung pada helper dan alat ukur dari kit. |
| `bin/cli.js` | Perintah inisialisasi memasang kit serta menulis file instruksi dan referensi ke direktori proyek. |

Pemeriksaan ini membaca kode dan dokumentasi. Tidak ada skrip sumber yang dieksekusi, diikutkan dalam adaptasi, atau diuji saat import.
