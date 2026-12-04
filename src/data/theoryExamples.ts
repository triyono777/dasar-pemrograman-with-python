export type TheoryExample = { title: string; explanation: string; code: string; output: string };

export const THEORY_EXAMPLES: Record<number, readonly TheoryExample[]> = {
  "1": [
    {
      "title": "Hitung waktu perjalanan",
      "explanation": "Data masuk: jarak dan kecepatan. Langkah prosesnya membagi jarak dengan kecepatan; langkah terakhir menampilkan hasil.",
      "code": "jarak = 120\nkecepatan = 40\njam = jarak / kecepatan\nprint(jam)",
      "output": "3.0"
    }
  ],
  "2": [
    {
      "title": "Ubah teks menjadi bilangan",
      "explanation": "Tulisan \"25\" baru dapat dipakai untuk perhitungan setelah dikonversi dengan int().",
      "code": "isian = \"25\"\nsuhu = int(isian)\nprint(suhu + 5)\nprint(suhu >= 30)",
      "output": "30\nFalse"
    }
  ],
  "3": [
    {
      "title": "Hasil bagi, sisa, dan syarat",
      "explanation": "// mencari hasil bagi lantai, % mencari sisa. Kedua syarat pada and harus benar.",
      "code": "buku = 17\nisi_paket = 5\npaket = buku // isi_paket\nsisa = buku % isi_paket\nprint(paket, sisa)\nprint(paket >= 3 and sisa == 0)",
      "output": "3 2\nFalse"
    }
  ],
  "4": [
    {
      "title": "Pilih tingkat diskon",
      "explanation": "Python berhenti pada cabang pertama yang cocok. Belanja Rp150.000 masuk cabang 10%.",
      "code": "belanja = 150_000\nif belanja >= 200_000:\n    diskon = 20\nelif belanja >= 100_000:\n    diskon = 10\nelse:\n    diskon = 0\nprint(diskon)",
      "output": "10"
    }
  ],
  "5": [
    {
      "title": "Lewati paket rusak",
      "explanation": "continue melewati paket 3. break menghentikan pemeriksaan begitu mencapai paket 5.",
      "code": "dimuat = 0\nfor paket in range(1, 7):\n    if paket == 3:\n        continue\n    if paket == 5:\n        break\n    dimuat += 1\nprint(dimuat)",
      "output": "3"
    }
  ],
  "6": [
    {
      "title": "Harga kopi, default, dan return",
      "explanation": "Jika topping tidak diisi, nilainya 0. Nilai dari return dapat disimpan atau dipakai untuk hitungan lain.",
      "code": "def harga_kopi(harga, topping=0):\n    return harga + topping\n\nprint(harga_kopi(10_000))\nhasil = harga_kopi(10_000, 4_000)\nprint(20_000 - hasil)",
      "output": "10000\n6000"
    }
  ],
  "7": [
    {
      "title": "Rekursi dengan kasus dasar",
      "explanation": "Ketika tingkat mencapai 0, fungsi berhenti memanggil dirinya sendiri. Hasilnya dijumlahkan saat panggilan kembali.",
      "code": "def hitung(tingkat):\n    if tingkat == 0:\n        return 0\n    return tingkat + hitung(tingkat - 1)\n\nprint(hitung(4))",
      "output": "10"
    }
  ],
  "8": [
    {
      "title": "List: urutan yang bisa diubah",
      "explanation": "List ditulis dengan kurung siku []. Elemen boleh berulang; kita bisa menambah, mengganti, atau menghapus isi list.",
      "code": "buah = ['apel', 'mangga', 'jeruk']\nbuah[1] = 'pisang'\nbuah.append('melon')\nprint(buah)",
      "output": "['apel', 'pisang', 'jeruk', 'melon']"
    },
    {
      "title": "Tuple: urutan yang slotnya tetap",
      "explanation": "Tuple pada contoh ini ditulis dengan tanda kurung dan koma. Cocok untuk pasangan data yang ingin tetap, misalnya koordinat. Untuk tuple satu elemen, gunakan koma: (7,).",
      "code": "titik = (3, 2)\nx, y = titik\nprint(x, y)\nprint(type((7,)).__name__)",
      "output": "3 2\ntuple"
    },
    {
      "title": "Index (indeks): nomor posisi elemen",
      "explanation": "Hitung dari kiri mulai 0: apel di indeks 0, mangga di indeks 1, jeruk di indeks 2. Indeks -1 mengambil elemen terakhir.",
      "code": "buah = ['apel', 'mangga', 'jeruk']\nprint(buah[0])\nprint(buah[1])\nprint(buah[-1])",
      "output": "apel\nmangga\njeruk"
    },
    {
      "title": "Slicing: ambil beberapa posisi",
      "explanation": "Pada [awal:akhir], posisi awal ikut, sedangkan posisi akhir tidak. Slice ini mengambil posisi 0 dan 1.",
      "code": "buah = ['apel', 'mangga', 'jeruk']\nprint(buah[0:2])",
      "output": "['apel', 'mangga']"
    },
    {
      "title": "IndexError: posisi di luar batas",
      "explanation": "List dengan tiga elemen memiliki indeks nonnegatif 0, 1, dan 2. Membaca indeks 3 tidak menghasilkan elemen keempat.",
      "code": "buah = ['apel', 'mangga', 'jeruk']\ntry:\n    print(buah[3])\nexcept IndexError:\n    print('Indeks di luar batas')",
      "output": "Indeks di luar batas"
    }
  ],
  "9": [
    {
      "title": "Dictionary untuk label, set untuk anggota unik",
      "explanation": "Dictionary mengambil nilai melalui key. Set menyimpan ID yang sama hanya sekali.",
      "code": "kursi = {'Ari': 'A1', 'Bela': 'B2'}\nhadir = {'Ari', 'Ari', 'Bela'}\nprint(kursi['Ari'])\nprint(len(hadir))",
      "output": "A1\n2"
    }
  ],
  "10": [
    {
      "title": "Urutkan dulu lalu cari",
      "explanation": "sorted() membuat daftar terurut. Sesudah itu pencarian biner bisa mengabaikan separuh rentang pada tiap langkah.",
      "code": "from bisect import bisect_left\n\nrak = sorted([42, 14, 56, 28])\ni = bisect_left(rak, 42)\nprint(rak)\nprint(i, rak[i])",
      "output": "[14, 28, 42, 56]\n2 42"
    }
  ],
  "11": [
    {
      "title": "Satu class, dua keadaan",
      "explanation": "self menunjuk objek yang menerima panggilan. Menjalankan a.jalan() tidak mengurangi baterai b.",
      "code": "class Robot:\n    def __init__(self):\n        self.baterai = 80\n\n    def jalan(self):\n        self.baterai -= 10\n\na, b = Robot(), Robot()\na.jalan()\nprint(a.baterai, b.baterai)",
      "output": "70 80"
    }
  ],
  "12": [
    {
      "title": "Method sama, perilaku berbeda",
      "explanation": "Kedua objek punya ongkir(). Paket Kilat memanggil perilaku induk dengan super(), lalu menambahkan biaya.",
      "code": "class Paket:\n    def ongkir(self):\n        return 10_000\n\nclass Kilat(Paket):\n    def ongkir(self):\n        return super().ongkir() + 5_000\n\nfor paket in (Paket(), Kilat()):\n    print(paket.ongkir())",
      "output": "10000\n15000"
    }
  ],
  "13": [
    {
      "title": "Tangani data yang tidak bisa dikonversi",
      "explanation": "Jika int() gagal, except menangani ValueError. finally tetap berjalan pada transaksi berhasil maupun gagal.",
      "code": "for teks in ('3', 'tiga'):\n    try:\n        print(int(teks) * 2_000)\n    except ValueError:\n        print('Masukkan angka')\n    finally:\n        print('Selesai')",
      "output": "6000\nSelesai\nMasukkan angka\nSelesai"
    }
  ]
};
