export type Theory = { title:string; paragraphs:string[]; example:string; correction:string; question:string; answer:string };
const T=(title:string,paragraphs:string[],example:string,correction:string,question:string,answer:string):Theory=>({title,paragraphs,example,correction,question,answer});
export const THEORIES: Record<number,Theory> = {
1:T('Dari masalah ke algoritma',[
 'Algoritma adalah urutan langkah yang jelas untuk menyelesaikan masalah. Tentukan data yang tersedia, aturan pengolahan, dan hasil yang diminta sebelum menulis kode.',
 'Python adalah bahasa untuk menulis instruksi. Interpreter menjalankan programnya. Instruksi tingkat atas biasanya dijalankan menurut urutan; kondisi, perulangan, panggilan fungsi, dan eksepsi bisa mengalihkan alur.'
 ],'Untuk menaksir waktu pada kecepatan tetap, catat jarak dan kecepatan, bagi jarak dengan kecepatan, lalu baca hasil dalam jam.','Algoritma bukan sekadar kode. Aturan itu dapat dijelaskan dalam diagram atau kalimat dan tetap merupakan algoritma.','Apa yang berubah jika kecepatan naik dengan jarak tetap?','Waktu tempuh turun. Masukan dan hasil berubah; rumus tetap.'),
2:T('Nama, nilai, dan tipe data',[
 'Variabel adalah nama yang merujuk pada nilai. Bilangan bulat, pecahan, teks, dan nilai ya/tidak adalah tipe data berbeda. Tipe menentukan operasi yang masuk akal untuk sebuah nilai.',
 'Masukan melalui input() diterima sebagai teks. Jika ingin menghitungnya, ubah ke angka setelah memastikan bentuknya valid. Memformat hasil menjadi teks untuk tampilan tidak mengubah nilai angka asal.'
 ],'Formulir menerima tulisan “25”. Setelah diubah ke angka 25, kalkulator bisa menambahkan 5 untuk mendapatkan 30.','Teks “25” tidak sama dengan bilangan 25, walaupun terlihat mirip.','Bagaimana jika isian angka berisi “dua puluh lima”?','Berikan petunjuk agar pengguna memasukkan digit. Jangan meneruskan hitungan dari format yang tidak terbaca.'),
3:T('Operator menjawab pertanyaan berbeda',[
 'Pembagian biasa dapat menghasilkan pecahan. Pembagian lantai membulatkan hasil bagi ke bawah, sedangkan modulo mencari sisa. Pangkat berarti mengangkat basis ke pangkat tertentu, bukan mengalikannya dengan angka pangkat.',
 'Perbandingan menghasilkan benar atau salah. Untuk syarat boolean, “dan” menuntut kedua syarat benar, “atau” cukup satu, dan “bukan” membalik jawaban. Tanda kurung membuat pengelompokan eksplisit.'
 ],'Tujuh biskuit untuk dua orang: 3,5 jika boleh dibelah, 3 per orang jika harus utuh, dan satu biskuit tersisa.','Memberi nilai ke nama dan membandingkan kesetaraan adalah dua tindakan berbeda.','Apakah nilai 90 dan hadir 70% lolos syarat nilai minimal 80 dan hadir minimal 75%?','Tidak. Satu syarat lolos, tetapi aturan “dan” menuntut keduanya.'),
4:T('Memilih jalur keputusan',[
 'Percabangan memeriksa kondisi untuk memilih tindakan. Dalam satu rangkaian if, elif, dan else, Python menguji syarat dari atas. Cabang pertama yang benar dijalankan; cabang cadangan dijalankan bila semua syarat gagal dan else tersedia.',
 'Jika batas saling tumpang tindih, urutan pemeriksaan mengubah hasil. Uji nilai tepat pada batas: “minimal 100” menerima 100, sedangkan “lebih dari 100” tidak.'
 ],'Kasir memeriksa diskon 15% untuk belanja minimal Rp100.000 sebelum memeriksa diskon 5% untuk Rp50.000. Belanja Rp150.000 memilih 15%.','Satu rangkaian memilih satu cabang. Beberapa if yang berdiri sendiri dapat menjalankan beberapa tindakan.','Apa hasilnya jika batas 5% diperiksa dahulu untuk belanja Rp150.000?','Cabang 5% terpilih lebih dahulu. Syarat 15% tidak diperiksa.'),
5:T('Mengulang pekerjaan dan menyimpan total',[
 'Perulangan for menelusuri isi urutan atau koleksi. While mengulang selama suatu kondisi masih benar. Pastikan kondisinya berubah menuju akhir atau ada jalan keluar yang jelas.',
 'Akumulator menyimpan hasil sementara yang diperbarui tiap putaran. Break berhenti dari loop terdekat, sedangkan continue melewati sisa putaran saat ini dan lanjut ke pemeriksaan atau elemen berikutnya.'
 ],'Petugas mencap satu paket, menambah hitungan paket selesai, lalu maju sampai antrean kosong.','Continue tidak menghentikan seluruh loop. Ia hanya melewati sisa satu putaran.','Apa risikonya jika syarat while selalu benar?','Tanpa jalan keluar, loop dapat berjalan terus. Periksa nilai yang menentukan syarat.'),
6:T('Fungsi, parameter, dan nilai kembali',[
 'Fungsi adalah bagian kerja bernama yang bisa dipanggil berkali-kali. Definisi belum menjalankan isinya. Parameter adalah tempat masukan; argumen adalah nilai yang benar-benar dikirim. Nilai bawaan dipakai bila argumen untuk parameter itu tidak diberikan.',
 'Return menyerahkan nilai untuk disimpan atau dipakai kembali. Print hanya menampilkan. Jika fungsi selesai tanpa nilai kembali eksplisit, hasilnya None. Nama yang dibuat di dalam fungsi umumnya lokal; mengembalikan nilainya tidak mengekspor nama tersebut.'
 ],'Mesin memakai aturan yang sama untuk kopi Rp10.000 dan topping Rp4.000. Total Rp14.000 yang dikembalikan ke kasir dapat dipakai menghitung kembalian, bukan sekadar dilihat di layar.','Melihat angka di layar tidak berarti angka itu menjadi nilai kembali.','Jika fungsi hanya mencetak total lalu selesai, apa isi variabel yang menampung hasil panggilannya?','None. Angka tetap dapat terlihat di layar, tetapi tidak dikembalikan.'),
7:T('Pekerjaan modular tingkat lanjut',[
 'Lambda membuat fungsi singkat dari satu ekspresi. Map menerapkan aturan ke setiap elemen; filter hanya mempertahankan elemen yang lolos. Di Python keduanya mengembalikan iterator sehingga hasil dapat diambil bertahap.',
 'Rekursi memakai fungsi yang sama untuk masalah yang lebih kecil, dengan kasus dasar yang memberi jawaban langsung. Import memakai kemampuan dari modul lain, misalnya akar kuadrat dari math.'
 ],'Gandakan tumpukan 1, 2, 3 menjadi 2, 4, 6. Lalu saring yang minimal 4 sehingga tersisa 4 dan 6.','Filter tidak mengubah nilai elemen. Map tidak otomatis menyaring hasil.','Bagaimana rekursi menghitung tumpukan tanpa berjalan terus?','Kurangi tumpukan pada setiap panggilan. Tumpukan kosong langsung memberi jawaban 0.'),
8:T('List, tuple, dan index',[
 'List dan tuple sama-sama koleksi berurutan. Index atau indeks adalah nomor posisi suatu elemen. Posisi pertama bernomor 0, bukan 1. Indeks negatif membaca dari ujung, mulai dari -1 untuk elemen terakhir.',
 'List bersifat mutable: posisi tertentu bisa diganti dan koleksi bisa bertambah atau berkurang. Tuple bersifat immutable: isi tiap slot tidak bisa diganti. Keduanya mendukung slicing dan unpacking.'
 ],'Salin roti dan susu dari rak belanja. Ganti susu di rak asli dengan teh. Salinan potongan tetap berisi roti dan susu.','Memberi nama baru pada list belum membuat salinan.','Posisi mana yang diambil dari indeks awal 1 hingga batas akhir 3?','Indeks 1 dan 2. Indeks 3 bukan bagian dari hasil.'),
9:T('Cari lewat label, kumpulkan yang unik',[
 'Dictionary memasangkan key dengan value. Satu key memiliki satu nilai saat ini. Menulis lagi ke key yang sama mengganti nilai lama. Membaca dengan nilai cadangan tidak otomatis membuat key baru.',
 'Set menyimpan anggota unik dan tidak dipakai untuk membaca berdasarkan indeks. Irisan mengambil anggota yang ada di kedua kelompok. Gabungan mengambil anggota yang ada di salah satu atau keduanya.'
 ],'Laci “pensil” menyimpan jumlah stok. Set warna menyimpan biru sekali meskipun warna itu dimasukkan beberapa kali.','Jawaban cadangan 0 saat key tidak ada bukan bukti bahwa key sudah disimpan.','Apa irisan antara {merah, biru} dan {biru, hijau}?','Biru, karena hanya itu yang ada di kedua kelompok.'),
10:T('Mencari dan mengurutkan data',[
 'Pencarian linear memeriksa satu per satu dan tidak mensyaratkan data terurut. Pencarian biner membandingkan target dengan nilai tengah dan membuang sisi yang mustahil, tetapi hanya benar bila data terurut menurut pembanding yang sama.',
 'Bubble sort menaik membandingkan tetangga dan menukar jika nilai kiri lebih besar. Satu putaran menggeser nilai terbesar pada bagian yang diproses ke posisi akhirnya; ulangi pada sisa bagian.'
 ],'Pada urutan 2, 4, 6, 8, 10, 12, 14, mencari 12 bisa dimulai dari 8 lalu dari tengah bagian kanan, yaitu 12.','Biner tidak otomatis paling praktis. Untuk satu pencarian pada data acak, biaya mengurutkan dulu bisa melebihi manfaatnya.','Jika nilai tengah lebih kecil dari target pada deret menaik, sisi mana dibuang?','Nilai tengah dan sisi kiri. Semuanya lebih kecil dari target.'),
11:T('Class, object, dan keadaan masing-masing',[
 'Class adalah rancangan; object adalah satu instance yang dibuat dari rancangan itu. Atribut menyimpan keadaan, sedangkan method mendefinisikan tindakan.',
 'Saat method dipanggil lewat object, self merujuk ke object yang menerima panggilan. Inisialisasi menyiapkan data awal. Beberapa object bisa memakai method yang sama tanpa berbagi atribut instance yang disimpan masing-masing.'
 ],'Dari satu desain dibuat dua sepeda. Lampu yang dinyalakan pada sepeda biru tidak ikut menyalakan lampu sepeda merah.','Class bukan salah satu sepeda. Ia menjelaskan bentuk dan perilakunya.','Jika method pengisian saldo dipanggil pada dompet A, apakah dompet B ikut berubah?','Tidak bila saldo adalah atribut per-instance dan method mengubah hanya dompet yang menerima panggilan.'),
12:T('Pewarisan dan polimorfisme',[
 'Pewarisan memungkinkan class turunan memakai perilaku dari class induk, menambah kemampuan, atau mengganti implementasi. Dalam pewarisan tunggal, super() dapat meneruskan panggilan ke method induk pada object yang sama.',
 'Polimorfisme memungkinkan panggilan yang sama dijalankan oleh beberapa jenis object. Implementasinya bergantung pada tipe aktual penerima. Override berarti turunan menyediakan implementasi sendiri untuk method yang juga tersedia pada induk.'
 ],'Bus dan kereta sama-sama dapat diperintah berangkat, tetapi bus lewat jalan dan kereta lewat rel.','super() tidak membuat object baru. Ia mengubah dari mana pencarian method dilanjutkan.','Apa yang menentukan cara menjalankan perintah “berangkat”?','Jenis object yang menerima panggilan, bukan nama perintahnya saja.'),
13:T('Eksepsi dan penyebab kesalahan',[
 'Eksepsi mengalihkan alur saat operasi tidak bisa diselesaikan. Try menjalankan operasi, except yang sesuai menanganinya, else berjalan bila try selesai tanpa eksepsi, dan finally dipakai untuk beres-beres saat alur meninggalkan blok. Raise dapat sengaja menolak data tidak valid.',
 'Debugging mencari penyebab hasil yang keliru. Tetapkan hasil yang diharapkan, ulangi masalah dengan contoh kecil, lacak nilai, perbaiki penyebab, lalu uji ulang. Program juga bisa memiliki bug logika tanpa eksepsi.'
 ],'Dispenser gagal mengisi gelas jika tangki kosong. Petugas mendapat pesan dan lampu operasi tetap dimatikan setelah jalur sukses atau gagal.','Menangkap eksepsi tidak otomatis memperbaiki penyebab; itu hanya menentukan respons program.','Apakah rata-rata yang salah karena hanya menjumlahkan dua dari tiga nilai pasti memicu eksepsi?','Tidak. Periksa apakah pembilang dan pembagi mencakup data yang sama.'),
};
