# MountNav — DESIGN.md

> Design specification for **MountNav**, an offline-first mountain hiking navigation and
> safety app for Indonesian hikers. Android mobile, portrait, React Native + Expo.
> Every screen generated from this file must reuse these tokens exactly. Do not invent
> new colors, type sizes, radii, or components.

---

## 1. Product context

| Attribute | Value |
|---|---|
| App name | MountNav |
| Tagline | Navigasi & Keselamatan Pendakian Gunung — Offline-First |
| Platform | Android mobile, portrait, 390 × 844 dp |
| Architecture | Offline-first. No central backend. Local SQLite. |
| Users | Recreational hikers 18–35, trip leaders, mapala (student nature clubs) |
| UI language | **Indonesian** (all labels, buttons, messages, empty states) |
| Primary jobs | (1) Walk the right path with no signal. (2) Get help fast in an emergency. (3) Record the trip. |
| Version | PRD v1.1 — safety module added: offline first-aid guide (P3K), backtrack, ready-to-send SMS, check-in reminders, emergency screen, emergency contacts |
| Hard requirement | SOS, P3K guide, backtrack, and emergency contacts must be reachable **within 2 taps** of the main screen, and the emergency screen must open in **under 2 seconds** |

### Design intent

A **rugged instrument panel**, not a lifestyle app. Think of a hiking altimeter or a
car dashboard: calm, dense where it matters, high-contrast, readable in direct sunlight.
Nothing playful, nothing corporate, no illustrations of people hiking, no gradients
used decoratively.

What this means in practice:

- Numbers are the hero. Elevation, distance, duration, and coordinates get the largest
  type on any screen.
- Colour communicates state, not decoration. Green = safe/active/on-route.
  Amber = stale or needs attention. Orange = danger only.
- Layout is generous and uncrowded. Big touch targets. Empty space is fine.
- One-handed use while walking, gloved, or holding a trekking pole.

---

## 2. Color tokens

### Core palette

| Token | Hex | Role |
|---|---|---|
| `color.primary` | `#1F4D3A` | Brand forest green. Primary buttons, active states, route line, filled charts. |
| `color.primaryPressed` | `#173B2D` | Pressed/active state of primary. |
| `color.primarySoft` | `#E4EDE8` | Tinted background for primary-tinted cards and selected chips. |
| `color.secondary` | `#2A2F35` | Deep charcoal. Headers over maps, dark buttons, secondary surfaces. |
| `color.accent` | `#E8622C` | **SOS and destructive actions only.** Never used for normal buttons. |
| `color.accentPressed` | `#C94F1E` | Pressed SOS / destructive. |
| `color.accentSoft` | `#FBEAE3` | Warning banner background. |
| `color.dangerDeep` | `#8C2F2F` | Emergency screen background (full-screen "Layar Darurat"). The screen must be unmistakably urgent — deep red, not orange. |

### Surfaces (light theme — default)

| Token | Hex | Role |
|---|---|---|
| `color.surface` | `#F5F3EE` | Warm off-white app background. |
| `color.surfaceRaised` | `#FFFFFF` | Card background. |
| `color.border` | `#E3DFD6` | 1px card and input borders. |
| `color.divider` | `#EDEAE2` | Row dividers inside cards. |

### Surfaces (dark theme — night use)

| Token | Hex | Role |
|---|---|---|
| `color.surfaceDark` | `#161A1D` | Dark app background. |
| `color.surfaceRaisedDark` | `#1F2429` | Dark card background. |
| `color.borderDark` | `#2E353B` | Dark borders. |
| `color.mapOverlay` | `rgba(26,31,29,0.88)` | Translucent bar floating over the map. |

### Text

| Token | Hex | Role |
|---|---|---|
| `color.textPrimary` | `#1A1F1D` | Headings and body on light surfaces. |
| `color.textSecondary` | `#6B7370` | Labels, helper text, metadata. |
| `color.textDisabled` | `#A8AEAB` | Disabled text and icons. |
| `color.textOnDark` | `#F2F0EB` | Text on charcoal/primary fills. |
| `color.textOnDarkSecondary` | `#A9B2AE` | Secondary text on dark fills. |

### Semantic state

| Token | Hex | Role |
|---|---|---|
| `color.success` | `#3F9B6B` | GPS locked, online, trip completed. |
| `color.warning` | `#D9A441` | Stale cache, map not downloaded, weak GPS. |
| `color.error` | `#C33F3F` | Validation errors, failed actions, "Dibatalkan". |
| `color.info` | `#4A7A96` | Neutral informational notes. |

### Map-specific

| Token | Value | Role |
|---|---|---|
| `map.route` | `#2F7A57` at 90% opacity | Planned/known trail line, 4dp. |
| `map.track` | `#E8622C` at 85% opacity, dashed 6/4 | Recorded GPS track. |
| `map.position` | `#2D7FF9` | Current position dot, 14dp with 2dp white ring. |
| `map.waypoint` | `#1F4D3A` pin, `#FFFFFF` glyph | Waypoint markers. |
| `map.water` | `#3E8FB0` | Water source marker. |
| `map.backtrack` | `#3E5C8F` dashed 10/6, 4dp | Backtrack (jejak balik) guidance line. Blue-teal, deliberately distinct from the orange recorded track. |
| `map.backtrackWarning` | `#C33F3F` | Off-track deviation state of the backtrack line + deviation ring. |

### Rules

- **Orange `#E8622C` appears on no element except the SOS button, destructive confirmations, and the recorded-track line.** If a mockup shows orange accents elsewhere, it is wrong.
- Never place `color.textPrimary` on `color.primary`. Use `color.textOnDark`.
- Semantic colors are for state chips, dots, and small icons — not for large fills, except the soft-tint variants.
- No gradients except the elevation profile area fill (primary → transparent, top to bottom).

---

## 3. Typography

Font family: **Inter** for the whole app. Numeric data uses **tabular figures**
(`font-variant-numeric: tabular-nums`) so digits do not jump while updating.

| Token | Size / Line | Weight | Usage |
|---|---|---|---|
| `type.display` | 40 / 44 | 700 | Hero number: elevation on the active hike screen, key stat on dashboard. |
| `type.h1` | 28 / 34 | 600 | Screen titles ("Logbook", "Peta Offline"). |
| `type.h2` | 22 / 28 | 600 | Card titles, section headers in settings. |
| `type.h3` | 18 / 24 | 600 | Sub-section titles, list card titles. |
| `type.body` | 15 / 22 | 400 | Default body copy. |
| `type.bodyStrong` | 15 / 22 | 600 | Emphasized body, button labels. |
| `type.label` | 13 / 18 | 500 | Field labels, chip text, tab labels. |
| `type.caption` | 12 / 16 | 400 | Timestamps, helper text, footnotes. |
| `type.metric` | 32 / 36 | 700 | Secondary stat numbers in rows of three. |
| `type.mono` | 13 / 20 | 500 | Coordinates and other fixed-width data. |

### Rules

- **Maximum two type sizes per row of stats.** Do not mix three metrics of different sizes.
- Numbers always carry their unit, set one step smaller and in `color.textSecondary`
  (e.g. `2.845` `m`).
- Never use all-caps for anything except 2–4 character status chips (`GPS`, `SOS`).
- Line length in body copy stays under ~60 characters; this is a phone, not a report.
- Minimum readable size on screen: 12sp. Nothing smaller, ever.

---

## 4. Spacing, radius, elevation

### Spacing scale (dp)

`space.1 = 4` · `space.2 = 8` · `space.3 = 12` · `space.4 = 16` · `space.5 = 24` · `space.6 = 32` · `space.7 = 48`

| Context | Value |
|---|---|
| Screen horizontal padding | 16 |
| Card inner padding | 16 |
| Gap between cards | 12 |
| Gap between sections | 24 |
| List row vertical padding | 14 |
| Bottom bar height (nav) | 64 (+ safe area) |
| Minimum touch target | 48 × 48 |

### Radius

| Element | Radius |
|---|---|
| Cards | 16 |
| Buttons, inputs, chips | 12 |
| Pills / status chips / SOS circle | fully rounded |
| Bottom sheet | 20 top corners only |
| Map pins | 12 (rounded square) or teardrop |

### Elevation

Flat by default. Cards use `color.surfaceRaised` + 1px `color.border`.
Only three things may float: the bottom sheet, the bottom action bar, and the SOS button.
Those use one soft shadow — `0 4px 16px rgba(0,0,0,0.10)` — nothing heavier.

---

## 5. Components

### 5.1 Primary button

Height 52, radius 12, fill `color.primary`, label `type.bodyStrong` in `color.textOnDark`.
Disabled: fill `#DAD5CB`, label `color.textDisabled`. Pressed: `color.primaryPressed`.
Full-width in forms and bottom action areas.

### 5.2 Secondary button

Same size, fill transparent, 1px border `color.border`, label `color.textPrimary`.

### 5.3 SOS button

Circular, 64dp minimum (80dp on the active-hike screen). Fill `color.accent`,
white icon (shield or exclamation), label under it `type.label` white: "SOS".
Requires **press-and-hold 3 seconds** — show a progress ring sweeping around the
button while held. Never fire on a single tap.

### 5.4 Destructive button

Fill `color.accent`, white label. Only in confirmation dialogs ("Hapus Data").
Always paired with a cancel action in `color.secondary`.

### 5.5 Card

Fill `color.surfaceRaised`, radius 16, 1px `color.border`, padding 16.
Optional header row: title `type.h3` left, trailing action icon or link right.

### 5.6 Stat block (used in threes)

Value `type.metric` (or `type.display` when it is the single hero number),
unit in `type.caption` `color.textSecondary`, label under it in `type.caption`.
Left-aligned, equal thirds, vertical dividers `color.divider` between them.

### 5.7 Status chip

Height 24, radius fully rounded, padding 8 horizontal, `type.label` 13/500.
Variants: `success` (soft green bg, green text), `warning` (soft amber), `neutral`
(soft gray), `danger` (soft orange). Preceded by a 6dp dot of the matching solid color.

### 5.8 Input field

Height 48, radius 12, fill `color.surfaceRaised`, 1px `color.border`, padding 12 horizontal.
Placeholder `color.textDisabled`. Focused: border 2px `color.primary`.
Error: border `color.error` + helper text in `color.error` under the field.
Label sits above the field in `type.label` `color.textSecondary`.

### 5.9 List row

Height 56 minimum, 14 vertical padding, leading 24dp icon or 40dp avatar circle,
title `type.bodyStrong`, secondary line `type.caption` `color.textSecondary`,
optional trailing value + chevron. Dividers `color.divider`, inset 16 from left.

### 5.10 Bottom navigation

Height 64, background `color.surfaceRaised`, 1px top border `color.border`.
**Exactly 5 items:** Dashboard · Peta · Pendakian · Logbook · Pengaturan.
Icon 24dp above a `type.label` 11–13 label. Active: icon + label `color.primary`
with a 3dp `color.primary` indicator bar on top of the item. Inactive: `color.textSecondary`.
Hidden entirely on immersive screens (active hike, emergency message preview).

### 5.11 Map overlay bar

Floating bar over the map: fill `color.mapOverlay`, radius 12, height 44,
text `color.textOnDark`, padding 12 horizontal. Used for GPS status, timer, battery.

### 5.12 Bottom sheet

Radius 20 top corners, fill `color.surfaceRaised`, drag handle 40×4 `color.border`
centered 8 below the top edge. Max height 70% of screen.

### 5.13 Empty / offline state

Centered icon 48dp in `color.textDisabled`, title `type.h3`, one sentence in
`type.body` `color.textSecondary`, optional secondary button. Never show a red error
for a missing cache — offline is expected, not a failure.

### 5.14 Emergency screen (Layar Darurat)

The screen opened by SOS. It is a **full-screen, full-bleed** view — no bottom
navigation, no cards floating on a light background.

- Background: `color.dangerDeep` `#8C2F2F` with `color.textOnDark` text.
- Top: "POSISI TERAKHIR" in `type.label` at 70% opacity.
- Hero: coordinates in `type.display` (40/700) tabular figures, two lines
  (latitude, then longitude) in decimal degrees to 4 decimals, e.g. `-6.7872` / `106.9836`.
- Under it, a row of three values in `type.metric`: elevation `2.845 m`,
  accuracy `±8 m`, time `14:22 WIB`. If the position is older than 2 minutes,
  add a line in amber: "Posisi disimpan 7 menit lalu".
- Below: "Data medis" block — name, blood type, allergies/conditions, plain and large.
- Two primary actions, each ≥ 56dp tall, stacked full-width:
  "Kirim SMS" (white fill, dark text) and "Hubungi Kontak" (outlined white).
  A third, quieter row of text actions: "Salin Koordinat", "Panduan P3K".
- Emergency numbers 112 and Basarnas 115 listed as tappable rows at the bottom.
- Every action must be a single tap. No search, no menus, no typing required.

### 5.15 P3K category tile

Used on the first-aid index. Grid of 2 columns × 4 rows, gap 12.
Each tile: 96dp tall, radius 16, `color.surfaceRaised`, centered icon 32dp in
`color.primary` above a label in `type.label` (13/500, up to 2 lines, centered).
Whole tile is the touch target (never smaller than 48dp in any dimension).
Icons must be literal and unambiguous (thermometer for hypothermia, bone for fracture,
water-drop for dehydration). Never rely on icon alone — the label is always present.

### 5.16 P3K step view (mode langkah demi langkah)

One instruction per screen, designed to be read by a panicking person at night.

- Top: thin progress bar (segment count = number of steps).
- Body: the instruction in **28–32px SemiBold**, max 3 short lines, centered vertically.
- Below it: optional secondary note in `type.body` at 80% opacity.
- Bottom: two large buttons — "Langkah Berikutnya" (primary, full width, 56dp) and
  a text action "Selesai". A back chevron sits top-left.
- Dark theme is the **default** in this view.
- A persistent small row at the bottom: "SOS" (orange text button) and "Data Medis".

### 5.17 Check-in card

Used on the dashboard and inside the active hike sheet.

- States: `aktif` (green dot), `terlewat` (amber, then red after tolerance), `terkonfirmasi` (gray, checkmark).
- Content: "Perkiraan tiba 16:30" + "Tersisa 1 jam 12 mnt" in `type.metric`.
- When overdue, the card turns into an alert: fill `color.accentSoft`, 2px border
  `color.accent`, title "Batas waktu terlewati", body one sentence.
- Primary action "Saya aman" — full-width, 56dp, `color.primary`.
  It must be the easiest thing on the screen to hit.
- Secondary text action under it: "Ingatkan 30 menit lagi".

### 5.18 Backtrack guidance strip

A slim strip that replaces the "next waypoint" strip while backtrack is active.

- Icon: rotated arrow (heading-relative), 32dp, `color.primary`; turns
  `color.error` when off-track.
- Text in `type.bodyStrong`: "12 m ke titik sebelumnya · 1,8 km ke basecamp".
- Off-track state: the strip background becomes `color.accentSoft`, the arrow turns
  red, and the text becomes "Anda menyimpang 34 m dari jejak. Titik terdekat 22 m di kiri."
- Direction wording is always relative ("di kiri", "di depan"), never a compass bearing alone.
- Deviation warning pairs colour **with** an icon and **with** haptic feedback.

---

## 6. Layout patterns

### 6.1 Standard screen

```
Status bar (24)
├ 16 top padding
Header: title type.h1 (left) + trailing icon actions
├ 16
[ content: cards, gap 12 ]
├ 16
Bottom navigation (64)
```

Content scrolls inside the area between header and nav. Header stays fixed.

### 6.2 Immersive screen (active hike)

Full-bleed map. Floating overlay bar at top (status, timer, battery).
Bottom sheet with stats anchored to the bottom, above the action row.
Action row: four small secondary buttons on the left (Tandai, Jejak Balik, Jeda, Selesai),
SOS circle on the right. No bottom navigation.
When backtrack is active, the "next waypoint" strip is replaced by the backtrack
guidance strip (5.18) and the blue backtrack line appears on the map.

### 6.3 Form screen (setup, add waypoint, add contact)

Header with back arrow + step indicator if part of a flow.
Fields stacked with `space.4` gaps, label above field.
Primary button pinned to the bottom safe area, full width.
Helper text under every non-obvious field.

### 6.4 Setup flow

Progress shown as "Langkah 2 dari 4" plus a 4-segment bar (filled = done).
Steps: Profil → PIN → Kontak Darurat → Unduh Peta (opsional).
Each step persists on "Lanjut"; closing the app resumes at the last saved step.

---

## 7. Content and copy rules

- **Language: Indonesian, informal-professional.** "Anda" is acceptable; avoid "kamu". Buttons are verbs: "Unduh Peta", "Mulai Pendakian", "Simpan", "Hapus".
- Keep helper text to one line where possible; two lines maximum.
- Always show units: `2.845 m`, `9,7 km`, `8 jam 12 mnt`, `14°C` (Indonesian decimal comma).
- Format dates as `12 Nov 2026`; times as `14:22 WIB`.
- Cache freshness is always visible: "Diperbarui 2 jam lalu", with a warning style when older than 6 hours.
- Offline is normal, not an error. Chips say "Offline" in neutral gray, never red.
- Confirmations are plain: "Hapus catatan ini? Data yang dihapus tidak bisa dikembalikan."
- Warnings about missing safety data always explain the consequence:
  "Tanpa kontak darurat, tombol SOS tidak dapat mengirim pesan."

### Emergency copy rules (non-negotiable)

- Emergency text is **short, calm, imperative**. No exclamation marks, no emoji, no humour.
- Coordinates always in decimal degrees with 4 decimals, always two lines when large
  (`-6.7872` / `106.9836`), always paired with accuracy and the age of the position.
- Never show a coordinate without its timestamp. A stale position misrepresented as
  current can send a rescue team to the wrong place.
- When there is no valid position at all, say so plainly: "Koordinat belum tersedia" —
  never leave the field blank and never invent a value.
- P3K steps are one sentence, one action, starting with a verb:
  "Pindahkan korban ke tempat kering dan terlindung angin."
- Every P3K guide page carries the disclaimer in `type.caption`:
  "Panduan ini hanya untuk penanganan awal, bukan pengganti tenaga medis."
- SMS draft is never sent automatically. The button says "Buka SMS", not "Kirim".

### Key strings (use verbatim)

| Purpose | Text |
|---|---|
| Start hike | Mulai Pendakian |
| Pause | Jeda |
| Finish | Selesai |
| Mark point | Tandai |
| SOS hold | Tahan 3 dtk |
| Download map | Unduh Peta |
| Map not downloaded | Peta offline belum diunduh |
| Stale weather | Cache cuaca perlu diperbarui |
| Next waypoint | Berikutnya |
| Offline | Offline |
| Searching for GPS | Mencari sinyal GPS |
| Save | Simpan |
| Cancel | Batal |
| Delete trip | Hapus Pendakian |
| Backtrack toggle | Jejak Balik |
| Backtrack on | Jejak balik aktif |
| To basecamp | ke basecamp |
| Off track | Anda menyimpang |
| First aid | Panduan P3K |
| Emergency screen title | POSISI TERAKHIR |
| Confirm safety | Saya aman |
| Snooze reminder | Ingatkan 30 menit lagi |
| Check-in overdue | Batas waktu terlewati |
| Send SMS | Kirim SMS |
| Call contact | Hubungi Kontak |
| Copy coordinates | Salin Koordinat |
| Condition options | Tersesat · Cedera · Butuh evakuasi |
| Stale position | Posisi disimpan … menit lalu |
| No position yet | Koordinat belum tersedia |
| Guide disclaimer | Panduan ini hanya untuk penanganan awal, bukan pengganti tenaga medis. |

---

## 8. Accessibility and field conditions

- Minimum text contrast 4.5:1 against its surface in both themes.
- Primary actions sit in the lower half of the screen, within thumb reach.
- Touch targets never smaller than 48×48, with at least 8dp between adjacent targets.
- Dark theme exists for pre-dawn use and battery saving; it must not glow — keep
  large white fills off dark screens.
- Everything important must be legible at 100% brightness in direct sunlight:
  prefer solid dark text on light surfaces over light text on mid-tones.
- Never rely on color alone: pair state colors with an icon or a short label.
- Numeric data uses tabular figures so values do not shift while updating.

---

## 9. Screens in scope

| # | Screen | Notes |
|---|---|---|
| 0 | Setup awal (4 langkah) | Sekali pakai. Profil → PIN → Kontak darurat → Unduh peta (opsional). |
| — | Kunci PIN | Muncul saat app dibuka. Keypad besar di bawah. |
| 1 | Dashboard / Pusat Kendali | Status GPS, cuaca cache, grafik elevasi, tombol Mulai Pendakian + **Panduan P3K** + SOS, kartu check-in. |
| 2 | Jalur & Peta Offline | Pilih gunung/jalur, unduh tile, daftar waypoint, checklist. |
| 3 | Pendakian Aktif | Peta penuh layar, statistik, tandai pos, **Jejak Balik**, SOS tekan-tahan. |
| 4 | Logbook | Riwayat, statistik kumulatif, filter, detail jejak. |
| 5 | Pengaturan | Profil, kontak darurat, PIN, tema, interval, backup/restore, ekspor. |
| 6 | Pratinjau Pesan Darurat | Template SMS/WA berkoordinat + pilihan kondisi (tersesat/cedera/evakuasi) + SMS siap kirim. |
| 7 | **Panduan P3K Offline** | Index kategori berikon besar, pencarian gejala, detail (gejala → langkah bernomor → larangan → kapan evakuasi), mode langkah demi langkah. |
| 8 | **Layar Darurat** | Full-screen koordinat besar + salin, data medis, kirim SMS, kontak darurat, nomor 112/115. |
| 9 | **Jejak Balik & Check-in** | Peta dengan garis backtrack, panah arah, jarak, peringatan menyimpang, status check-in + "Saya aman". |

### Tab mapping (5 tabs, hard rule)

| Tab | Contains |
|---|---|
| Dashboard | Dashboard (1), Check-in card |
| Peta | Jalur & Peta Offline (2) |
| Pendakian | Pendakian Aktif (3), backtrack strip (5.18) |
| Logbook | Logbook (4) |
| Pengaturan | Pengaturan (5), Panduan P3K entry, kontak darurat |

**Emergency access rule:** Panduan P3K (7) and Layar Darurat (8) are reachable from the
Dashboard quick actions and from the active-hike SOS — never more than 2 taps away,
never behind a menu. They are **not** tabs.

---

## 10. Do not

- Do not add navigation items beyond the five listed.
- Do not use orange for anything except SOS, destructive actions, and the recorded track.
- Do not add gradients, glassmorphism, big illustrations, stock photos, or mascots.
- Do not use English for UI copy (component names inside code are fine).
- Do not make cards float with heavy shadows or nest cards inside cards.
- Do not shrink text below 12sp or touch targets below 48dp to fit more content.
- Do not hide cache timestamps or offline status to make a screen look cleaner.
- Do not place the SOS button where a thumb could hit it while scrolling —
  it lives in a fixed corner, never inside a scrolling list.
- Do not use the orange accent for the emergency screen background — that is deep red
  `#8C2F2F`. Orange is the button; red is the screen.
- Do not put P3K, the emergency screen, or the call-contact action behind a menu item,
  a tab, or a scroll. Two taps maximum, always.
- Do not use calming pastel or decorative illustration on any emergency-path screen.
- Do not show coordinates without an accuracy value and a position timestamp.
- Do not word backtrack guidance as a compass bearing alone — always relative direction
  plus distance ("22 m di kiri").
- Do not present the P3K content as medical advice or add any diagnosis wording.
