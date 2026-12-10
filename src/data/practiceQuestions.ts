import type { AssessmentQuestion, CheckpointQuestion } from '../types';

type Row = [prompt:string, correct:string, wrong1:string, wrong2:string, explanation:string, code?:string];

// Two formative questions, then four independent scored questions per module.
const topics: Row[][] = [
[
['Dalam proses peminjaman buku, mana yang merupakan keluaran?','Status berhasil atau ditolak','Nomor anggota yang dimasukkan','Langkah memeriksa stok','Keluaran adalah hasil yang diperoleh setelah masukan diproses.'],
['Mana urutan yang tidak ambigu untuk menghitung total belanja?','Kalikan harga dengan jumlah, lalu tampilkan hasil','Tampilkan angka yang kira-kira masuk akal','Kalikan apa saja yang ada','Rumus dan urutan jelas membuat orang lain bisa menelusuri hasil yang sama.'],
['Mana masukan yang wajib untuk menghitung luas persegi panjang?','Panjang dan lebar','Luas dan keliling','Nama dan warna bidang','Algoritma luas memerlukan dua dimensi, sedangkan luas adalah keluaran.'],
['Apa masalah aturan “ulangi sampai dirasa cukup”?','Syarat berhenti tidak terukur','Setiap algoritma harus tanpa pengulangan','Aturan itu hanya salah jika ditulis dalam Python','Syarat berhenti harus dapat diuji oleh pelaksana, misalnya sampai hitungan mencapai 5.'],
['Apa yang terlihat di konsol?','7','3 dan 7','Tidak ada keluaran','Penugasan pertama memberi 3, penugasan berikutnya menambah 4. Hanya print yang menampilkan.', 'saldo = 3\nsaldo = saldo + 4\nprint(saldo)'],
['Kasus mana paling tepat untuk menguji batas loket “kapasitas maksimum 5 tiket”?','4, 5, dan 6 tiket','1, 2, dan 3 tiket saja','10, 20, dan 30 tiket saja','Tiga kasus itu menguji tepat di bawah, tepat di batas, dan tepat di atas batas.'],
],
[
['Apa tipe hasil dari input() tanpa konversi?','str','Saat mengetik angka selalu int','float','input mengembalikan teks, meskipun karakter yang diketik berupa angka.'],
['Apa yang terlihat di konsol?','52','7','TypeError','Keduanya str, jadi tanda + menggabungkan teks.', 'print("5" + "2")'],
['Apa hasil yang tercetak?','3.5','33.5','TypeError','float mengubah teks menjadi 2.5; penjumlahan dengan 1 menghasilkan 3.5.', 'print(float("2.5") + 1)'],
['Untuk menyimpan kode pos “01234”, pilih tipe apa?','str','int','bool','Kode pos adalah penanda, bukan besaran hitung. Tipe str mempertahankan nol di depan.'],
['Baris mana yang mengubah teks menjadi bilangan bulat sebelum dijumlahkan?','jumlah = int(teks) + 2','jumlah = teks + "2"','jumlah = str(teks) + 2','int(teks) mengubah teks angka menjadi int sehingga + melakukan penjumlahan.'],
['Apa yang terjadi pada kode ini?','TypeError','Tercetak 45','Tercetak 9','Python tidak otomatis menjumlahkan int dengan str. Konversi salah satu tipe terlebih dahulu.', 'print(4 + "5")'],
],
[
['Berapa sisa 14 dibagi 4?','2','3','3.5','14 = 3 × 4 + 2. Operator % mengambil sisanya.'],
['Kapan ekspresi a and b bernilai True jika a dan b adalah boolean?','Keduanya True','Minimal satu True','Keduanya False','and pada boolean memerlukan kedua syarat terpenuhi.'],
['Apa yang dicetak?','3 1','3.25 1','1 3','// menghasilkan hasil bagi bulat, sedangkan % menghasilkan sisa.', 'print(13 // 4, 13 % 4)'],
['Keluaran mana yang benar?','False','True','TypeError','7 > 5 benar, tetapi 2 == 3 salah. True and False menghasilkan False.', 'print(7 > 5 and 2 == 3)'],
['Bagaimana menguji apakah n genap?','n % 2 == 0','n // 2 == 0','n % 2 == 1','Bilangan bulat genap habis dibagi 2, termasuk 0 dan bilangan genap negatif.'],
['Apa hasilnya?','20','14','18','Kurung dihitung dulu: (2 + 3) menjadi 5, kemudian dikali 4.', 'print((2 + 3) * 4)'],
],
[
['Jika if sudah True, apa yang terjadi pada elif berikutnya dalam rangkaian yang sama?','Dilewati','Tetap diperiksa','Selalu menjalankan else','Rangkaian memilih cabang benar pertama saja.'],
['Operator mana yang memasukkan angka 70 sebagai batas lulus?','nilai >= 70','nilai > 70','nilai < 70','>= mencakup sama dengan sehingga 70 ikut lulus.'],
['Apa yang dicetak?','A','B','A dan B','Kedua kondisi memang benar, tetapi elif dilewati setelah if pertama berhasil.', 'n = 10\nif n >= 10:\n    print("A")\nelif n >= 5:\n    print("B")'],
['Jika kondisi untuk kategori “Sangat Baik” dan “Lulus” sama-sama bisa benar, mana ditempatkan lebih dulu?','Sangat Baik dengan ambang lebih tinggi','Lulus dengan ambang lebih rendah','Urutan tidak berpengaruh','Ambang lebih tinggi harus diperiksa dulu agar kasus khusus tidak tertelan cabang umum.'],
['Apa keluaran untuk nilai = 50?','Perbaiki','Lulus','False','Kondisi nilai >= 60 salah, jadi nilai ekspresi diambil dari bagian else.', 'nilai = 50\nprint("Lulus" if nilai >= 60 else "Perbaiki")'],
['Apa yang dicetak?','X lalu Y','Hanya X','Hanya Y','Dua if berdiri sendiri. Keduanya diperiksa dan keduanya benar.', 'n = 5\nif n > 0:\n    print("X")\nif n < 10:\n    print("Y")'],
],
[
['Nilai terakhir range(2, 6) adalah...','5','6','4','Batas akhir range tidak ikut. Urutannya 2, 3, 4, 5.'],
['Apa fungsi break?','Keluar dari loop terdekat','Melewati satu iterasi saja','Menjalankan loop lagi dari awal','break menghentikan loop; continue hanya melewati sisa iterasi saat ini.'],
['Apa hasil total?','6','3','10','range(4) memberi 0, 1, 2, 3. Jumlahnya 6.', 'total = 0\nfor i in range(4):\n    total += i\nprint(total)'],
['Berapa kali badan loop berjalan?','0 kali','1 kali','2 kali','Syarat diuji sebelum badan while. Pada awalnya 3 < 3 sudah salah.', 'n = 3\nwhile n < 3:\n    print(n)\n    n += 1'],
['Mana perubahan yang membuat loop berhenti setelah n mencapai 5 jika n awal 0?','Tambahkan n += 1 di dalam while n < 5','Tambahkan n -= 1 di dalam while n < 5','Biarkan n tetap 0 di dalam while n < 5','Penambahan bergerak menuju batas dan membuat n < 5 akhirnya salah.'],
['Apa yang dicetak?','1 lalu 3','1, 2, lalu 3','Hanya 1','continue hanya melewati print saat i = 2. Loop lanjut ke 3.', 'for i in [1,2,3]:\n    if i == 2:\n        continue\n    print(i)'],
],
[
['Mana yang membawa hasil kembali ke pemanggil fungsi?','return','print','def','return memberikan nilai ke pemanggil; print menuliskan tampilan.'],
['Jika argumen kedua tidak diberikan pada f(x, y=2), apa nilai y?','2','0','None','Nilai default dipakai jika pemanggil tidak mengirim argumen itu.'],
['Apa yang dicetak?','9','6','2','Argumen eksplisit 3 menggantikan nilai default 2; 3 × 3 adalah 9.', 'def kali(x, y=2):\n    return x*y\nprint(kali(3,3))'],
['Nilai apa yang disimpan dalam v?','None','5','"5"','Fungsi mencetak tetapi tidak menggunakan return, sehingga hasil pemanggilan adalah None.', 'def f():\n    print(5)\nv = f()'],
['Apa yang dicetak?','10','3','13','x dalam fungsi adalah variabel lokal. Penugasan lokal tidak menimpa x di luar.', 'x = 10\ndef ubah():\n    x = 3\n    return x\nubah()\nprint(x)'],
['Manakah panggilan yang menyimpan nilai kuadrat(4) agar bisa dihitung lagi?','hasil = kuadrat(4)','print("kuadrat(4)")','hasil = "kuadrat(4)"','Pemanggilan tanpa tanda kutip dijalankan dan return-nya disimpan dalam hasil.'],
],
[
['Apa yang mencegah fungsi rekursif memanggil dirinya tanpa akhir?','Kasus dasar yang dapat dicapai','Memakai nama fungsi lebih panjang','Selalu mengimpor math','Kasus dasar harus dapat dicapai dari langkah rekursif.'],
['Untuk memilih elemen yang memenuhi syarat, fungsi mana yang paling sesuai?','filter','map','print','filter mempertahankan elemen berdasarkan hasil pengujian.'],
['Apa hasil kode berikut?','[2, 4, 6]','[1, 2, 3]','[2, 6]','map menerapkan x × 2 ke setiap unsur. Tidak ada unsur yang dibuang.', 'print(list(map(lambda x: x*2, [1,2,3])))'],
['Apa yang dicetak?','5.0','25','NameError','import math mengikat nama math; fungsi sqrt di dalamnya mencari akar kuadrat.', 'import math\nprint(math.sqrt(25))'],
['Apa keluaran kode ini?','6','3','0','f(3) menunggu f(2), f(2) menunggu f(1), dan f(1) menunggu f(0) = 0. Jumlahnya 6.', 'def f(n):\n    if n == 0:\n        return 0\n    return n + f(n-1)\nprint(f(3))'],
['Apa hasil filter?','[3, 5]','[2, 4]','[False, True, True]','filter mengembalikan unsur asli yang lolos, bukan daftar True atau False.', 'print(list(filter(lambda n: n > 2, [2,3,5])))'],
],
[
['Indeks berapa untuk membaca elemen pertama list?','0','1','-1','Indeks mulai dari nol, sedangkan -1 memilih elemen terakhir.'],
['Jenis koleksi mana yang tidak mendukung penugasan langsung ke elemennya?','tuple','list','Keduanya mendukung','Tuple bersifat immutable: posisi elemennya tidak dapat diganti lewat indeks.'],
['Apa yang tercetak?','[20, 30]','[20, 30, 40]','[10, 20]','Slice [1:3] memilih indeks 1 dan 2; indeks akhir 3 tidak ikut.', 'print([10,20,30,40][1:3])'],
['Apa hasil pencetakan a?','[1, 2]','[1, 2, 3]','[3]','a.copy() membuat list luar baru. append ke b tidak menambah elemen a.', 'a = [1,2]\nb = a.copy()\nb.append(3)\nprint(a)'],
['Bagaimana menulis tuple yang hanya berisi angka 7?','(7,)','(7)','[7]','Koma membuat tuple berisi satu unsur. (7) hanya angka dalam kurung.'],
['Apa yang terjadi?','TypeError','t menjadi (5, 2)','IndexError','Indeks 0 ada, tetapi tuple tidak mendukung penggantian isi lewat indeks.', 't = (1,2)\nt[0] = 5'],
],
[
['Pada data {"sku": 42}, mana yang merupakan key?','"sku"','42','dict','Key dipakai sebagai penanda untuk mengambil value.'],
['Berapa banyak elemen unik dari set([1,1,2])?','2','3','1','Set menyimpan satu salinan untuk setiap nilai unik.'],
['Apa yang tercetak?','0','KeyError','None','get("buku", 0) mengembalikan default 0 karena kuncinya tidak ada.', 'stok = {"pensil": 3}\nprint(stok.get("buku", 0))'],
['Berapa banyak elemen hasil irisan?','1','2','3','Hanya 2 yang ada dalam kedua himpunan.', 'print(len({1,2} & {2,3}))'],
['Apa yang dicetak?','4','2','6','Penugasan berikutnya mengganti nilai di key yang sama, bukan menambahkannya.', 'd = {"x": 2}\nd["x"] = 4\nprint(d["x"])'],
['Apa hasil ekspresi berikut?','False','True','KeyError','in pada dictionary memeriksa kunci, bukan value.', 'print(3 in {"a":3})'],
],
[
['Syarat penting sebelum memakai binary search standar?','Data tersusun sesuai aturan pengurutan pencarian','Data harus selalu hanya berisi angka genap','Item harus diletakkan acak','Data terurut membuat pencarian dapat membuang separuh rentang dengan benar.'],
['Pada linear search yang berhenti ketika cocok, apa yang terjadi saat item pertama cocok?','Pencarian selesai setelah satu pemeriksaan','Semua item harus tetap diperiksa','Pencarian pindah ke tengah','Linear search dapat langsung selesai ketika target ditemukan.'],
['Satu kali pertukaran pasangan pertama pada [4, 1, 3] dalam bubble sort menaik memberi...','[1, 4, 3]','[1, 3, 4]','[4, 3, 1]','Pertukaran pertama hanya memindahkan 4 dan 1; pasangan berikutnya belum diproses.'],
['Pada [2, 4, 6, 8, 10], awal binary search memakai nilai 6. Targetnya 8. Lanjut ke mana?','Bagian kanan nilai 6','Bagian kiri nilai 6','Kembali ke indeks awal tanpa membuang apa pun','Karena terurut naik, semua item di kiri 6 lebih kecil daripada 8.'],
['Apa keluaran sorted() berikut?','[1, 2, 4]','[4, 1, 2]','[4, 2, 1]','sorted membentuk list baru dalam urutan naik secara bawaan.', 'print(sorted([4,1,2]))'],
['Jika target tidak ada di daftar berisi 7 item, berapa pemeriksaan linear search biasa?','7','0','1','Untuk menyimpulkan tidak ada, pencarian lurus harus mencapai seluruh item.'],
],
[
['Apa arti self di dalam method?','Objek yang menerima panggilan method','Nama lain class induk','Semua objek dari class itu sekaligus','self merujuk satu objek yang method-nya sedang digunakan.'],
['Kapan __init__ dipanggil pada penggunaan kelas biasa?','Saat membuat instance','Saat menghapus objek','Saat menampilkan nama kelas saja','__init__ menyiapkan keadaan awal instance baru.'],
['Atribut mana yang dimiliki masing-masing instance?','self.saldo yang dibuat di __init__','Nama class saja','Semua nilai di luar method otomatis milik instance','Penugasan self.saldo mengikat nilai pada objek yang sedang diinisialisasi.'],
['Apa yang dicetak?','7','0','TypeError','p.n mengambil nilai v = 7 yang tersimpan pada instance p.', 'class P:\n    def __init__(self,v):\n        self.n = v\np = P(7)\nprint(p.n)'],
['Apa yang dicetak?','1','0','None','Method menambah atribut milik k dari 0 menjadi 1.', 'class K:\n    def __init__(self):\n        self.n = 0\n    def naik(self):\n        self.n += 1\nk = K()\nk.naik()\nprint(k.n)'],
['Untuk stok dua toko berbeda yang memakai kelas sama, apa rancangan yang tepat?','Buat dua objek dengan atribut stok masing-masing','Gunakan satu objek yang sama dengan dua nama','Jadikan seluruh nilai stok satu variabel global','Dua objek menyimpan keadaan yang independen dan perilakunya tetap dapat dipakai ulang.'],
],
[
['Method anak bernama sama dengan method induk. Saat objek anak memanggilnya, mana yang dipakai?','Method anak jika di-override','Keduanya otomatis dipanggil','Selalu method induk','Python memilih implementasi anak bila tersedia.'],
['Apa kegunaan super() yang umum?','Memanggil implementasi berikutnya, biasanya milik induk','Membuat dua salinan objek','Menghapus perilaku kelas induk','Pada pewarisan tunggal, super() memberikan akses ke method induk tanpa menulis namanya langsung.'],
['Apa outputnya?','anak','induk','induk anak','Karena B menimpa method nama, objek B memakai method itu.', 'class A:\n    def nama(self):\n        return "induk"\nclass B(A):\n    def nama(self):\n        return "anak"\nprint(B().nama())'],
['Apa outputnya?','5','2','3','super().nilai() mengambil 2 dari induk; method anak menambahkan 3.', 'class A:\n    def nilai(self):\n        return 2\nclass B(A):\n    def nilai(self):\n        return super().nilai() + 3\nprint(B().nilai())'],
['Apa contoh polimorfisme?','Memanggil kirim() pada Email dan SMS dengan perilaku berbeda','Mengganti semua objek menjadi string','Membuat class tanpa method','Pemanggil memakai antarmuka yang sama, tetapi objek memilih implementasinya sendiri.'],
['Jika B mewarisi A dan tidak mengganti method info(), apa yang terjadi saat B().info() dipanggil?','Method info() milik A dipakai','Selalu AttributeError','Method info() diabaikan','Python mencari method di B lalu pada induknya ketika method tidak ditemukan di B.'],
],
[
['Bagian mana yang bagus untuk menaruh langkah penutupan yang perlu dilakukan walau terjadi error?','finally','Hanya blok else','Di dalam pesan error','Blok finally umumnya dijalankan ketika meninggalkan struktur try, termasuk saat ada exception.'],
['Program jalan tetapi diskon malah menambah harga. Ini termasuk apa?','Kesalahan logika','SyntaxError','Selalu ZeroDivisionError','Program valid secara sintaks, tetapi perhitungan tidak sesuai tujuan.'],
['Apa yang dicetak?','Input salah','NaN','ValueError tanpa ditangani','int("dua") memicu ValueError, lalu blok except yang cocok menampilkannya sebagai pesan.', 'try:\n    print(int("dua"))\nexcept ValueError:\n    print("Input salah")'],
['Eksepsi mana yang tepat untuk penangan khusus pembagian nol?','ZeroDivisionError','ValueError','IndexError','Pembagian dengan pembagi nol memicu ZeroDivisionError. Penangan spesifik tidak menutup error lain.'],
['Apa yang dicetak?','B lalu C','A lalu C','Hanya B','Badan try berhenti di 1/0. Penangan mencetak B dan finally mencetak C.', 'try:\n    1/0\n    print("A")\nexcept ZeroDivisionError:\n    print("B")\nfinally:\n    print("C")'],
['Langkah awal terbaik ketika hasil salah hanya pada nilai 0?','Buat contoh terkecil untuk 0 dan telusuri nilainya','Hapus semua if dan jalankan ulang','Bungkus seluruh program dengan except tanpa memeriksa','Contoh kecil dan jejak nilai membantu menemukan kondisi yang salah tanpa menyembunyikan penyebabnya.'],
],
];

function make(row:Row,moduleId:number,index:number): CheckpointQuestion {
 const [prompt,correct,wrong1,wrong2,explanation,code]=row;
 const options=[wrong1,wrong2];
 const correctIndex=(moduleId+index)%3;
 options.splice(correctIndex,0,correct);
 return {id:`latihan-${moduleId}-${index+1}`,prompt,code,options,correctIndex,explanation};
}
export const EXTRA_CHECKPOINTS = Object.fromEntries(topics.map((rows,i)=>[i+1,rows.slice(0,2).map((r,k)=>make(r,i+1,k))])) as Record<number,CheckpointQuestion[]>;
export const EXTRA_ASSESSMENTS: AssessmentQuestion[] = topics.flatMap((rows,i)=>rows.slice(2).map((row,k)=>({
 ...make(row,i+1,k+2), moduleId:i+1, difficulty:k===0?'Dasar':'Menengah',
})));
