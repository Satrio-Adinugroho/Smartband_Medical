---
name: skill-uiux
description: Rancang, implementasikan, dan audit UI/UX website dan aplikasi web. Gunakan untuk membuat atau memperbaiki halaman, dashboard, alur pengguna, hierarki visual, tipografi, sistem warna, komponen interaktif, design system, tata letak responsif desktop hingga mobile, serta aksesibilitas dan usability.
---

# UI/UX Web Profesional V2

## 1. Design brief

1. Identifikasi pengguna, konteks penggunaan, kebutuhan utama, dan informasi yang mereka perlukan untuk mengambil keputusan. Tinjau UI, alur, komponen, token, dan panduan merek yang sudah ada.
2. Catat fakta beserta sumbernya, asumsi yang dipakai, dan pertanyaan terbuka yang dapat mengubah keputusan desain. Gunakan data dan label yang realistis. Tandai skenario yang belum divalidasi dengan pengguna.
3. Petakan tugas utama mulai dari titik masuk, keputusan, dan aksi hingga hasil serta pemulihan jika gagal. Nyatakan tujuan dari sudut pandang pengguna dan tetapkan indikator keberhasilan yang bisa diamati. Contoh untuk dashboard perangkat adalah pengguna dapat mengetahui waktu sinkronisasi terakhir dari ringkasan perangkat.
4. Sebelum implementasi, turunkan kriteria penerimaan dari tujuan tersebut. Untuk setiap skenario yang relevan, catat kondisi awal, tindakan, dan hasil yang dapat diperiksa, termasuk keberhasilan, kegagalan, serta pemulihan. Pilih cakupan layar dan interaksi yang perlu diuji.

## 2. Visual direction

- Tentukan karakter visual berdasarkan produk, audiens, konten, dan panduan merek. Terjemahkan karakter itu menjadi keputusan tentang komposisi, tipografi, kepadatan, serta penggunaan warna. Untuk perubahan terbatas, pertahankan pola proyek yang masih mendukung tugas pengguna.
- Tetapkan titik fokus, lebar area baca, grid, dan perataan. Susun konten mengikuti keputusan pengguna. Gunakan judul, pengelompokan, dan jarak untuk memisahkan ringkasan dari detail. Tonjolkan aksi utama dan letakkan aksi sekunder di dekat konteksnya. Pastikan tujuan halaman, informasi utama, dan aksi berikutnya mudah ditemukan saat layar dipindai.
- Untuk halaman baru, bandingkan dua komposisi dengan konten yang sama. Gunakan pola proyek sebagai salah satu opsi jika sesuai. Nilai keterlihatan informasi dan aksi utama, keterbacaan, serta perilaku di layar sempit. Pilih susunan yang paling mendukung tugas pengguna dan catat alasan pemilihannya.
- Pilih bentuk penyajian sesuai konten. Gunakan kartu untuk unit yang perlu berdiri sendiri, tabel untuk perbandingan terstruktur, dan bagian terbuka untuk konten yang mengalir. Periksa pengulangan kartu, blok, atau penekanan visual. Pertahankan pola yang menyampaikan makna konsisten dan hapus ornamen, badge, atau pengantar yang tidak membantu pengguna.

### Dashboard dan visualisasi data

- Urutkan ringkasan, tren, dan rincian sesuai tugas pengguna. Pilih metrik yang membantu menentukan tindakan. Tampilkan satuan, rentang waktu, pembanding yang setara, serta waktu pembaruan jika kesegaran data memengaruhi keputusan.
- Gunakan grafik garis untuk tren waktu, grafik batang untuk perbandingan kategori, dan tabel untuk pencarian atau pembacaan nilai tepat. Mulai sumbu nilai grafik batang biasa dari nol dan tampilkan jeda saat data tren hilang. Beri label yang dapat dipahami tanpa tooltip dan sediakan ringkasan teks atau tabel yang dapat diakses untuk informasi penting.
- Letakkan filter dekat data yang dipengaruhinya, tampilkan cakupan dan nilai aktif, lalu sediakan cara mereset. Periksa bahwa setiap panel yang dipengaruhi memakai cakupan yang sesuai. Pertahankan konteks saat pengguna membuka rincian dan kembali. Bedakan nilai nol, data yang belum tersedia, hasil filter kosong, data kedaluwarsa, dan kegagalan memuat data.

## 3. Design system

- Tetapkan token tipografi untuk judul, isi, label, dan angka. Untuk tiap peran, tentukan keluarga huruf, ukuran, bobot, serta tinggi baris yang dapat digunakan kembali. Kendalikan panjang baris lewat lebar area baca. Periksa judul dan label panjang dengan konten nyata. Gunakan angka tabular jika membantu perbandingan.
- Tetapkan skala spasi, radius, dan elevasi yang bisa digunakan lintas komponen. Bedakan jarak di dalam kelompok dari jarak antarkelompok. Gunakan grid dan perataan secara konsisten pada elemen dengan fungsi yang sama.
- Petakan palet dasar ke token semantik untuk permukaan, teks, teks sekunder, batas, aksi, fokus, dan status. Batasi aksen agar penekanan tindakan tetap jelas. Gunakan peran token yang sama lintas halaman dan sesuaikan nilainya per tema jika tersedia. Gunakan teks, ikon berlabel, atau pola bersama warna untuk membedakan status dan seri data.
- Gunakan kembali komponen serta token proyek. Untuk komponen baru, tetapkan fungsi, varian, aturan penggunaan, dan state yang relevan seperti default, hover, focus, pressed, selected, disabled, atau loading. Terapkan perubahan melalui token atau varian bersama. Cek komponen yang setara pada halaman lain untuk menemukan nilai lokal atau perilaku yang menyimpang.

### Interaksi dan umpan balik

- Gunakan label yang menyebutkan hasil tindakan, seperti “Simpan perubahan”. Letakkan informasi penting di dekat tindakan dan tampilkan rincian tambahan saat diperlukan. Tetapkan umpan balik untuk loading, empty, error, dan success beserta langkah berikutnya.
- Saat proses berjalan, tampilkan status, cegah pengiriman ganda, dan tentukan perilaku ketika respons lambat atau sebagian gagal. Pertahankan isian yang masih valid dan sediakan cara mencoba kembali. Jelaskan dampak tindakan yang sulit dibalik sebelum konfirmasi dan sediakan opsi urungkan jika alur mendukungnya.
- Gunakan micro-interaction singkat untuk memperjelas respons, perubahan status, atau perpindahan konteks. Hormati `prefers-reduced-motion` dan pertahankan fungsi inti saat gerak dikurangi. Pastikan fungsi tersedia lewat sentuhan dan keyboard, termasuk informasi penting yang muncul saat hover.

## 4. Responsive validation

1. Mulai dari ruang sempit dan tentukan breakpoint saat konten, navigasi, atau kontrol perlu berubah susunan. Pada mobile, prioritaskan tugas utama saat menata kembali panel dan grafik. Pada desktop, manfaatkan ruang tambahan untuk perbandingan atau detail sambil menjaga panjang baris.
2. Uji mobile, tablet, dan desktop, misalnya pada 360, 768, dan 1440 piksel CSS. Periksa tablet dalam orientasi potret dan lanskap, lalu uji tepat sebelum, pada, dan sesudah setiap breakpoint yang terdampak. Gunakan konten panjang dan data padat saat menguji batas ruang.
3. Pada tiap susunan, cek bahwa urutan visual, urutan baca, serta perpindahan fokus tetap logis. Jalankan aksi utama dan navigasi melalui input yang relevan. Pastikan header atau bilah aksi yang menetap tidak menutupi isi maupun kontrol yang mendapat fokus.
4. Uji reflow pada lebar 320 piksel CSS. Cegah gulir horizontal di tingkat halaman. Untuk tabel yang memerlukan tata letak dua dimensi, tempatkan gulir horizontal pada area tabel yang jelas dan pastikan area itu dapat dioperasikan lewat keyboard.

## 5. Accessibility

- Evaluasi kriteria [WCAG 2.2 level A dan AA](https://www.w3.org/TR/WCAG22/) yang berlaku pada halaman, komponen, dan alur dalam cakupan. Gunakan pemeriksaan otomatis sebagai pelengkap pengujian manual. Catat halaman, state, alat bantu, serta kriteria yang diperiksa dan yang belum diuji. Klaim kesesuaian seluruh website hanya jika pengujian memadai mencakup halaman dan proses lengkap yang termasuk dalam klaim.
- Gunakan landmark, heading, tombol, tautan, dan kontrol formulir HTML semantik sesuai fungsi. Periksa dengan pembaca layar bahwa urutan, nama, peran, nilai, dan state kontrol dapat dipahami. Hubungkan label, petunjuk, dan pesan kesalahan dengan isian. Umumkan pembaruan penting seperti hasil tindakan atau kegagalan sesuai konteks.
- Jalankan alur lengkap dengan keyboard. Cek urutan Tab dan Shift+Tab, cara mengaktifkan kontrol, fokus yang terlihat dan tidak tertutup, serta jalan keluar dari komponen interaktif. Pada dialog modal, pindahkan fokus ke dalam saat dibuka, tahan fokus di dialog selama aktif, lalu kembalikan ke pemicu atau tujuan logis saat ditutup.
- Periksa kontras minimal 4,5:1 untuk teks biasa dan 3:1 untuk teks besar. Gunakan minimal 3:1 terhadap warna sekitar untuk indikator atau batas yang diperlukan guna mengenali kontrol serta elemen grafis yang diperlukan untuk memahami informasi. Ukur pasangan aktual pada state yang relevan, termasuk hover, fokus, pilihan aktif, serta setiap tema yang didukung.
- Uji pembesaran teks hingga 200% tanpa kehilangan isi atau fungsi. Periksa label yang terpotong, teks yang bertumpuk, dan kontrol yang keluar dari jangkauan. Penuhi target penunjuk 24 × 24 piksel CSS atau pengecualian WCAG yang berlaku. Upayakan 44 × 44 piksel CSS untuk aksi sentuh utama.
- Periksa kriteria tambahan sesuai fitur. Sediakan cara dengan satu penunjuk tanpa gerakan menyeret untuk fungsi drag jika tidak dikecualikan. Jika autentikasi melibatkan tes kognitif, sediakan metode alternatif, dukung bantuan seperti pengelola kata sandi atau salin-tempel, atau pastikan pengecualian WCAG yang berlaku terpenuhi.

## 6. Quality assurance

1. Jalankan skenario kriteria penerimaan dari awal hingga akhir. Uji loading, empty, error, dan success jika relevan, termasuk respons lambat, kegagalan, serta pemulihannya. Gunakan data pendek, label panjang, dan data padat. Jalankan pemeriksaan responsif dan aksesibilitas pada alur yang terdampak.
2. Tinjau kembali hierarki, komposisi, konsistensi token, dan keterbacaan dashboard sesuai brief. Gunakan contoh konten yang sama saat membandingkan hasil. Catat setiap temuan dengan lokasi, skenario, perilaku yang diharapkan, perilaku aktual, dan dampak pada tugas pengguna.
3. Urutkan temuan berdasarkan dampak. Dalam audit, berikan perbaikan konkret tanpa mengubah implementasi di luar permintaan. Dalam implementasi, perbaiki temuan dalam cakupan, uji kembali skenario yang gagal, dan jalankan uji regresi pada alur serta pemakaian komponen bersama yang mungkin terdampak.
4. Laporkan hasil sesuai bukti. Sebutkan skenario, state, ukuran layar, dan metode yang benar-benar diuji. Catat kondisi yang gagal atau belum diuji dan batas cakupan hasil review.
