export type VisualIcon = 'route'|'clock'|'flag'|'tag'|'box'|'number'|'text'|'toggle'|'meter'|'coin'|'check'|'ticket'|'split'|'bag'|'stamp'|'skip'|'stop'|'cup'|'kettle'|'receipt'|'plate'|'slices'|'share'|'book'|'shelf'|'lock'|'key'|'bin'|'dots'|'search'|'person'|'bike'|'bell'|'bus'|'train'|'plug'|'warn'|'tool'|'paper'|'basket';
export type VisualNode = [icon: VisualIcon, label: string, value?: string, tone?: 'active'|'success'|'warn'|'muted'];
export type VisualPlot = { kind:'bars'; title:string; unit:string; max:number; bars:[string,number][] } | { kind:'tiles'; title:string; tiles:[string,string,'hit'|'skip'|'active'|'idle'][] };
export type VisualFrame = { title:string; explain:string; art:VisualNode[]; layout?:'path'|'grid'|'stack'; plot?:VisualPlot };
export type VisualCase = { label:string; steps:VisualFrame[] };
export type VisualLesson = {
  title:string; question:string; coloredLabel:string; seed:VisualIcon;
  cases:VisualCase[]; takeaway:string; terms:[string,string][];
  quiz:{ question:string; options:[string,string,string]; correct:number; feedback:string };
};
const f=(title:string,explain:string,art:VisualNode[],layout?:VisualFrame['layout'],plot?:VisualPlot):VisualFrame=>({title,explain,art,layout,plot});
const c=(label:string,...steps:VisualFrame[]):VisualCase=>({label,steps});
const bars=(title:string,unit:string,max:number,...bars: [string,number][]):VisualPlot=>({kind:'bars',title,unit,max,bars});
const tiles=(title:string,...tiles: [string,string,'hit'|'skip'|'active'|'idle'][]):VisualPlot=>({kind:'tiles',title,tiles});
const q=(question:string,options:[string,string,string],correct:number,feedback:string)=>({question,options,correct,feedback});
const rupiah=(n:number)=>'Rp'+n.toLocaleString('id-ID');

export const VISUAL_LESSONS: Record<number,VisualLesson> = {
  1:{
    title:'Dari jarak ke jam tiba',question:'Bagaimana kita menjawab “perjalanan ini berapa lama?” dengan urutan langkah yang bisa diulang?',coloredLabel:'PETA PERJALANAN',seed:'route',
    cases:[60,40].map(speed=>c(speed+' km/jam',
      f('Siapkan masukan','Jarak rutenya 120 km. Kecepatan tetap '+speed+' km/jam. Keduanya diperlukan.',[['route','Jarak','120 km','active'],['meter','Kecepatan',speed+' km/jam','active'],['flag','Tiba','Belum diketahui','muted']],'grid'),
      f('Jalankan aturan','Untuk kecepatan tetap, bagi jarak dengan kecepatan. Satuan km habis dibagi km/jam, sehingga tersisa jam.',[['route','Masukan','120 km'],['tool','Bagi dengan',speed+' km/jam','active'],['clock','Hasil',120/speed+' jam','success']]),
      f('Baca hasil','Dengan masukan baru kita bisa mengulang aturan yang sama tanpa mengarang langkah yang berbeda.',[['flag','Waktu tempuh',120/speed+' jam','success']],undefined,bars('Waktu dari dua pilihan kecepatan','jam',3,['60 km/jam',2],['40 km/jam',3])))),
    takeaway:'Algoritma adalah urutan langkah yang jelas untuk mengolah masukan menjadi keluaran. Komputer menjalankan langkah yang kita tulis.',
    terms:[['Masukan (input)','Data yang dimasukkan sebelum diproses.'],['Keluaran (output)','Hasil yang diperlihatkan setelah proses.']],
    quiz:q('Jika kecepatannya diganti, apa yang tetap?',['Aturan jarak dibagi kecepatan','Waktu tempuh','Nilai kecepatan'],0,'Aturannya tetap, tetapi masukannya dan hasilnya berubah.'),
  },
  2:{
    title:'Angka pada label belum tentu angka hitung',question:'Kenapa “25” dari isian formulir bisa perlu diubah terlebih dahulu?',coloredLabel:'MEJA SORTIR DATA',seed:'tag',
    cases:[['25',true],['dua puluh lima',false]].map(([raw,ok])=>c(ok?'Ketik 25':'Ketik dua puluh lima',
      f('Terima tulisan','Formulir menerima karakter yang diketik. Bahkan digit 25 mula-mula bisa datang sebagai teks.',[['paper','Isian',String(raw),'active'],['box','Jenis masuk','Teks']]),
      f('Tentukan bentuk yang dibutuhkan','Untuk menghitung, kalkulator meminta bilangan bulat. Pembaca angka biasa dapat membaca digit “25”, bukan kalimat “dua puluh lima”.',[['text','Teks masuk',String(raw)],['tool','Baca sebagai angka','Bilangan bulat','active'],[ok?'number':'warn',ok?'Hasil baca':'Tidak terbaca',ok?'25':'Perlu perbaiki isian',ok?'success':'warn']]),
      f(ok?'Pakai angka untuk berhitung':'Minta isian yang sesuai',ok?'Tambahkan 5 pada 25. Setelah bentuk datanya benar, hasilnya 30.':'Jangan meneruskan perhitungan dengan teks yang tidak terbaca. Beri petunjuk format kepada pengguna.',ok?[['number','Angka','25','active'],['number','Tambah','5'],['check','Hasil','30','success']]:[['warn','Teks ditolak',String(raw),'warn'],['paper','Isi dengan digit','Contoh: 25','active']]))),
    takeaway:'Tipe data menentukan operasi yang masuk akal. Yang tampak sama bisa berupa bilangan bulat, desimal, teks, atau pilihan ya/tidak.',
    terms:[['Tipe data','Jenis nilai, misalnya angka atau teks.'],['Konversi tipe','Mengubah representasi nilai, bila dapat dibaca dalam format tujuan.']],
    quiz:q('Saat isian masih berupa teks, langkah sebelum menghitung adalah…',['Menghapus formulir','Membaca dan mengubahnya ke angka yang valid','Membagi dengan nol'],1,'Konversi dulu; beri pesan jelas jika teks tidak dapat dibaca sebagai angka.'),
  },
  3:{
    title:'Membagi biskuit tanpa menebak sisa',question:'Satu pembagian bisa menjawab “berapa bagian?” atau “berapa sisa?”',coloredLabel:'DAPUR ANGKA',seed:'plate',
    cases:[7,8].map(amount=>c(amount+' biskuit',
      f('Hitung persediaan','Ada '+amount+' biskuit untuk dua orang. Kita ingin membagi biskuit utuh secara merata.',[['basket','Persediaan',amount+' biskuit','active'],['person','Orang','2']]),
      f('Bagikan biskuit utuh','Berikan jumlah yang sama kepada setiap orang. Jangan membelah biskuit pada pilihan pembagian utuh.',[['plate','Piring A',Math.floor(amount/2)+' biskuit','success'],['plate','Piring B',Math.floor(amount/2)+' biskuit','success'],['basket','Belum terbagi',amount%2+' biskuit','warn']],'grid'),
      f('Baca tiga jawaban','Pembagian biasa mengizinkan pecahan. Pembagian utuh menjawab bagian per orang. Sisa menjawab yang masih ada di wadah.',[['share','Boleh dibelah',amount/2+' per orang'],['plate','Utuh',Math.floor(amount/2)+' per orang','active'],['basket','Sisa',amount%2+' biskuit','success']],'grid'))),
    takeaway:'Operator dipilih sesuai pertanyaan. Perbandingan dan logika dipakai saat jawaban yang diinginkan adalah benar atau salah.',
    terms:[['Pembagian lantai','Pada contoh positif ini, jumlah kelompok utuh.'],['Sisa pembagian','Jumlah yang tidak masuk ke kelompok utuh.']],
    quiz:q('Untuk mengetahui biskuit yang belum terbagi, lihat…',['Pangkat','Jumlah tiap piring','Sisa pembagian'],2,'Sisa mengatakan berapa biskuit tersisa setelah kelompok utuh dibentuk.'),
  },
  4:{
    title:'Pilih satu jalur diskon',question:'Kalau beberapa batas terpenuhi, kenapa promo tidak ditumpuk?',coloredLabel:'PINTU KEPUTUSAN',seed:'ticket',
    cases:[150000,75000,30000].map(total=>{
      const selected=total>=100000?0:total>=50000?1:2;const rate=[15,5,0][selected];
      const routes=['≥ Rp100.000','≥ Rp50.000','Di bawah batas'];
      const routeNodes=(end:boolean):VisualNode[]=>routes.map((r,i)=>['ticket',r,end?[15,5,0][i]+'%':'Jalur '+(i+1),end?(i===selected?'success':'muted'):'active']);
      return c(rupiah(total),
        f('Mulai dari keranjang','Aturan kasir hanya memilih satu promo. Mulai dari batas tertinggi.',[['bag','Total belanja',rupiah(total),'active'],['split','Aturan','Uji dari atas ke bawah']]),
        f('Uji hingga menemukan jalur','Tiga jalur tersedia, tetapi aturan kedua hanya dicek jika aturan pertama gagal.',routeNodes(false),'path'),
        f('Ambil jalur pertama yang cocok',selected===0?'Batas Rp100.000 sudah terpenuhi. Jalur berikutnya tidak diuji.':selected===1?'Batas pertama gagal, tetapi batas Rp50.000 terpenuhi.':'Kedua batas gagal. Gunakan jalur cadangan, tanpa diskon.',routeNodes(true),'path',bars('Total belanja dan yang dibayar','ribu rupiah',total/1000,['Belanja',total/1000],['Bayar',total*(100-rate)/100000])))
    }),
    takeaway:'Percabangan membuat program memilih jalur berdasarkan kondisi. Pada contoh ini satu belanja hanya mengaktifkan satu jalur.',
    terms:[['Kondisi','Pertanyaan yang jawabannya ya atau tidak.'],['Jalur cadangan','Pilihan ketika semua syarat sebelumnya gagal.']],
    quiz:q('Untuk belanja Rp150.000, kenapa bukan diskon 20%?',['Karena diskon dijumlahkan dua kali','Karena hanya jalur pertama yang cocok dijalankan','Karena batas Rp50.000 tidak pernah dipakai'],1,'Satu rangkaian keputusan memilih 15%, bukan menambahkan 5%.'),
  },
  5:{
    title:'Kerjakan hal yang sama, lalu berhenti',question:'Bagaimana petugas memberi stempel pada beberapa paket tanpa menulis instruksi berulang?',coloredLabel:'LINTASAN PAKET',seed:'stamp',
    cases:[3,5].map(count=>c(count+' paket',
      f('Susun antrean','Petugas mengulang tindakan yang sama untuk setiap paket yang masih menunggu.',[['box','Menunggu',count+' paket','active'],['stamp','Tindakan','Satu stempel tiap paket'],['check','Selesai','0']]),
      f('Proses satu, pindah ke berikutnya','Setelah satu paket dicap, jumlah paket yang sedang menunggu berkurang satu.',[['box','Menunggu',(count-1)+' paket'],['stamp','Paket pertama','Sudah dicap','active'],['check','Selesai','1','success']],undefined,bars('Jumlah setelah satu putaran','paket',count,['Menunggu',count-1],['Selesai',1])),
      f('Keluar saat antrean kosong','Setiap paket diproses persis sekali. Tidak ada paket berikutnya, jadi perulangan berhenti.',[['box','Menunggu','0'],['stop','Berhenti','Antrean kosong','active'],['check','Selesai',String(count),'success']],undefined,bars('Jumlah pada akhir perulangan','paket',count,['Menunggu',0],['Selesai',count])))),
    takeaway:'Perulangan mengulangi satu tindakan. Ada yang berjalan untuk setiap benda dalam daftar, dan ada yang berjalan selama satu kondisi benar.',
    terms:[['Iterasi','Satu putaran pekerjaan.'],['Kondisi berhenti','Aturan kapan pengulangan selesai.']],
    quiz:q('Kapan petugas berhenti pada ilustrasi ini?',['Setelah paket pertama','Saat jumlah selesai lebih dari nol','Saat antrean kosong'],2,'Antrean kosong berarti tidak ada lagi paket yang perlu diproses.'),
  },
  6:{
    title:'Mesin pesanan yang bisa dipakai ulang',question:'Bayangkan kasir kopi: pilihannya bisa berubah, tetapi langkah hitungnya tidak perlu ditulis ulang.',coloredLabel:'MESIN PESANAN',seed:'cup',
    cases:[['Tanpa tambahan',0],['Tambah topping',4000]].map(([label,top])=>c(String(label),
      f('Kirim pesanan','Kasir menerima harga dasar Rp10.000 dan pilihan topping. Jika tidak ada pilihan tambahan, tarif standarnya nol.',[['cup','Kopi dasar','Rp10.000','active'],['basket','Tambahan',Number(top)?rupiah(Number(top)):'Standar: Rp0','active'],['receipt','Total','Belum dihitung','muted']],'grid'),
      f('Jalankan aturan yang sama','Mesin menjumlahkan harga kopi dan biaya tambahan untuk pesanan ini. Biaya pesanan lain tidak ikut.',[['ticket','Masukan','Kopi dan topping'],['kettle','Mesin hitung','Harga dasar + tambahan','active'],['receipt','Total dihitung',rupiah(10000+Number(top))]],undefined,bars('Komponen harga dari pesanan ini','ribu rupiah',14,['Kopi',10],['Tambahan',Number(top)/1000],['Total',(10000+Number(top))/1000])),
      f('Serahkan hasil, bukan hanya tampilkan','Kembalikan total ke kasir supaya bisa dipakai untuk kembalian atau disimpan. Angka di layar informasi saja tidak otomatis masuk ke catatan kasir.',[['kettle','Mesin','Selesai'],['receipt','Diterima kasir',rupiah(10000+Number(top)),'success'],['paper','Catatan kasir','Siap dipakai lagi','active']]))),
    takeaway:'Fungsi adalah satu pekerjaan yang dapat dipanggil kembali. Masukannya bisa berbeda, hasilnya bisa dikembalikan, dan catatan sementara di dalamnya bersifat lokal.',
    terms:[['Parameter','Tempat untuk pilihan yang masuk, misalnya topping.'],['Default','Pilihan standar jika tidak diisi.'],['Return','Hasil yang diserahkan kembali, bukan sekadar ditampilkan.'],['Scope lokal','Catatan sementara untuk satu panggilan fungsi.']],
    quiz:q('Apa padanan return di cerita kasir?',['Menyalakan layar untuk mengumumkan harga','Menyerahkan total yang dapat dipakai kasir','Menuliskan nama mesin'],1,'Return mengirim nilai ke pemanggil agar bisa disimpan atau digunakan lagi.'),
  },
  7:{
    title:'Tugas besar, timbangan kecil',question:'Beberapa pekerjaan bisa memakai alat khusus atau dipecah menjadi pekerjaan sejenis yang lebih kecil.',coloredLabel:'BENGKEL PEKERJAAN',seed:'tool',
    cases:[
      c('Saring pesanan',
        f('Siapkan tiga tumpuk','Tumpukan A, B, C berisi 1, 2, 3 paket.',[['box','A','1'],['box','B','2'],['box','C','3']],'grid'),
        f('Terapkan aturan sama','Pakai aturan singkat untuk menggandakan isi setiap tumpukan. Tidak ada yang dibuang pada tahap ini.',[['stamp','A × 2','2 paket','active'],['stamp','B × 2','4 paket','active'],['stamp','C × 2','6 paket','active']],'grid'),
        f('Pilih yang lolos','Hanya tumpukan berisi minimal empat yang diteruskan. Isi tumpukan terpilih tidak diubah lagi.',[['bin','A','2: tidak lolos','muted'],['check','B','4: lolos','success'],['check','C','6: lolos','success']],'grid')),
      c('Hitung tumpukan dari bawah',
        f('Kurangi masalah satu per satu','Untuk menghitung semua, pisahkan satu kotak dan minta hitungan tumpukan sisanya.',[['box','Mulai','3 kotak','active'],['box','Sisa','2 kotak'],['box','Sisa berikutnya','1 kotak']],'stack'),
        f('Capai kasus dasar','Tumpukan kosong tidak dapat dipecah lagi; jawab langsung nol.',[['box','Masih menunggu','3, 2, dan 1'],['stop','Tumpukan kosong','0','active']],'stack'),
        f('Kembalikan hitungan ke atas','Dari 0, masing-masing tingkat menambahkan satu kotak yang tadi dipisahkan. Totalnya 3.',[['stamp','Tingkat pertama','0 + 1 = 1'],['stamp','Tingkat kedua','1 + 1 = 2'],['check','Total','2 + 1 = 3','success']],'stack')),
      c('Pinjam alat dari lemari',
        f('Temukan alat yang diperlukan','Tidak semua alat hitung harus dibuat sendiri. Ketahui dulu pekerjaan yang ingin dilakukan.',[['paper','Soal','Panjang sisi dari luas 81','active'],['tool','Butuh alat','Akar kuadrat']]),
        f('Buka lemari alat','Pilih lemari kalkulator dan ambil alat akar, bukan seluruh alat yang ada.',[['box','Lemari','Kalkulator'],['tool','Alat pilihan','Akar kuadrat','active']]),
        f('Pakai pada data sendiri','Masukkan luas 81. Alat mengembalikan panjang sisi 9.',[['number','Masukan','81'],['tool','Alat','Akar kuadrat'],['check','Hasil','9','success']]))
    ],
    takeaway:'Modularisasi membuat transformasi, pemilihan, rekursi, dan penggunaan alat dari pustaka bisa dipahami serta diuji terpisah.',
    terms:[['Transformasi (map)','Ubah setiap nilai menggunakan satu aturan.'],['Penyaringan (filter)','Ambil yang memenuhi syarat.'],['Kasus dasar','Kondisi yang menghentikan pemanggilan berulang.'],['Impor','Mengambil alat dari modul lain.']],
    quiz:q('Apa yang mencegah hitung tumpukan berjalan tanpa akhir?',['Memanggil diri dengan jumlah yang sama','Menghapus semua kotak','Menetapkan jawaban langsung saat tumpukan kosong'],2,'Kasus dasar memberi jawaban tanpa menambah panggilan berikutnya.'),
  },
  8:{
    title:'Rak yang boleh diubah dan kartu yang tetap',question:'Daftar belanja bisa diedit, tetapi posisi pada kartu koordinat tidak berubah begitu saja.',coloredLabel:'RAK & KARTU',seed:'shelf',
    cases:[
      c('Daftar belanja',
        f('Susun tiga benda','Urutan penting. Dalam Python posisi pertama disebut posisi nol.',[['shelf','Rak awal','Roti, susu, telur','active']],undefined,tiles('Posisi benda',['0','Roti','idle'],['1','Susu','idle'],['2','Telur','idle'])),
        f('Pilih bagian daftar','Ambil posisi nol dan satu. Benda pada posisi dua bukan bagian dari potongan.',[['shelf','Rak utama','3 benda'],['share','Salin bagian','Roti dan susu','active']],undefined,tiles('Potongan daftar',['0','Roti','hit'],['1','Susu','hit'],['2','Telur','skip'])),
        f('Ganti satu benda','Pada daftar asli, susu diganti teh. Potongan yang sudah disalin sebelumnya tetap berisi roti dan susu.',[['shelf','Daftar asli','Roti, teh, telur','success'],['paper','Salinan bagian','Roti, susu']],'grid')),
      c('Kartu koordinat',
        f('Baca sepasang posisi','Kartu berisi dua angka yang tetap dan berurutan: tiga ke kanan, tujuh ke atas.',[['lock','Kartu tetap','(3, 7)','active']]),
        f('Pindahkan ke dua label','Baca angka pertama ke label kanan, angka kedua ke label atas.',[['paper','Kartu tetap','(3, 7)'],['tag','Kanan','3','active'],['tag','Atas','7','active']]),
        f('Ubah label, bukan kartu','Mengganti angka pada label kanan menjadi empat tidak mengubah kartu asli.',[['lock','Kartu tetap','(3, 7)','success'],['tag','Kanan','4','active'],['tag','Atas','7']],'grid'))
    ],
    takeaway:'List dan tuple sama-sama berurutan. List bisa diganti isinya; posisi yang sudah ada pada tuple tidak dapat diganti langsung.',
    terms:[['Indeks','Posisi benda, mulai dari 0.'],['Slicing','Mengambil bagian dari urutan.'],['Unpacking','Membaca beberapa isi ke nama yang terpisah.']],
    quiz:q('Setelah posisi pada label kanan diubah, apa isi kartu awal?',['(4, 7)','(3, 7)','(3, 4)'],1,'Yang berubah adalah label terpisah, bukan kartu awal.'),
  },
  9:{
    title:'Label laci dan daftar tanpa kembar',question:'Ada data yang dicari dengan nama, ada juga yang penting hanya keunikannya.',coloredLabel:'LEMARI DATA',seed:'key',
    cases:[
      c('Cari dengan label',
        f('Buat laci bernama','Benda di lemari dicari dengan nama label, bukan dengan posisi dari kiri.',[['box','Pensil','2','active'],['box','Buku','3']],'grid'),
        f('Tambah pensil','Gunakan label Pensil untuk membaca jumlah, tambah satu, lalu simpan pada label yang sama.',[['key','Cari label','Pensil','active'],['box','Pensil','3','success'],['box','Buku','3']]),
        f('Cari label yang tidak ada','Jika tidak ada laci Penghapus, petugas menjawab cadangan “0”. Jawaban itu tidak otomatis menambah laci baru.',[['search','Cari','Penghapus','active'],['warn','Label tidak ada','Pakai nilai cadangan','warn'],['number','Jawaban','0','success']])),
      c('Kelompok tanpa duplikat',
        f('Dua meja punya warna','Meja A membawa merah, biru, biru. Meja B membawa biru, hijau.',[['basket','Meja A','Merah, biru, biru'],['basket','Meja B','Biru, hijau']],'grid'),
        f('Gabungkan tanpa menghitung ganda','Biru hanya disimpan sekali walau hadir pada beberapa meja.',[['basket','Gabungan','Merah, biru, hijau','success']]),
        f('Cari yang sama di kedua meja','Biru hadir di A sekaligus B. Merah dan hijau tidak masuk irisan.',[['basket','Meja A','Merah, biru'],['check','Irisan','Biru','success'],['basket','Meja B','Biru, hijau']]))
    ],
    takeaway:'Dictionary menghubungkan satu label dengan satu nilai. Set menyimpan anggota unik dan membantu membandingkan kelompok.',
    terms:[['Key','Label pencarian dalam kamus.'],['Value','Isi yang terhubung dengan label.'],['Irisan','Anggota yang ada di kedua kelompok.']],
    quiz:q('Kalau warna biru hadir di dua meja, berapa kali biru muncul pada gabungan unik?',['Dua','Sekali','Nol'],1,'Set menyimpan satu salinan per nilai yang sama.'),
  },
  10:{
    title:'Temukan kartu, lalu rapikan raknya',question:'Kapan lebih masuk akal memeriksa satu per satu, dan kapan bisa membuang separuh pilihan?',coloredLabel:'RAK PENCARIAN',seed:'search',
    cases:[
      c('Pindai satu per satu',
        f('Rak belum terurut','Cari angka 6 di antara 8, 3, 6, 1. Tidak ada petunjuk untuk melompati satu sisi rak.',[['search','Target','6','active']],undefined,tiles('Rak belum terurut',['1','8','idle'],['2','3','idle'],['3','6','idle'],['4','1','idle'])),
        f('Periksa dari kiri','Pembanding pertama 8 bukan 6; lanjut ke 3. Keduanya tidak cocok.',[['search','Sudah dicek','8 dan 3','active']],undefined,tiles('Rak sedang diperiksa',['1','8','skip'],['2','3','skip'],['3','6','active'],['4','1','idle'])),
        f('Berhenti saat ketemu','Kartu ketiga bernilai 6, sehingga kartu terakhir tidak perlu diperiksa.',[['check','Ditemukan','Posisi ke-3','success']],undefined,tiles('Hasil pencarian',['1','8','skip'],['2','3','skip'],['3','6','hit'],['4','1','idle']))),
      c('Belah rak yang terurut',
        f('Rak sudah menaik','Cari angka 12. Karena urutan pasti menaik, bandingkan kartu tengah terlebih dahulu.',[['search','Target','12','active']],undefined,tiles('Rak terurut',['1','2','idle'],['2','4','idle'],['3','6','idle'],['4','8','active'],['5','10','idle'],['6','12','idle'],['7','14','idle'])),
        f('Buang sisi yang mustahil','Tengah bernilai 8 dan targetnya lebih besar. Kartu 8 serta semua kartu kirinya tidak mungkin cocok.',[['skip','Tinggalkan','2, 4, 6, 8','muted'],['search','Fokus','10, 12, 14','active']],undefined,tiles('Ruang pencarian menyempit',['1','2','skip'],['2','4','skip'],['3','6','skip'],['4','8','skip'],['5','10','idle'],['6','12','active'],['7','14','idle'])),
        f('Cek tengah berikutnya','Kartu tengah dari sisa rak bernilai 12. Hanya perlu dua pemeriksaan tengah.',[['check','Ketemu','12','success']],undefined,tiles('Hasil pencarian',['1','2','skip'],['2','4','skip'],['3','6','skip'],['4','8','skip'],['5','10','idle'],['6','12','hit'],['7','14','idle']))),
      c('Urutkan pasangan tetangga',
        f('Mulai dari 5, 2, 4','Untuk urutan naik, bandingkan dua kartu bersebelahan dan tukar bila kiri lebih besar.',[['split','Pasangan pertama','5 dan 2','active']],undefined,tiles('Sebelum pertukaran',['1','5','active'],['2','2','active'],['3','4','idle'])),
        f('Geser angka besar ke kanan','Setelah 5 dan 2 ditukar, bandingkan 5 dengan 4. Keduanya juga perlu ditukar.',[['split','Pasangan berikutnya','5 dan 4','active']],undefined,tiles('Setelah tukar pertama',['1','2','idle'],['2','5','active'],['3','4','active'])),
        f('Verifikasi pasangan tersisa','Sekarang 2 tidak lebih besar dari 4, sehingga tidak ditukar. Semua kartu sudah urut.',[['check','Terurut','2, 4, 5','success']],undefined,tiles('Rak akhir',['1','2','hit'],['2','4','hit'],['3','5','hit'])))
    ],
    takeaway:'Pencarian linear bisa memakai data acak. Pencarian biner mengurangi kandidat dengan cepat tetapi perlu data terurut; pengurutan membuat syarat itu terpenuhi.',
    terms:[['Linear','Cek satu per satu.'],['Biner','Pilih setengah rentang berdasarkan nilai tengah.'],['Bubble sort','Bandingkan dan tukar tetangga yang terbalik.']],
    quiz:q('Apa yang wajib diperiksa sebelum memakai cara belah rak?',['Data sudah terurut','Datanya berwarna sama','Target selalu ada'],0,'Tanpa urutan, perbandingan tengah tidak membuktikan sisi mana yang boleh dibuang.'),
  },
  11:{
    title:'Satu cetak biru, dua sepeda',question:'Kesamaan rancangan tidak berarti kedua benda berbagi semua keadaan.',coloredLabel:'BENGKEL SEPEDA',seed:'bike',
    cases:['Biru','Merah'].map(color=>c('Nyalakan lampu '+color.toLowerCase(),
      f('Buat dua benda dari satu rancangan','Keduanya sepeda dengan komponen yang sama, tetapi masing-masing memiliki lampu sendiri.',[['paper','Cetak biru','Sepeda dengan lampu'],['bike','Sepeda Biru','Mati'],['bike','Sepeda Merah','Mati']],'grid'),
      f('Pilih benda yang diberi tindakan','Perintah nyalakan lampu diberikan pada Sepeda '+color+'. Sepeda lainnya tidak menerima perintah.',[['person','Mekanik','Pilih satu sepeda'],['bike','Sepeda '+color,'Tindakan: nyalakan','active']]),
      f('Lihat keadaan kedua benda','Hanya lampu Sepeda '+color+' yang berubah. Rancangan cetak biru tidak berubah.',[['bike','Sepeda Biru',color==='Biru'?'Nyala':'Mati',color==='Biru'?'success':'muted'],['bike','Sepeda Merah',color==='Merah'?'Nyala':'Mati',color==='Merah'?'success':'muted']],'grid'))),
    takeaway:'Class adalah cetak biru. Object adalah benda yang dibuat dari cetak biru. Method menjalankan tindakan pada object yang dipilih.',
    terms:[['Atribut','Keadaan yang tersimpan pada benda.'],['Method','Tindakan yang bisa dilakukan benda.'],['self','Benda yang sedang menjalankan tindakan.']],
    quiz:q('Jika lampu sepeda biru dinyalakan, apa yang terjadi pada sepeda merah?',['Tetap pada keadaan sebelumnya','Ikut menyala','Berubah menjadi cetak biru'],0,'Setiap object mempunyai keadaan sendiri.'),
  },
  12:{
    title:'Perintah sama, respons berbeda',question:'Bus dan kereta sama-sama bisa “berangkat”, tetapi prosedur masing-masing berbeda.',coloredLabel:'TERMINAL ANGKUTAN',seed:'bus',
    cases:[['Bus','bus','Ikuti jalur jalan'],['Kereta','train','Ikuti jalur rel']].map(([vehicle,icon,action])=>c(vehicle,
      f('Kenali aturan bersama','Kendaraan umum dapat membawa penumpang dan punya kegiatan berangkat. Jenis khusus dapat mewarisi rancangan umum ini.',[['paper','Rancangan umum','Angkutan penumpang','active'],['bus','Jenis','Bus'],['train','Jenis','Kereta']],'path'),
      f('Berikan perintah yang sama','Petugas tidak mengubah nama perintah. Respons bergantung pada jenis kendaraan yang menerimanya.',[['person','Petugas','“Berangkat”','active'],[icon as VisualIcon,vehicle,'Menerima perintah']]),
      f('Jalankan cara milik kendaraan','Jenis khusus mengubah cara berangkat tanpa membuang konsep umum bahwa kendaraan bisa berangkat.',[[icon as VisualIcon,vehicle,action,'success'],['flag','Keluaran','Berangkat sesuai jenis']]))),
    takeaway:'Pewarisan memakai ulang rancangan. Polimorfisme membuat perintah yang sama dijalankan dengan cara berbeda oleh tipe objek yang berbeda.',
    terms:[['Inheritance','Jenis khusus memakai sifat dari jenis umum.'],['Override','Jenis khusus mengganti cara menjalankan tindakan bawaan.']],
    quiz:q('Apa yang menentukan jalur setelah perintah “berangkat”?',['Huruf pertama perintah','Jenis kendaraan yang menerima perintah','Jumlah petugas'],1,'Perintahnya sama; implementasi dari kendaraan yang sedang dipakai menghasilkan tindakan berbeda.'),
  },
  13:{
    title:'Saat dispenser gagal, jangan panik',question:'Apa yang dilakukan program ketika jalan biasa tidak bisa diteruskan?',coloredLabel:'BENGKEL PEMULIHAN',seed:'plug',
    cases:[true,false].map(water=>c(water?'Air tersedia':'Tangki kosong',
      f('Coba isi gelas','Langkah normal adalah menekan tombol isi. Periksa apakah air mengalir atau mesin melaporkan masalah.',[['cup','Gelas kosong','Siap diisi'],['plug','Dispenser','Mulai isi','active']]),
      f(water?'Jalur biasa berhasil':'Hentikan jalur biasa',water?'Air tersedia. Gelas terisi dan tidak perlu masuk jalur penanganan masalah.':'Sensor mendeteksi tangki kosong. Gelas tidak diisi; mesin masuk jalur penanganan yang memberi pesan.',[['cup','Normal',water?'Gelas terisi':'Tidak dijalankan',water?'success':'muted'],['warn','Penanganan',water?'Tidak diperlukan':'Pesan: isi tangki dulu',water?'muted':'warn']],'path'),
      f('Bereskan setelah kedua jalur','Lampu operasi dimatikan pada keduanya. Jika hasil berbeda dari dugaan, cek urutannya: persediaan, langkah isi, dan pesan.',[['tool','Cek','Air, tombol, pesan','active'],['check','Bereskan','Lampu operasi mati','success']]))),
    takeaway:'Eksepsi mengalihkan alur biasa pada saat masalah muncul. Penanganan memberi respons; debugging mencari letak dan penyebab masalah dengan membandingkan harapan dan hasil.',
    terms:[['Coba (try)','Jalankan langkah yang mungkin gagal.'],['Tangani (except)','Respons saat masalah yang sesuai muncul.'],['Akhir (finally)','Pekerjaan beres-beres yang tetap dilakukan pada contoh ini.']],
    quiz:q('Apa yang tetap dilakukan saat tangki kosong maupun terisi?',['Selalu isi gelas','Selalu tampilkan pesan kosong','Matikan lampu operasi setelah proses'],2,'Bagian beres-beres berjalan sesudah jalur normal atau penanganan selesai.'),
  },
};
