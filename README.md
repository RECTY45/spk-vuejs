# SPK SAW Frontend - Vue 3 Dashboard

Sisi frontend (user interface) untuk aplikasi **Sistem Penunjangan Keputusan Pencarian Bank Sampah dan Layanan Penjemputan Sampah Berbasis Mobile di Kota Makassar dengan Fitur Reward dan Bonus Driver Menggunakan Metode SAW**.

## Tech Stack
- **Framework**: Vue 3 (Composition API)
- **Bundler**: Vite
- **CSS Utility**: Tailwind CSS
- **State Management**: Pinia (Centralized data store)
- **HTTP Client**: Axios (API requests)
- **Icons**: Lucide Icons (lucide-vue-next)

---

## Fitur & Desain Halaman

Desain aplikasi menggunakan tema **Light Blue Glassmorphism UI** (background `#F8FAFC`, primary color `#2563EB`, card semi-transparan `bg-white/70` dengan efek `backdrop-blur`).

### 1. Halaman Login (Glassmorphic)
- Halaman login penuh (tanpa sidebar) yang dilengkapi efek blur lingkaran warna dinamis di background.
- Validasi masukan email & password menggunakan **Warning Modal Popup** elegan ketika otentikasi gagal.
- Proteksi navigasi (Router Guards) yang mencegah akses ke halaman dalam sebelum berhasil masuk.

### 2. Header Navbar Dinamis
- **Sisi Kiri**: Menampilkan penunjuk hari, tanggal, dan jam secara real-time terformat bahasa Indonesia.
- **Sisi Kanan**: Profil drop-down yang menampilkan nama (`Fery Dev`), role (`developer`), avatar rounded-square (`rounded-xl`), dan menu **Keluar** (Logout).

### 3. Dashboard Utama
- Berisi judul proyek besar, statistik ringkasan, dan pintasan tindakan kelola kriteria, penilaian, dan perhitungan.

### 4. Kelola Kriteria (CRUD)
- Formulir modal untuk menambah, menyunting, dan menghapus kriteria C1 s.d C12.
- Bar kalkulasi otomatis akumulasi total bobot (%) yang memberi peringatan jika total bobot belum ideal 100%.

### 5. Kelola Alternatif (CRUD)
- Formulir modal untuk mengelola judul-judul proposal/sistem alternatif A1 s.d A10.

### 6. Matriks Penilaian
- Antarmuka pengisian cepat mirip spreadsheet dengan baris alternatif dan kolom kriteria.
- Validasi input range 1-100 (misalnya cell akan ditandai warna merah jika tidak valid) dan tombol simpan batch ke backend.

### 7. Perhitungan SAW (Step-by-step)
- Tab visual untuk melihat langkah detail algoritma SAW:
  1. Matriks Awal (Keputusan)
  2. Matriks Normalisasi (R)
  3. Bobot Kriteria (W)
  4. Perhitungan Preferensi & Ranking (disertai deret rumus perkalian)

### 8. Peringkat (Leaderboard)
- Visualisasi podium emas, perak, dan perunggu (Juara 1, 2, 3) diikuti oleh tabel detail urutan skor akhir SAW.

### 9. Profil Kelompok
- Menampilkan kartu profil anggota kelompok (Kelompok 4 - Kelas SI-602) beserta dukungan unggah foto instan.

---

## Cara Instalasi & Menjalankan

1. Pastikan sisi backend server sudah berjalan di port 3000.
2. Instal dependencies proyek:
   ```bash
   npm install
   ```
3. Jalankan server lokal development:
   ```bash
   npm run dev
   ```
4. Buka peramban (browser) di alamat `http://localhost:5173/`.
