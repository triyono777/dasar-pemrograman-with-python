# Animasi Konsep Python

Pilih modul pada **Kurikulum → Animasi Konsep**. Pemutar juga dapat dibuka dari **Konsep & Contoh**.

- **Putar Otomatis** berjalan satu langkah per beberapa detik; **Jeda** menghentikannya tanpa mengubah posisi.
- Untuk mode manual, pakai tombol **Sebelumnya**, **Berikutnya**, garis waktu, atau daftar langkah. Pemilihan langkah menghentikan autoplay.
- Diagram menunjukkan perubahan data. Panel **PYTHON** menyorot baris aktif, sementara **KONSOL** menunjukkan hasil cetak saja.
- Animasi berisi contoh tetap yang sudah disiapkan. Pakai **Lab Python** untuk menjalankan kode sendiri. Tanda selesai, XP, dan progres lama tidak diubah.

Untuk menambah contoh, ikuti format di src/data/lessonAnimations.ts dan src/data/moduleAnimations.ts. Setiap langkah memakai nomor baris (mulai dari 1), tiga bagian diagram, penjelasan, serta snapshot konsol jika ada. Jalankan npm run test:animasi. Dengan Python terpasang, CHECK_PYTHON=1 npm run test:animasi juga mencocokkan output akhir tiap contoh dengan CPython.

## Konsep Bergambar

Setiap modul dibuka pada **Konsep Bergambar**, sebuah penjelasan tanpa kode dengan contoh sehari-hari. Pilih skenario, lalu jalankan cerita otomatis atau langkah demi langkah. Diagram, grafik, dan cek pemahaman berganti sesuai contoh. Tombol **Lihat Animasi Kode** membuka pelacakan Python yang terpisah. Tab Konsep & Contoh, Lab, Mini-Game, dan Cek Pemahaman tetap ada.

Skenario visual disimpan di src/data/visualLessons.ts. Uji strukturnya dengan node --import tsx --test src/data/visualLessons.test.ts.
