# Animasi Konsep Python

Pilih modul pada **Kurikulum → Animasi Konsep**. Pemutar juga dapat dibuka dari **Konsep & Contoh**.

- **Putar Otomatis** berjalan satu langkah per beberapa detik; **Jeda** menghentikannya tanpa mengubah posisi.
- Untuk mode manual, pakai tombol **Sebelumnya**, **Berikutnya**, garis waktu, atau daftar langkah. Pemilihan langkah menghentikan autoplay.
- Diagram menunjukkan perubahan data. Panel **PYTHON** menyorot baris aktif, sementara **KONSOL** menunjukkan hasil cetak saja.
- Animasi berisi contoh tetap yang sudah disiapkan. Pakai **Lab Python** untuk menjalankan kode sendiri. Tanda selesai, XP, dan progres lama tidak diubah.

Untuk menambah contoh, ikuti format di src/data/lessonAnimations.ts dan src/data/moduleAnimations.ts. Setiap langkah memakai nomor baris (mulai dari 1), tiga bagian diagram, penjelasan, serta snapshot konsol jika ada. Jalankan npm run test:animasi. Dengan Python terpasang, CHECK_PYTHON=1 npm run test:animasi juga mencocokkan output akhir tiap contoh dengan CPython.
