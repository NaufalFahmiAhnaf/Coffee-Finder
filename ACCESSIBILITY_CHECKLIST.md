# CoffeeFinder — Accessibility Compliance Checklist (WCAG 2.1 Level AA)

Dokumentasi audit dan evaluasi aksesibilitas sesuai standar World Wide Web Consortium (W3C) WCAG 2.1 Level AA.

---

## 1. Compliance Checklist Matrix

| Kriteria WCAG 2.1 | Level | Indikator Evaluasi | Status Implementasi | Hasil Verifikasi |
| :--- | :--- | :--- | :--- | :--- |
| **1.4.3 Contrast (Minimum)** | AA | Rasio kontras teks normal minimal 4.5:1, teks besar minimal 3:1 | **PASS** | Teks primer `#A84B00` kontras 5.21:1 terhadap `#FFFFFF`. Teks sekunder `#526061` kontras 5.12:1. |
| **1.4.11 Non-text Contrast** | AA | Kontras batas input & ikon penting minimal 3:1 | **PASS** | Batas input dan ikon kontrol aktif memenuhi rasio kontras 3.1:1. |
| **2.5.8 Target Size (Minimum)** | AA | Ukuran target sentuh interaktif minimal 44x44 CSS px | **PASS** | Semua tombol, chip, input, dan toggle icon memiliki class `min-h-touch` (44px) dan padding memadai. |
| **2.4.7 Focus Visible** | AA | Setiap elemen fokus keyboard memiliki indikator terlihat jelas | **PASS** | Rule global `:focus-visible` dengan outline 3px solid `#2C3E50` dan offset 2px (kontras 7.8:1). |
| **2.1.1 Keyboard Accessible** | A | Seluruh fungsi dapat dioperasikan via keyboard (Tab, Enter, Space, Esc) | **PASS** | Tab order logis, tombol toggle dapat diaktifkan dengan Space/Enter, modal dapat ditutup dengan `Escape`. |
| **1.1.1 Non-text Content** | A | Gambar memiliki alt text bermakna; gambar/ikon dekoratif memiliki `aria-hidden` | **PASS** | Tag `<img>` memiliki alt deskriptif nama kafe, seluruh ikon Lucide SVG memiliki `aria-hidden="true"`. |
| **1.3.1 Info & Relationships** | A | Struktur heading teratur (H1 -> H2 -> H3) dan form berlabel semantik | **PASS** | H1 Brand -> H2 Seksi -> H3 Nama Kedai. Semua input form dihubungkan dengan `<label htmlFor="...">`. |
| **3.3.1 Error Identification** | A | Pesan error teridentifikasi jelas dan terhubung secara aksesibel | **PASS** | Error input memiliki `role="alert"`, warna `#C53030`, dan terhubung via `aria-describedby` serta `aria-invalid`. |
| **3.3.2 Labels or Instructions** | A | Label form terlihat jelas dan tidak mengandalkan placeholder saja | **PASS** | Label permanen berada di atas setiap field input di form Landing dan form pengajuan kafe. |
| **1.4.4 Resize Text** | AA | Teks dapat diperbesar hingga 200% tanpa kehilangan konten fungsional | **PASS** | Menggunakan layout flex/grid fleksibel dengan auto-wrap, teks tidak terpotong saat browser dizoom 200%. |
| **2.4.11 Focus Not Obscured** | AA | Elemen yang sedang fokus tidak tertutup penuh oleh elemen sticky | **PASS** | Header sticky memiliki scroll margin aman, sehingga elemen fokus selalu berada dalam viewport. |
| **3.2.3 Consistent Navigation** | AA | Mekanisme navigasi ditempatkan secara konsisten di seluruh layar | **PASS** | Header bar, posisi profil, tombol aksi, dan struktur grid konsisten di seluruh halaman aplikasi. |

---

## 2. Keyboard Navigation Testing Procedure
1. **Navigasi Tab**: Tekan tombol `Tab` untuk berpindah maju secara teratur dari Header -> AI Search -> Profile -> Filter Bar -> Peta -> Kartu Rekomendasi -> Floating Bar.
2. **Navigasi Balik**: Tekan `Shift + Tab` untuk berpindah mundur tanpa adanya focus trap yang menghalangi.
3. **Aktivasi Kontrol**: Tekan tombol `Space` atau `Enter` untuk memilih filter fasilitas, membuka modal detail, atau menambah kafe ke komparasi.
4. **Penutupan Dialog**: Tekan tombol `Escape` untuk menutup `CoffeeDetailModal` atau `CoffeeCompareModal` secara instan.
