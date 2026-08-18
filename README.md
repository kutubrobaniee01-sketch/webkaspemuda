# Kas Pemuda Desa

Aplikasi pencatatan pemasukan dan pengeluaran kas berbasis Supabase. Dashboard, transaksi, laporan, login bendahara, dan foto nota menggunakan database serta layanan cloud Supabase.

## Menjalankan secara lokal

1. Isi `src/supabase-config.js` menggunakan Project URL dan anon public key Supabase Anda.
2. Jalankan skrip `supabase/schema.sql` lewat **Supabase Dashboard → SQL Editor**.
3. Buat akun login bendahara lewat **Authentication → Users → Add user**.
4. Buka `index.html` melalui server lokal sederhana, misalnya ekstensi Live Server di VS Code.

## Struktur Supabase

- `transactions`: data pemasukan dan pengeluaran.
- `receipts`: bucket publik untuk foto bukti transaksi.
- Supabase Auth: akun bendahara; hanya pengguna login yang dapat menambah, mengubah, atau menghapus transaksi.

Kebijakan Row Level Security pada `supabase/schema.sql` membuat anggota dapat membaca data, sementara operasi perubahan hanya tersedia bagi pengguna yang sudah login.

Saldo dihitung dengan rumus `total pemasukan - total pengeluaran`; sehingga selalu diperbarui ketika transaksi berubah.

## Publikasi online dengan Netlify

1. Buat proyek di [Supabase](https://supabase.com/dashboard), lalu jalankan `supabase/schema.sql` melalui **SQL Editor**.
2. Di **Authentication → Users**, buat akun bendahara (email dan password). Pastikan provider Email aktif.
3. Salin **Project URL** dan **anon/public key** dari **Project Settings → API** ke `src/supabase-config.js`.
4. Uji dengan server lokal, misalnya `python3 -m http.server 5500`, lalu buka `http://localhost:5500`.
5. Login ke [Netlify Drop](https://app.netlify.com/drop) dan unggah folder proyek ini. Netlify memberikan URL berakhiran `netlify.app`.
6. Di **Supabase → Authentication → URL Configuration**, isi **Site URL** dengan URL Netlify tersebut. Tambahkan URL itu juga ke **Redirect URLs**, serta `http://localhost:5500/**` untuk pengujian lokal.

Jangan pernah memakai `service_role key` pada frontend. Gunakan hanya anon/public key.
