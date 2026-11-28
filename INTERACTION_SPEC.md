# CoffeeFinder — Interaction & Navigation Specification

Dokumentasi alur pengguna (User Flow) dan spesifikasi interaksi sistem.

---

## 1. Streamlined User Flow (Happy Path)

```mermaid
flowchart TD
    A[Buka Web / Landing Page] --> B[Input Nama & Izin Lokasi GPS]
    B --> C[Dashboard Rekomendasi]
    C --> D{Cari Kedai Kopi}
    D -->|Cari Teks / Wilayah| E[Input Keyword & Filter Bar]
    D -->|Pencarian Cerdas AI| F[Prompt AI: misal 'wifi dan colokan under 30k']
    D -->|Eksplorasi Peta| G[Klik Marker Pin Peta Leaflet]
    E --> H[Grid Hasil Rekomendasi Terfilter]
    F --> H
    G --> H
    H --> I[Klik Kartu Kafe -> Buka Modal Detail Lengkap]
    H --> J[Klik 'Bandingkan' pada 2-3 Kafe]
    J --> K[Bilah Mengambang Muncul -> Klik 'Bandingkan Sekarang']
    K --> L[Modal Tabel Matriks Perbandingan]
    I --> M[Tentukan Pilihan & Klik 'Buka Rute di Google Maps']
    L --> M
```

---

## 2. Interaction Specifications per Feature

### A. Sinkronisasi Peta Dua Arah (2-Way Sync)
- **Aksi 1 (Kartu -> Peta)**: Ketika pengguna mengklik kartu kafe pada grid:
  - State `activeMapShopId` diset ke ID kafe tersebut.
  - Peta Leaflet otomatis melakukan `flyTo([latitude, longitude], 15)` dengan animasi halus durasi 1.2 detik.
  - Pin marker kafe berubah menjadi warna merah/aktif (`activeCafeIcon`).
  - Popup info di atas pin marker otomatis terbuka.
- **Aksi 2 (Peta -> Kartu)**: Ketika pengguna mengklik pin marker pada peta:
  - Kartu kafe yang bersangkutan di grid daftar mendapatkan efek sorotan border primer dan cincin visual `ring-4 ring-primary/20`.

### B. Komparasi Kedai Kopi (US6)
- **Add to Compare**:
  - Klik tombol "Bandingkan" pada kartu menambahkan objek kedai ke state `comparedShops`.
  - Bilah floating bar otomatis muncul di bagian bawah layar dengan animasi spring.
  - Jika pengguna mencoba menambahkan lebih dari 3 kedai, sistem menampilkan `toast.warning("Maksimal 3 kedai kopi...")`.
- **Compare Now**:
  - Tombol "Bandingkan Sekarang" dinonaktifkan jika pilihan < 2 kedai.
  - Saat ditekan, modal perbandingan terbuka menampilkan tabel komparasi berdampingan: Foto, Nama, Rating, Budget, Jarak, 5 Fasilitas, dan Kesesuaian Suasana.
- **Remove & Reset**:
  - Pengguna dapat menghapus kedai per item atau menekan tombol "Reset Semua" untuk mengosongkan daftar.

### C. Detail Kedai Kopi (US7)
- **Buka Detail**:
  - Klik "Lihat Detail" pada kartu atau klik tombol "Detail" di popup pin peta membuka modal komprehensif.
  - Konteks pencarian dan filter di latar belakang tetap utuh (tidak hilang saat modal ditutup).
- **Tutup Modal**:
  - Dapat ditutup dengan: Klik tombol 'X', klik backdrop gelap di luar modal, atau tekan tombol keyboard `Escape`.
