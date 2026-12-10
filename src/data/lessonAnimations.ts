export type TraceTone = 'value' | 'focus' | 'ok' | 'warning' | 'muted';
export type TraceNode = { label: string; value?: string; tone?: TraceTone };
export type TraceLane = { name: string; nodes: TraceNode[] };
export type TraceStep = {
  line: number; title: string; explanation: string; lanes: TraceLane[];
  activeLane?: number; output?: string[]; transfer?: string;
};
export type LessonScenario = {
  id: string; label: string; summary: string; code: string; steps: TraceStep[];
  check: { question: string; options: string[]; answer: number; explanation: string };
  prediction?: LessonScenario['check'];
};

export const n = (label: string, value?: string, tone?: TraceTone): TraceNode => ({ label, value, tone });
export const lane = (name: string, ...nodes: TraceNode[]): TraceLane => ({ name, nodes });
export const step = (line: number, title: string, explanation: string, lanes: TraceLane[], details: Omit<Partial<TraceStep>, 'line'|'title'|'explanation'|'lanes'> = {}): TraceStep => ({ line, title, explanation, lanes, ...details });

const call = (withDiscount: boolean): LessonScenario => {
  const d = withDiscount ? 15 : 10;
  const amount = 100000 - 1000 * d;
  const args = withDiscount ? '100000, 15' : '100000';
  const caller = (done = false) => lane('Program utama', n('hitung_harga', '(' + args + ')', 'focus'), n('bayar', done ? String(amount)+'.0' : 'Belum diisi', done ? 'ok' : 'muted'));
  const frame = (phase: number) => lane('Ruang lokal fungsi',
    ...(phase === 0 ? [n('Frame belum dibuat', undefined, 'muted')] : phase === 4 ? [n('Frame selesai', 'Potongan tidak tersedia di luar', 'muted')]
    : [n('harga', '100000'), n('diskon', d + '%', 'focus'), ...(phase >= 2 ? [n('potongan', String(1000 * d)+'.0')] : [])]));
  const res = (ready = false) => lane('Nilai kembali', n(ready ? 'return' : 'Menunggu', ready ? String(amount)+'.0' : undefined, ready ? 'ok' : 'muted'));
  return {
    id: withDiscount ? 'argumen' : 'default',
    label: withDiscount ? 'Argumen eksplisit' : 'Diskon default',
    summary: withDiscount ? 'Ikuti angka 15 dari pemanggilan hingga hasil tersimpan.' : 'Lihat bagaimana Python memakai nilai 10 ketika argumen kedua tidak diberikan.',
    code: ['def hitung_harga(harga, diskon=10):','    potongan = harga * (diskon / 100)','    return harga - potongan','','bayar = hitung_harga(' + args + ')','print("Total bayar:", bayar)'].join('\n'),
    steps: [
      step(1,'Baca definisi fungsi','def membuat dan memberi nama fungsi. Tubuh fungsi belum dijalankan.',[lane('Program utama',n('Nama terdaftar','hitung_harga','ok')),frame(0),res()],{activeLane:0}),
      step(5,'Panggil fungsi','Python mengevaluasi argumen pada sisi kanan terlebih dahulu; bayar belum menerima nilai.',[caller(),frame(0),res()],{activeLane:0,transfer:'Pemanggil → fungsi'}),
      step(1,'Ikat parameter',withDiscount ? 'Argumen posisi pertama mengisi harga. Argumen 15 menggantikan default 10 untuk panggilan ini.' : 'Argumen posisi pertama mengisi harga. Karena argumen kedua tidak ada, diskon memakai default 10.',[caller(),frame(1),res()],{activeLane:1,transfer:'Argumen → parameter lokal'}),
      step(2,'Hitung potongan','Di ruang lokal, 100000 × ('+d+' ÷ 100) menghasilkan '+(1000*d)+'.0.',[caller(),frame(2),res()],{activeLane:1}),
      step(3,'Kembalikan nilai','return mengakhiri fungsi dan mengirim hasil '+amount+'.0 ke pemanggil. Baris ini tidak mencetak apa pun.',[caller(),frame(3),res(true)],{activeLane:2,transfer:'Fungsi → pemanggil'}),
      step(5,'Simpan ke bayar','Evaluasi ruas kanan selesai. Nilai kembali disimpan ke bayar; frame lokal sudah berakhir.',[caller(true),frame(4),res(true)],{activeLane:0}),
      step(6,'Cetak hasil','print membaca bayar dan menulisnya ke konsol. Nilai di bayar tetap dapat dipakai lagi.',[caller(true),frame(4),res(true)],{activeLane:0,output:['Total bayar: '+amount+'.0']}),
    ],
    check: { question: 'Berapakah nilai yang akhirnya tersimpan di bayar?', options: ['100000', String(1000*d)+'.0', String(amount)+'.0'], answer: 2, explanation: 'Nilai kembali adalah harga awal dikurangi potongan, bukan besar potongannya.' },
  };
};

const printOnly: LessonScenario = {
  id:'print', label:'print ≠ return', summary:'Teks tampil di konsol, tetapi variabel hasil menerima None.',
  code: 'def tampilkan_total(harga):\n    print(harga)\n\nhasil = tampilkan_total(85000)\nprint(hasil)',
  steps: [
    step(1,'Definisikan fungsi','Fungsi ini berisi print, tetapi tidak memiliki pernyataan return.',[lane('Program utama',n('Fungsi','tampilkan_total')),lane('Frame lokal',n('Belum aktif',undefined,'muted')),lane('Nilai kembali',n('Menunggu',undefined,'muted'))],{activeLane:0}),
    step(4,'Kirim argumen','85000 mengisi parameter harga dalam frame fungsi; hasil masih belum diisi.',[lane('Program utama',n('hasil','Belum diisi','muted')),lane('Frame lokal',n('harga','85000','focus')),lane('Nilai kembali',n('Menunggu',undefined,'muted'))],{activeLane:1,transfer:'Pemanggil → harga'}),
    step(2,'Tampilkan angka','print menulis ke konsol. Angka yang terlihat bukan nilai kembali fungsi.',[lane('Program utama',n('hasil','Belum diisi','muted')),lane('Frame lokal',n('harga','85000')),lane('Konsol',n('Teks tampil','85000','ok'))],{activeLane:2,output:['85000']}),
    step(2,'Akhir fungsi','Karena eksekusi mencapai akhir tanpa return eksplisit, Python otomatis mengembalikan None.',[lane('Program utama',n('hasil','Belum diisi','muted')),lane('Frame lokal',n('Selesai',undefined,'muted')),lane('Nilai kembali',n('return implisit','None','warning'))],{activeLane:2,output:['85000'],transfer:'Fungsi → None'}),
    step(4,'Simpan None','hasil berisi None, walaupun konsol sudah menampilkan 85000.',[lane('Program utama',n('hasil','None','focus')),lane('Frame lokal',n('Selesai',undefined,'muted')),lane('Nilai kembali',n('None','Sudah disimpan'))],{activeLane:0,output:['85000']}),
    step(5,'Cetak isi hasil','Output kedua adalah None. Gunakan return harga jika angka perlu dipakai pemanggil.',[lane('Program utama',n('hasil','None')),lane('Frame lokal',n('Selesai',undefined,'muted')),lane('Konsol',n('Baris kedua','None','ok'))],{activeLane:2,output:['85000','None']}),
  ],
  check:{question:'Apa isi hasil setelah fungsi selesai?',options:['85000','None','"85000"'],answer:1,explanation:'Tanpa return eksplisit, Python mengembalikan None. print hanya menghasilkan keluaran di konsol.'},
};

const scope: LessonScenario = {
  id:'scope', label:'Scope lokal/global', summary:'Lacak faktor yang dibaca dari global dan hasil yang hanya ada di dalam fungsi.',
  code:'faktor = 2\n\ndef kalikan(x):\n    hasil = x * faktor\n    return hasil\n\nangka = kalikan(8)\nprint(angka)',
  steps: [
    step(1,'Siapkan global','faktor tinggal di ruang nama modul, di luar fungsi.',[lane('Global',n('faktor','2','focus')),lane('Lokal kalikan',n('Belum aktif',undefined,'muted')),lane('Keluaran',n('Belum ada',undefined,'muted'))],{activeLane:0}),
    step(3,'Definisikan kalikan','Definisi mendaftarkan kalikan; nilai untuk x belum ada sampai dipanggil.',[lane('Global',n('faktor','2'),n('kalikan','fungsi')),lane('Lokal kalikan',n('Belum aktif',undefined,'muted')),lane('Keluaran',n('Belum ada',undefined,'muted'))],{activeLane:0}),
    step(7,'Buka frame lokal','Saat kalikan(8) dipanggil, x = 8 dibuat di frame lokal.',[lane('Global',n('faktor','2')),lane('Lokal kalikan',n('x','8','focus')),lane('Keluaran',n('Belum ada',undefined,'muted'))],{activeLane:1,transfer:'8 → x'}),
    step(4,'Baca global, tulis lokal','Tidak ada faktor lokal, sehingga Python membaca faktor global. Penugasan hasil tetap terjadi di ruang lokal.',[lane('Global',n('faktor','2','focus')),lane('Lokal kalikan',n('x','8'),n('hasil','16','ok')),lane('Keluaran',n('Belum ada',undefined,'muted'))],{activeLane:1,transfer:'faktor global → perhitungan lokal'}),
    step(5,'Kembalikan nilainya','return mengirim angka 16, bukan membuat nama hasil menjadi global.',[lane('Global',n('faktor','2')),lane('Lokal kalikan',n('hasil','16')),lane('Nilai kembali',n('return','16','ok'))],{activeLane:2,transfer:'16 → pemanggil'}),
    step(7,'Tutup frame lokal','angka menyimpan 16 di global. Nama x dan hasil dari panggilan ini tidak dapat diakses dari luar fungsi.',[lane('Global',n('faktor','2'),n('angka','16','ok')),lane('Lokal kalikan',n('Frame berakhir',undefined,'muted')),lane('Nilai kembali',n('Disimpan sebagai','angka'))],{activeLane:0}),
    step(8,'Cetak angka','Konsol menampilkan 16. Untuk membuat fungsi lebih mandiri, faktor dapat dijadikan parameter, misalnya kalikan(x, faktor).',[lane('Global',n('faktor','2'),n('angka','16')),lane('Lokal kalikan',n('Frame berakhir',undefined,'muted')),lane('Konsol',n('Output','16','ok'))],{activeLane:2,output:['16']}),
  ],
  check:{question:'Nama mana yang tidak bisa dibaca langsung dari luar fungsi setelah panggilan selesai?',options:['faktor','hasil','angka'],answer:1,explanation:'hasil adalah variabel lokal kalikan. Global menerima nilai yang sama hanya melalui return dan penugasan ke angka.'},
};

export const FUNCTION_ANIMATIONS: LessonScenario[] = [call(true), call(false), printOnly, scope];
