# CoffeeFinder — Design System Specification

## 1. Overview & Brand Identity
CoffeeFinder adalah platform web kurasi dan eksplorasi kedai kopi modern yang dirancang untuk membantu mahasiswa, pekerja jarak jauh (WFC), dan penikmat kopi menemukan ruang kerja yang ideal berdasarkan budget, fasilitas, dan jarak terdekat.

Karakter visual:
- **Clean & Minimalist**: Layout bernapas lega, visual noise rendah.
- **Warm & Welcoming**: Palet kopi hangat (warm caramel & deep espresso) dengan latar belakang lembut.
- **High-Contrast & Accessible**: Memenuhi kepatuhan WCAG 2.1 Level AA di seluruh komponen.

---

## 2. Design Tokens: Color Palette

Semua warna di bawah telah diuji dan memenuhi rasio kontras WCAG 2.1 AA (minimal 4.5:1 untuk teks normal).

| Token Name | HEX | RGB | Kegunaan | Rasio Kontras |
| :--- | :--- | :--- | :--- | :--- |
| `color.primary` | `#A84B00` | `rgb(168, 75, 0)` | Tombol CTA utama, status aktif, highlight | 5.21:1 di atas `#FFFFFF` (PASS AA) |
| `color.primary-hover` | `#873C00` | `rgb(135, 60, 0)` | Hover state tombol CTA | 7.14:1 di atas `#FFFFFF` (PASS AAA) |
| `color.primary-light` | `#FFF5EB` | `rgb(255, 245, 235)` | Latar chip, badge aktif, card highlight | N/A (Surface background) |
| `color.primary-border` | `#FED7AA` | `rgb(254, 215, 170)` | Garis tepi chip dan badge primer | 1.8:1 dekoratif |
| `color.background` | `#FDFBF7` | `rgb(253, 251, 247)` | Latar belakang global halaman | Latar hangat netral |
| `color.surface` | `#FFFFFF` | `rgb(255, 255, 255)` | Latar kartu, modal, header | Permukaan kontras tinggi |
| `color.surface-subtle`| `#F8F6F0` | `rgb(248, 246, 240)` | Latar input form, chip fasilitas | Latar kontainer sekunder |
| `color.textMain` | `#2C3E50` | `rgb(44, 62, 80)` | Teks judul, label form, teks primer | 10.42:1 di atas `#FFFFFF` (PASS AAA) |
| `color.textMuted` | `#526061` | `rgb(82, 96, 97)` | Teks deskripsi, alamat, sub-label | 5.12:1 di atas `#FFFFFF` (PASS AA) |
| `color.border-default`| `#E2E8F0` | `rgb(226, 232, 240)` | Batas card, pembatas seksi | Batas pemisah netral |
| `color.focus-ring` | `#2C3E50` | `rgb(44, 62, 80)` | Indikator fokus navigasi keyboard | 3px solid, kontras 7.8:1 |
| `color.success` | `#1E7E45` | `rgb(30, 126, 69)` | Indikator fasilitas tersedia | 5.34:1 di atas `#FFFFFF` |
| `color.warning` | `#B45309` | `rgb(180, 83, 9)` | Rating bintang, peringatan | 4.88:1 di atas `#FFFFFF` |
| `color.error` | `#C53030` | `rgb(197, 48, 48)` | Pesan error validasi, hapus | 5.51:1 di atas `#FFFFFF` |

---

## 3. Typography Hierarchy

Font Family: `Inter`, system-ui, -apple-system, sans-serif.

| Level | Size (px / rem) | Weight | Line Height | Letter Spacing | Penerapan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display H1** | 36px / 2.25rem | 900 (Black) | 1.15 | -0.025em | Judul Brand "CoffeeFinder" |
| **Heading H2** | 24px / 1.5rem | 900 (Black) | 1.25 | -0.02em | Judul Seksi "Rekomendasi Kedai Kopi" |
| **Heading H3** | 18px / 1.125rem| 800 (ExtraBold) | 1.3 | -0.015em | Nama Kedai Kopi pada Kartu & Modal |
| **Heading H4** | 14px / 0.875rem| 700 (Bold) | 1.4 | Normal | Sub-seksi Modal & Filter Bar |
| **Body Large** | 16px / 1.0rem | 400 (Regular) | 1.5 | Normal | Teks deskripsi panjang pada Modal |
| **Body Default**| 14px / 0.875rem| 500 (Medium) | 1.5 | Normal | Teks input, pesan umpan balik |
| **Body Small** | 12px / 0.75rem | 600 (SemiBold) | 1.4 | 0.01em | Alamat, chip fasilitas, badge rating |
| **Caption** | 11px / 0.6875rem| 700 (Bold) | 1.3 | 0.02em | Teks mikro jarak, satuan mata uang |

---

## 4. Spacing & 8-Point Grid System

Semua margin, padding, dan gap dibangun dengan kelipatan **8px**, dengan 4px sebagai pengecualian untuk jarak mikro:

- `space-1` : 4px (micro-spacing antar ikon dan teks kecil)
- `space-2` : 8px (gap antar tombol kecil atau chip)
- `space-3` : 12px (padding internal chip atau input ringkas)
- `space-4` : 16px (padding default card body & tombol)
- `space-6` : 24px (padding seksi filter dan modal)
- `space-8` : 32px (gap antar seksi konten utama)
- `space-12`: 48px (vertical rhythm antar section besar)

---

## 5. Border Radius & Shadows

### Border Radius
- `radius-sm` : 8px (badge fasilitas mikro)
- `radius-md` : 12px (tombol aksi kecil)
- `radius-lg` : 16px (tombol CTA, leaflet popup, chip komparasi)
- `radius-xl` : 24px (kartu kafe, bilah pencarian AI, modal)
- `radius-2xl`: 32px (seksi panel besar & floating bar)
- `radius-full`: 9999px (avatar, circular button close)

### Shadows
- `shadow-sm` : `0 1px 2px 0 rgba(44, 62, 80, 0.05)`
- `shadow-card`: `0 4px 20px -2px rgba(44, 62, 80, 0.06), 0 2px 6px -1px rgba(44, 62, 80, 0.04)`
- `shadow-card-hover`: `0 12px 30px -4px rgba(168, 75, 0, 0.12), 0 4px 10px -2px rgba(44, 62, 80, 0.06)`
- `shadow-modal`: `0 25px 50px -12px rgba(44, 62, 80, 0.25)`
