# CoffeeFinder — Component Catalog & State Matrix

Dokumentasi spesifikasi komponen reusable untuk developer handoff dan pembuatan komponen di Figma.

---

## 1. Button Component (`Button`)

### Variants
1. **Primary**: Latar `#A84B00`, teks `#FFFFFF`, border none, shadow `shadow-sm`.
2. **Secondary / Outline**: Latar `#FFFFFF`, border 1px `#A84B00`, teks `#A84B00`.
3. **Ghost / Subtle**: Latar transparan / `#F8F6F0`, teks `#2C3E50`, border 1px `#E2E8F0`.
4. **Destructive**: Latar `#FFF1F2`, teks `#C53030`, border 1px `#FECDD3`.

### Interactive States
- **Default**: Kontras 5.2:1, radius 12-16px, min-height 44px.
- **Hover**: Latar `#873C00` (untuk primary), transisi 200ms ease, translate-y (-1px).
- **Active / Pressed**: Skala 0.98, opacity 0.9.
- **Focus-Visible**: Outline 3px solid `#2C3E50`, offset 2px.
- **Disabled**: Latar `#E2E8F0`, teks `#94A3B8`, kursor `not-allowed`, opacity 0.6.
- **Loading**: Menampilkan spinner `Loader2` animate-spin, teks berubah menjadi "Memproses...".

---

## 2. Coffee Shop Card (`CoffeeCard`)

### Anatomy
- **Header Image**: Rasio aspek 16:9 (tinggi 192px), object-cover, lazy-loading dengan onError fallback.
- **Rating Chip**: Posisi absolute kanan atas, latar `#FFFFFF` 95% blur, bintang emas `#F59E0B`, teks nilai (1 decimal).
- **Compare Quick Button**: Posisi absolute kiri atas, tap target 44px, toggle icon Plus/Check.
- **Title (H3)**: Maksimal 1 baris (line-clamp-1), teks `#2C3E50`, hover `#A84B00`.
- **Address & Distance**: Ikon MapPin & Navigation, teks `#526061`, nilai jarak terhitung (1 desimal).
- **Budget Badge**: Background `#FFF5EB`, border `#FED7AA`, teks `#A84B00`, format mata uang Rupiah.
- **Facility Badges**: Row of icons (Wi-Fi, AC, Stopkontak, Outdoor, Smoking Room).
- **Footer Actions**: Tombol "Lihat Detail" (Outline) dan "Rute" (Dark Neutral).

---

## 3. Filter Bar (`FilterBar`)

### Anatomy
- **Search Input**: Input teks real-time dengan ikon Search dan tombol clear (X).
- **Facility Filter Pills**: Tombol toggle interaktif dengan `aria-pressed="true/false"`.
- **Max Budget Input**: Input angka kelipatan 5.000 dengan prefix "Rp".
- **Sort Dropdown**: Pilihan (Jarak Terdekat, Rating Tertinggi, Harga Termurah, Harga Termahal).
- **Counter & Reset**: Badge total tempat yang cocok + tombol "Reset Filter".

---

## 4. Modal Windows (`CoffeeDetailModal` & `CoffeeCompareModal`)

### Anatomy
- **Backdrop**: `#000000` dengan opacity 60% dan backdrop-blur 4px.
- **Surface**: Background `#FFFFFF`, radius 32px, max-height 90vh, scrollable body.
- **Close Button**: Circular button pojok kanan atas, tap target 44x44px.
- **Accessibility**: Mendukung tombol keyboard `Escape` untuk menutup, focus trap, `aria-modal="true"`.

---

## 5. Floating Comparison Bar (`CompareFloatingBar`)

### Anatomy
- **Container**: Fixed di bawah layar (z-index 40), backdrop blur, rounded 32px.
- **Item Pills**: Menampilkan maksimal 3 kafe terpilih dengan foto mikro dan tombol hapus individual.
- **CTA**: Tombol "Bandingkan Sekarang" aktif jika minimal 2 kedai dipilih.

---

## 6. State Handling Components

1. **`CardSkeleton`**: Tampilan shimmer card saat API sedang memuat data.
2. **`EmptyState`**: Tampilan informatif jika filter tidak menghasilkan kedai dengan tombol "Reset Semua Filter".
3. **`ErrorState`**: Tampilan peringatan dengan ikon AlertTriangle dan tombol "Coba Lagi (Retry)".
