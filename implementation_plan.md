# Menambahkan Halaman Admin & Konten Dinamis

Saat ini website `webprofil_ads` menggunakan konten statis yang ditulis langsung di dalam kode HTML/React. Untuk membuat halaman admin agar Anda bisa mengubah teks dan gambar tanpa menyentuh kode, kita perlu melakukan beberapa perubahan arsitektur yang cukup besar.

## Perubahan yang Dibutuhkan

1. **Sistem Routing (Navigasi):**
   Kita perlu memisahkan halaman publik (website utama) dan halaman admin. Kita akan menggunakan `react-router-dom` untuk membuat rute `/` (publik) dan `/admin` (dasbor admin).

2. **Database & Backend:**
   Agar data yang diubah oleh admin bisa tersimpan dan ditampilkan di website, kita membutuhkan database. Saya merekomendasikan menggunakan **Firebase** (Firestore & Firebase Auth) atau **Supabase**. Keduanya gratis dan sangat cocok untuk aplikasi React seperti ini.

3. **Sistem Autentikasi (Login):**
   Halaman `/admin` harus dilindungi dengan sistem login agar hanya Anda yang bisa mengubah konten.

4. **Integrasi Data ke Komponen:**
   Komponen seperti `Hero`, `AboutSection`, dll., yang saat ini teksnya *hardcoded* (ditulis langsung), akan diubah agar mengambil data dari database.

## Open Questions

> [!IMPORTANT]
> **Pilihan Database / Backend**
> Apakah Anda sudah memiliki preferensi backend (misalnya **Firebase** atau **Supabase**)? Jika belum, saya merekomendasikan **Firebase** karena dokumentasinya sangat lengkap dan mudah diintegrasikan untuk kebutuhan autentikasi dan database sederhana. Apakah Anda setuju menggunakan Firebase?

## Proposed Changes

### 1. Instalasi Dependensi Baru
Kita akan menginstal beberapa library pendukung:
- `react-router-dom` (untuk routing)
- `firebase` (jika menggunakan Firebase)
- `lucide-react` (untuk ikon di dashboard admin, jika belum lengkap)

### 2. Setup Routing (App.tsx)
#### [MODIFY] [App.tsx](file:///d:/DOKUMEN/webprofil_ads/src/App.tsx)
Mengubah struktur `App.tsx` menjadi memiliki Router:
- `/` -> Menampilkan website utama (Landing Page).
- `/admin` -> Menampilkan dasbor admin (harus login terlebih dahulu).
- `/login` -> Halaman login untuk admin.

### 3. Pembuatan Komponen Admin
#### [NEW] `src/pages/AdminDashboard.tsx`
Halaman utama admin yang berisi form untuk mengubah teks (Judul Hero, Deskripsi About, dll) dan mengunggah gambar.
#### [NEW] `src/pages/Login.tsx`
Halaman form login.
#### [NEW] `src/components/Admin/ProtectedRoute.tsx`
Komponen untuk memastikan hanya admin yang sudah login yang bisa mengakses `/admin`.

### 4. Refaktor Komponen Publik
Komponen yang sudah ada (seperti `Hero.tsx`, `AboutSection.tsx`) akan diubah untuk menerima data secara dinamis dari database, bukan lagi menggunakan teks statis.

### 5. Keamanan Halaman Admin (3-Layer Security)
Untuk memastikan halaman admin aman dari akses tidak sah, kita akan mengimplementasikan 3 lapis keamanan menggunakan Firebase:
- **Firebase Authentication**: Mencegah akses masuk tanpa Email dan Password yang valid.
- **Protected Routes (Frontend)**: Komponen di React yang otomatis melempar pengguna kembali ke halaman utama jika mencoba mengakses URL `/admin` tanpa token login.
- **Firebase Security Rules (Database)**: Lapisan keamanan tertinggi di sisi backend. Aturan ini akan memblokir aktivitas baca/tulis dari siapa pun kecuali dari Akun Admin yang telah didaftarkan.

## Verification Plan

### Manual Verification
1. Menjalankan website secara lokal (`npm run dev`).
2. Mencoba login sebagai admin di halaman `/login`.
3. Mengubah teks "Hero Title" melalui dasbor admin.
4. Membuka halaman utama (`/`) dan memastikan teks tersebut langsung berubah sesuai yang diinputkan di admin.
