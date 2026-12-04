# MountNav — Stitch Generation Brief

Companion file to `DESIGN.md`. Use this as the **Additional instructions** field in
Stitch, or paste alongside the PRD when uploading reference material.

---

## Continued prompt (paste into "Additional instructions")

```
Build screens for MountNav, an offline-first mountain hiking navigation and safety app
for Indonesian hikers. Follow DESIGN.md exactly.

Platform: Android portrait, 390x844 frames.
UI copy: Indonesian only.

Navigation: exactly 5 bottom tabs — Dashboard, Peta, Pendakian, Logbook, Pengaturan.

Generate these screens as separate frames, in this order:

GROUP A — Entry
A1. Setup awal step 2 of 4 (PIN creation, numeric keypad at the bottom)
A2. Kunci PIN (unlock screen)

GROUP B — Main tabs
B1. Dashboard: GPS status, cached weather with "Diperbarui 2 jam lalu", elevation
    profile chart, quick actions Mulai Pendakian + Panduan P3K + SOS circle,
    check-in card "Perkiraan tiba 16:30 · Tersisa 1 jam 12 mnt"
B2. Jalur & Peta Offline: mountain/route selector, map area preview with waypoints,
    zoom range + estimated size 148 MB, Unduh Peta button, waypoint list
B3. Pendakian Aktif: full-bleed map, route line, recorded track, position dot,
    floating stat sheet (6.2 km / 2.845 m / 1.1 km/h), backtrack guidance strip,
    action row Tandai · Jejak Balik · Jeda · Selesai, SOS hold-to-activate ring
B4. Logbook: cumulative stats, filter chips, trip cards with distance/duration/elevation
B5. Pengaturan: profil, kontak darurat (max 5), keamanan PIN, tema, interval pelacakan,
    backup/restore JSON, ekspor GPX

GROUP C — Safety path (most important group, design these with the most care)
C1. Panduan P3K index: 2-column grid of 8 large icon tiles
    (Hipotermia, Patah Tulang, Dehidrasi, Luka & Perdarahan, Keseleo,
    Kelelahan Panas, Penyakit Ketinggian, Pingsan & Henti Napas) + search field
C2. P3K detail: gejala, numbered steps, larangan block, "Kapan harus evakuasi" block,
    source + disclaimer, SOS button
C3. P3K step view: dark theme, ONE instruction centered in very large type,
    progress bar, big "Langkah Berikutnya" button, small SOS + Data Medis row
C4. Layar Darurat: full-screen deep red #8C2F2F, huge coordinates in two lines,
    elevation ±8 m accuracy time 14:22, medical data block, Kirim SMS + Hubungi Kontak,
    salin koordinat, nomor 112 dan 115
C5. Pratinjau Pesan Darurat: condition chips (Tersesat / Cedera / Butuh evakuasi),
    SMS bubble preview with exact text, character count under 160 for short format,
    Buka SMS + WhatsApp + Salin
C6. Jejak Balik & Check-in: map with blue dashed backtrack line and direction arrow,
    "12 m ke titik sebelumnya · 1,8 km ke basecamp", off-track warning state,
    check-in card with "Saya aman"

Total: 13 frames. Keep spacing, radius, typography and color identical across all of them.
```

---

## Per-screen prompt snippets (if you generate one at a time)

Use together with the reference screen. Each snippet assumes DESIGN.md is already loaded.

### C4 — Layar Darurat (highest priority)

```
Full-screen emergency view, no bottom navigation, no cards.
Background solid #8C2F2F. Text white #F2F0EB.

Small label top: "POSISI TERAKHIR" (13/500, 70% opacity).
Below, centered and left-aligned:
  "-6.7872"   (40px bold, tabular figures)
  "106.9836"
Row of three: "2.845 m" / "±8 m" / "14:22 WIB" with tiny labels DIURNAL below.
Amber line: "Posisi disimpan 7 menit lalu".
Divider.
Block "DATA MEDIS": "Ma`ruf Fairuz · Golongan darah O · Alergi debu" in 18/semibold.
Two full-width buttons stacked, 56dp: "Kirim SMS" (white fill, dark text),
"Hubungi Kontak" (transparent, 2px white border).
Text row: "Salin Koordinat"   "Panduan P3K".
Bottom: two tappable rows "Darurat Umum — 112" and "Basarnas — 115".

Every element must be tappable with a gloved thumb. Nothing smaller than 48dp.
```

### C1 — Panduan P3K index

```
Screen title "Panduan P3K" with back arrow and chip "Offline — tersedia tanpa internet".
Search field: "Cari gejala atau kondisi" with search icon, placeholder example
"mis. menggigil, bengkak, pusing".
Grid 2x4 of tiles, each 96dp tall: centered icon 32dp in forest green above a
two-line label (13/500, centered):
Hipotermia · Patah Tulang & Dislokasi · Dehidrasi · Luka & Perdarahan ·
Keseleo · Kelelahan Panas · Penyakit Ketinggian · Pingsan & Henti Napas.
Bottom fixed bar: full-width orange-outlined button "Butuh bantuan sekarang — SOS".
No bottom navigation on this screen; back arrow only.
```

### B3 — Pendakian Aktif with backtrack active

```
Full-bleed topographic map, no white margins.
Route polyline green #2F7A57 (4dp), recorded track orange dashed #E8622C,
backtrack line blue dashed #3E5C8F (4dp, 10/6 dash) going back toward basecamp.
Current position: blue dot with direction cone.
Top overlay bar (translucent charcoal): "GPS 8 m · Offline" left, "01:42:18" center,
battery right.
Bottom sheet: row of three big stats 6.2 km / 2.845 m / 1.1 km/h;
then the backtrack strip with a large rotated arrow icon on the left and
"12 m ke titik sebelumnya · 1,8 km ke basecamp" in 15 semibold.
Action row at the very bottom: Tandai · Jejak Balik (active, green tinted) · Jeda · Selesai,
then the orange SOS circle with a hold ring and label "Tahan 3 dtk".
```

---

## Copy to use verbatim in mockups

| Where | Text |
|---|---|
| Dashboard check-in | Perkiraan tiba 16:30 · Tersisa 1 jam 12 mnt |
| Check-in overdue | Batas waktu terlewati · Saya aman |
| Backtrack strip | 12 m ke titik sebelumnya · 1,8 km ke basecamp |
| Backtrack warning | Anda menyimpang 34 m dari jejak · Titik terdekat 22 m di kiri |
| P3K step | Pindahkan korban ke tempat kering dan terlindung angin. |
| P3K disclaimer | Panduan ini hanya untuk penanganan awal, bukan pengganti tenaga medis. |
| Emergency screen | POSISI TERAKHIR · Posisi disimpan 7 menit lalu |
| SOS no GPS | Koordinat belum tersedia · Nama lokasi: Gunung Gede, Jalur Cibodas |
| SMS short format | SOS TERSESAT. Ma`ruf Fairuz. -6.7872,106.9836. 04 Des 14:22. Mohon evakuasi. |
| Offline chip | Offline |
| Stale weather | Diperbarui 9 jam lalu · Cache cuaca perlu diperbarui |

> The short SMS example above is 76 characters — keep any sample under 160.

---

## Generation order

| Order | Group | Why |
|---|---|---|
| 1 | C4, C1, C3 | Safety path first — it drives the whole critique of the app |
| 2 | B1, B3 | Densest screens, set the visual bar |
| 3 | A1, A2 | Simple forms, quick |
| 4 | B2, B4, B5 | Standard tab screens |
| 5 | C2, C5, C6 | Detail/variant screens, reuse existing components |

Generate safety screens first: if the emergency path looks weak, everything else
is cosmetic. If it looks strong, the rest is easy to match.
