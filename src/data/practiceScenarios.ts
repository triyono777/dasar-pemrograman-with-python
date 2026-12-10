import { lane, n, step } from './lessonAnimations';
import type { LessonScenario } from './lessonAnimations';

type Beat = [number, string, string, string?];
type ScenarioInput = {
  id:string; label:string; summary:string; code:string;
  beats:Beat[]; outputs:string[]; distractors:[string,string]; why:string;
};

function scenario(x: ScenarioInput): LessonScenario {
  const correct = x.outputs.join(' lalu ');
  const options = [...x.distractors];
  const answer = Number(x.id.slice(0,2)) % 3;
  options.splice(answer, 0, correct);
  return {
    id:x.id, label:x.label, summary:x.summary, code:x.code,
    prediction:{question:'Sebelum menelusuri, apa keluaran program ini?', options, answer, explanation:x.why},
    check:{question:'Mengapa hasilnya '+correct+'?', options:[
      'print menebak nilai hasil dari nama variabel.',
      x.why,
      'Python selalu menghitung ulang semua baris setiap kali variabel dibaca.',
    ], answer:1, explanation:x.why},
    steps:x.beats.map(([line,title,explanation,value], i) => {
      const done = i === x.beats.length - 1;
      return step(line,title,explanation,[
        lane('Baris kode',n('Baris aktif',String(line),'focus')),
        lane('Perubahan data',n('Keadaan sekarang',value ?? 'Belum diubah','value')),
        lane('Konsol',n(done?'Keluaran akhir':'Belum mencetak',done?x.outputs.join(' · '):undefined,done?'ok':'muted')),
      ],{activeLane:done?2:1,output:done?x.outputs:undefined});
    }),
  };
}

const additions: ScenarioInput[] = [
  {id:'01-tiket', label:'Loket tiket: input → proses → output', summary:'Ubah kebutuhan loket menjadi langkah yang bisa diuji.',
   code:`tiket = 3
harga = 5000
total = tiket * harga
print(total)`,
   beats:[[1,'Catat jumlah tiket','Satu masukan menyatakan jumlah barang, bukan harga.','tiket = 3'],[2,'Tentukan harga satuan','Harga berlaku untuk satu tiket.','harga = 5000'],[3,'Hitung biaya','Kalikan banyak tiket dengan harga setiap tiket.','total = 15000'],[4,'Kirim ke layar','print hanya menunjukkan hasil yang sudah dihitung.','total = 15000']],
   outputs:['15000'],distractors:['5003','5000'],why:'Tiga tiket dikalikan harga satuan 5000, lalu hasilnya dicetak.'},
  {id:'02-input-angka', label:'Dari teks menjadi angka', summary:'Satu isian dari formulir, dua tipe data yang berbeda.',
   code:`teks = "07"
jumlah = int(teks)
total = jumlah + 2
print(total)`,
   beats:[[1,'Baca teks formulir','Isi dari input biasanya bertipe str. Di sini kita meniru satu isian yang sudah tersedia.','teks = "07"'],[2,'Konversi tipe','int membaca teks numerik sebagai bilangan bulat; nol di depan tidak menentukan nilai.','jumlah = 7'],[3,'Tambah angka','Kedua operand bertipe int sehingga + melakukan penjumlahan.','total = 9'],[4,'Tampilkan','Nilai numerik sudah tersimpan sebelum dicetak.','total = 9']],
   outputs:['9'],distractors:['072','72'],why:'int("07") menghasilkan bilangan 7, lalu 7 + 2 menghasilkan 9.'},
  {id:'03-kardus', label:'Kardus penuh dan sisanya', summary:'Pakai // dan % untuk melihat satu pembagian dari dua sisi.',
   code:`barang = 17
penuh = barang // 5
sisa = barang % 5
print(penuh, sisa)`,
   beats:[[1,'Tetapkan stok','Ada tujuh belas barang dengan kapasitas lima per kardus.','barang = 17'],[2,'Hitung kardus penuh','Pembagian bulat memberi banyak kelompok lengkap.','penuh = 3'],[3,'Hitung barang lepas','Tiga kardus memakai lima belas barang.','sisa = 2'],[4,'Cetak pasangan','print memisahkan argumen dengan spasi secara bawaan.','3 kardus penuh, 2 barang tersisa']],
   outputs:['3 2'],distractors:['3.4 0','2 3'],why:'17 = (3 × 5) + 2, jadi // memberi 3 dan % memberi 2.'},
  {id:'04-batas', label:'Nilai tepat di ambang', summary:'Lacak kondisi yang salah dan cabang yang akhirnya dipilih.',
   code:`nilai = 74
if nilai >= 75:
    pesan = "Lulus"
else:
    pesan = "Ulang"
print(pesan)`,
   beats:[[1,'Baca nilai','Nilai yang diuji adalah 74.','nilai = 74'],[2,'Bandingkan dengan ambang','74 tidak mencapai 75; blok if dilewati.','74 >= 75 → False'],[5,'Jalankan else','Blok alternatif menyimpan satu pesan.','pesan = "Ulang"'],[6,'Keluar dari percabangan','Baris print di luar blok selalu membaca pesan terpilih.','pesan = "Ulang"']],
   outputs:['Ulang'],distractors:['Lulus','False'],why:'Kondisi 74 >= 75 salah, sehingga else mengisi pesan dengan Ulang.'},
  {id:'05-diskon-belanja', label:'Hitung item yang lolos syarat', summary:'Bedakan jumlah iterasi dari jumlah penambahan penghitung.',
   code:`lolos = 0
for harga in [10, 5, 15]:
    if harga >= 10:
        lolos += 1
print(lolos)`,
   beats:[[1,'Mulai penghitung','Belum ada harga yang diperiksa.','lolos = 0'],[4,'Harga 10 lolos','Batas 10 ikut karena memakai >=.','lolos = 1'],[3,'Harga 5 dilewati','Perulangan tetap lanjut walau kondisi pada iterasi ini salah.','lolos = 1'],[4,'Harga 15 lolos','Tambah satu, bukan menambah harga barang.','lolos = 2'],[5,'Cetak total','Tiga item diperiksa, dua memenuhi syarat.','lolos = 2']],
   outputs:['2'],distractors:['3','25'],why:'Hanya harga 10 dan 15 yang memenuhi syarat, masing-masing menambah 1.'},
  {id:'06-fungsi-rantai', label:'Hasil fungsi dipakai lagi', summary:'Nilai yang dikembalikan fungsi pertama menjadi argumen fungsi berikutnya.',
   code:`def ganda(x):
    return x * 2
awal = ganda(3)
akhir = ganda(awal)
print(akhir)`,
   beats:[[1,'Daftarkan fungsi','Definisi belum mencetak atau menggandakan apa pun.','ganda tersedia'],[2,'Panggilan pertama','Untuk x = 3, fungsi mengembalikan 6.','awal = 6'],[2,'Panggilan kedua','Parameter kini menerima nilai awal yang baru saja tersimpan.','x = 6, return = 12'],[4,'Simpan nilai kembali','Setiap panggilan selesai sendiri; awal tetap 6.','akhir = 12'],[5,'Tampilkan hasil kedua','Yang dicetak akhir, bukan awal.','akhir = 12']],
   outputs:['12'],distractors:['6','None'],why:'ganda(3) memberi 6, lalu ganda(6) memberi 12.'},
  {id:'07-rekursi-lokal', label:'Hitung mundur dengan rekursi', summary:'Bedakan panggilan baru, hasil yang tertunda, dan kasus dasar.',
   code:`def kali_turun(n):
    if n <= 1:
        return 1
    return n * kali_turun(n - 1)
print(kali_turun(4))`,
   beats:[[5,'Panggil fungsi','Hasil masih menunggu panggilan dengan n = 4.','n = 4'],[4,'Turun hingga kasus dasar','Panggilan membuat n berbeda: 4, 3, 2, kemudian 1.','4 × 3 × 2 × ?'],[3,'Berhenti di n = 1','Kasus dasar langsung mengembalikan 1.','return = 1'],[4,'Kembali ke pemanggil','Hasil naik sebagai 2, 6, lalu 24.','return = 24'],[5,'Cetak nilai akhir','Perkalian sudah selesai sebelum print berjalan.','24']],
   outputs:['24'],distractors:['10','0'],why:'Kasus dasar mengembalikan 1, lalu panggilan di atasnya menghitung 2 × 1, 3 × 2 dan 4 × 6.'},
  {id:'08-alias', label:'Satu list, dua nama', summary:'Lihat kenapa perubahan lewat satu nama bisa terlihat lewat nama lain.',
   code:`nilai = [8, 6]
kawan = nilai
kawan.append(9)
print(len(nilai), nilai[-1])`,
   beats:[[1,'Buat list','Dua angka berada pada satu objek list.','nilai → [8, 6]'],[2,'Tambah nama untuk objek yang sama','Penugasan tidak menyalin isinya.','nilai dan kawan → list yang sama'],[3,'Tambahkan satu elemen','append mengubah objek list yang sudah ada.','list → [8, 6, 9]'],[4,'Baca melalui nama awal','len menghitung 3 dan indeks -1 mengambil elemen terakhir.','3 elemen; terakhir 9']],
   outputs:['3 9'],distractors:['2 6','3 8'],why:'kawan dan nilai menunjuk pada list yang sama, jadi append terlihat dari kedua nama.'},
  {id:'09-stok', label:'Tambah stok tanpa KeyError', summary:'Perhatikan cara get memberikan nilai awal untuk kunci baru.',
   code:`stok = {"buku": 2}
awal = stok.get("pensil", 0)
stok["pensil"] = awal + 3
print(stok["buku"], stok["pensil"])`,
   beats:[[1,'Buat catatan stok','Kamus punya satu kunci, yaitu buku.','buku: 2'],[2,'Cari kunci yang belum ada','get mengembalikan default 0 tanpa menyisipkan kunci.','awal = 0'],[3,'Simpan stok baru','Penugasan dengan kurung siku menambah kunci pensil.','buku: 2; pensil: 3'],[4,'Baca dua kunci','Kunci buku tidak terpengaruh.','2 3']],
   outputs:['2 3'],distractors:['KeyError','2 0'],why:'get memakai nilai 0 untuk kunci yang belum ada, lalu penugasan menyimpan 3.'},
  {id:'10-bubble', label:'Satu putaran bubble sort', summary:'Satu putaran belum tentu mengurutkan seluruh daftar.',
   code:`a = [3, 2, 1]
for i in range(2):
    if a[i] > a[i + 1]:
        a[i], a[i + 1] = a[i + 1], a[i]
print(a)`,
   beats:[[1,'Baca data awal','Angka terbesar masih di indeks 0.','[3, 2, 1]'],[3,'Bandingkan 3 dan 2','Karena kiri lebih besar, pasangan pertama perlu ditukar.','3 > 2'],[4,'Tukar pasangan pertama','Angka 3 bergeser ke indeks 1.','[2, 3, 1]'],[4,'Tukar pasangan kedua','Angka 3 bergeser lagi karena lebih besar daripada 1.','[2, 1, 3]'],[5,'Cetak setelah satu putaran','Posisi terakhir sudah benar, pasangan 2 dan 1 belum.','[2, 1, 3]']],
   outputs:['[2, 1, 3]'],distractors:['[1, 2, 3]','[3, 1, 2]'],why:'Satu putaran mendorong 3 ke kanan, tetapi belum membandingkan ulang 2 dengan 1.'},
  {id:'11-dua-objek', label:'Dua objek, dua keadaan', summary:'Tunjukkan objek mana yang dirujuk oleh self.',
   code:`class Poin:
    def __init__(self):
        self.angka = 0
a = Poin()
b = Poin()
a.angka += 2
print(a.angka, b.angka)`,
   beats:[[3,'Atur nilai awal','Konstruktor menetapkan atribut pada objek yang sedang dibuat.','awal = 0'],[4,'Buat objek a','a menyimpan keadaan sendiri.','a.angka = 0'],[5,'Buat objek b','Objek b berbeda meski dibentuk dari kelas yang sama.','b.angka = 0'],[6,'Ubah hanya a','Penambahan terjadi pada atribut milik a.','a.angka = 2; b.angka = 0'],[7,'Cetak keduanya','Masing-masing objek mempertahankan nilainya.','2 0']],
   outputs:['2 0'],distractors:['2 2','0 2'],why:'a dan b adalah dua objek berbeda, sehingga hanya nilai a yang berubah.'},
  {id:'12-override', label:'Perintah sama, jawaban berbeda', summary:'Cari method berdasarkan objek yang menerima panggilan.',
   code:`class Hewan:
    def suara(self):
        return "diam"
class Kucing(Hewan):
    def suara(self):
        return "meong"
print(Kucing().suara(), Hewan().suara())`,
   beats:[[2,'Berikan perilaku dasar','Hewan mempunyai method suara.','Hewan.suara → diam'],[5,'Ganti pada kelas anak','Kucing menulis ulang method dengan nama yang sama.','Kucing.suara → meong'],[6,'Panggil method kelas anak','Objek Kucing memilih implementasi terdekat.','Kucing → meong'],[7,'Bandingkan dua hasil','Objek Hewan tidak ikut berubah ketika anak mengganti method.','meong diam']],
   outputs:['meong diam'],distractors:['diam diam','meong meong'],why:'Kucing memilih method penggantinya sendiri, sedangkan objek Hewan memakai method dasar.'},
  {id:'13-debug', label:'Jalur error yang ditangani', summary:'Amati satu baris terlewati ketika konversi gagal.',
   code:`try:
    hasil = int("x")
except ValueError:
    hasil = "Periksa input"
print(hasil)`,
   beats:[[2,'Coba ubah teks','Teks x tidak mewakili bilangan bulat.','ValueError'],[3,'Pilih penangan yang cocok','Python berpindah ke except tanpa menyimpan hasil konversi.','except ValueError'],[4,'Buat pesan pengganti','Pesan dibuat di jalur penanganan.','hasil = "Periksa input"'],[5,'Lanjut setelah except','hasil berisi angka jika konversi sukses, atau pesan jika gagal.','Periksa input']],
   outputs:['Periksa input'],distractors:['x','ValueError'],why:'Konversi gagal dengan ValueError, lalu penangan mengisi hasil dengan Periksa input.'},
];

export const PRACTICE_SCENARIOS = Object.fromEntries(additions.map((s,i)=>[i+1,scenario(s)])) as Record<number,LessonScenario>;
