# CoffeeFinder — Assets & Resources Inventory

Daftar inventaris aset visual dan format yang tersedia pada proyek CoffeeFinder.

---

## 1. Exported Custom Assets (Available in Repository)
Aset vektor beresolusi tajam (`SVG`) berikut telah diekspor dan tersedia langsung di folder `frontend-coffee/public/assets/`:

| Nama File Aset | Path di Repository | Fungsi | Format |
| :--- | :--- | :--- | :--- |
| `logo-coffeefinder.svg` | `frontend-coffee/public/assets/logo-coffeefinder.svg` | Identitas brand CoffeeFinder | SVG |
| `marker-cafe.svg` | `frontend-coffee/public/assets/marker-cafe.svg` | Penanda pin lokasi kedai kopi default | SVG |
| `marker-cafe-active.svg` | `frontend-coffee/public/assets/marker-cafe-active.svg` | Penanda pin lokasi kedai kopi terpilih (highlight) | SVG |
| `icon-search.svg` | `frontend-coffee/public/assets/icon-search.svg` | Ikon pencarian nama/wilayah | SVG |
| `icon-direction.svg` | `frontend-coffee/public/assets/icon-direction.svg` | Ikon petunjuk arah rute | SVG |

---

## 2. Icon Library (Lucide React)
Aplikasi menggunakan ikon vektor berbasis SVG melalui paket `lucide-react`. Seluruh ikon bersifat scalable, crisp pada resolusi tinggi (Retina / @2x), dan diberi atribut `aria-hidden="true"` untuk aksesibilitas.

| Icon Identifier | Representasi Fitur | Ukuran Dasar (px) | Format |
| :--- | :--- | :--- | :--- |
| `Coffee` | Brand Logo & Rekomendasi Kafe | 24x24 / 28x28 | Vector SVG |
| `Sparkles` | AI Smart Search (Google Gemini) | 16x16 / 20x20 | Vector SVG |
| `Search` | Pencarian Teks Nama / Wilayah | 16x16 | Vector SVG |
| `SlidersHorizontal` | Panel Filter & Fasilitas | 16x16 | Vector SVG |
| `Scale` | Komparasi Kedai Kopi (US6) | 16x16 / 20x20 | Vector SVG |
| `MapPin` | Lokasi Alamat & Pin Peta | 16x16 | Vector SVG |
| `Navigation` | Jarak Terdekat (km) dari GPS | 14x14 / 16x16 | Vector SVG |
| `Star` | Rating Bintang Ulasan | 16x16 | Vector SVG |
| `Wifi` | Fasilitas Wi-Fi Cepat | 16x16 | Vector SVG |
| `Zap` | Fasilitas Stopkontak Listrik | 16x16 | Vector SVG |
| `Wind` | Fasilitas AC / Ruangan Sejuk | 16x16 | Vector SVG |
| `Cigarette` | Fasilitas Smoking Room | 16x16 | Vector SVG |
| `Info` | Tombol Lihat Detail Kedai (US7) | 16x16 | Vector SVG |
| `ExternalLink` | Tombol Rute Google Maps | 16x16 | Vector SVG |
| `RotateCcw` / `Trash2` | Reset Filter / Bersihkan Komparasi | 16x16 | Vector SVG |

---

## 2. Map Marker Assets
Peta interaktif Leaflet OpenStreetMap menggunakan pin marker resolusi tinggi (@2x):

1. **User Location Marker**:
   - Sumber: Pin ikon siluet GPS (`https://cdn-icons-png.flaticon.com/512/149/149071.png`)
   - Ukuran: 36x36 px
2. **Normal Coffee Shop Marker**:
   - Sumber: Leaflet color marker orange (`marker-icon-2x-orange.png`)
   - Ukuran: 25x41 px (Retina Crisp)
3. **Active / Highlighted Coffee Shop Marker**:
   - Sumber: Leaflet color marker red (`marker-icon-2x-red.png`)
   - Ukuran: 32x50 px (Ukuran lebih besar dan warna kontras untuk menandai kafe yang sedang dipilih)

---

## 3. High-Resolution Photographic Fallbacks (Unsplash)
Jika tautan gambar kafe pada database tidak tersedia atau mengalami kendala, sistem secara cerdas menggunakan koleksi foto kafe beresolusi tinggi (@2x) dari Unsplash dengan rasio aspek 16:9 yang dioptimasi untuk web:
- `photo-1501339847302-ac426a4a7cbb`: Interior kafe hangat & meja kayu WFC
- `photo-1495474472287-4d71bcdd2085`: Barista espresso & cangkir kopi
- `photo-1554118811-1e0d58224f24`: Ruang kafe modern minimalis dengan colokan
- `photo-1559925393-8be0ec4767c8`: Area duduk santai & pencahayaan hangat
- `photo-1521017432531-fbd92d768814`: Meja kerja komunal nyaman untuk belajar
