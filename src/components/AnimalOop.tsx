import {useState} from 'react';
import {ArrowDown, GitFork, Feather, RotateCcw} from 'lucide-react';
import './animalOop.css';

type Animal = 'Bebek'|'Ayam'|'Kelinci';
const sounds = {Bebek:['Kwek!','Bebek.suara()'],Ayam:['Petok!','Ayam.suara()'],Kelinci:['Suara hewan','Hewan.suara()']} as const;

function AnimalArt({animal, white=false}: {animal:Animal;white?:boolean}) {
  const duck=animal==='Bebek';
  const fill=duck?(white?'#fffdf0':'#ffd25d'):'#fff0d1';
  return <svg className="animal-art" viewBox="0 0 164 112" role="img" aria-label={'Ilustrasi '+animal}>
    <ellipse cx="81" cy="93" rx="64" ry="10" fill={duck?'#a4e0e9':'#c1e5ae'}/>
    {duck&&<path d="M27 95q14 4 29 0m54 0q12 3 24 0" fill="none" stroke="#3194ae" strokeWidth="2.5" strokeLinecap="round"/>}
    {animal==='Kelinci'?<g stroke="#3c3b4d" strokeWidth="2.5" strokeLinejoin="round">
      <circle cx="43" cy="71" r="13" fill="#fff2dc"/><ellipse cx="76" cy="74" rx="36" ry="21" fill="#d4becb"/>
      <path d="M94 56Q71 10 82 10Q91 10 106 49Q104 5 115 9Q126 12 118 50" fill="#d4becb"/>
      <path d="M89 23l10 24m16-25-3 23" stroke="#b67a92" strokeLinecap="round"/>
      <circle cx="106" cy="66" r="25" fill="#e6d4dc"/><ellipse cx="103" cy="92" rx="16" ry="6" fill="#e6d4dc"/>
      <circle cx="113" cy="63" r="3" fill="#263043" stroke="none"/><path d="M127 71l6-3m-6 5-1 4" fill="none" strokeLinecap="round"/><circle cx="118" cy="74" r="4" fill="#efa4ac" stroke="none"/>
    </g>:<g stroke="#3c3b4d" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M68 83v13m25-13v13m-29 0h12m12 0h12" fill="none" stroke="#af601c"/>
      <path d={duck?'M48 65Q26 58 24 48Q34 54 50 53':'M48 66Q23 57 23 28Q42 29 50 51Q42 26 53 23Q67 33 67 57'} fill={duck?fill:'#c2664b'}/>
      <path d="M34 64Q42 51 65 53L84 55L91 46Q98 40 115 48Q125 59 115 76Q103 92 72 89Q44 88 34 64Z" fill={fill}/>
      {!duck&&<path d="M95 40Q84 25 95 25L100 31Q99 16 109 21L113 30Q125 23 124 35L115 44" fill="#eb625a"/>}
      <circle cx="106" cy="46" r="20" fill={fill}/>
      <path d={duck?'M120 49Q144 47 143 55Q139 63 118 59Q115 55 120 49':'M121 46l18 6-19 7z'} fill="#fb9035"/>
      {!duck&&<path d="M119 59q9 6 4 13q-9 3-10-9" fill="#eb625a"/>}
      <path d="M49 66Q73 58 92 69Q80 84 59 81Q51 78 49 66Z" fill={duck?(white?'#e9e3cf':'#f1ae3a'):'#f7c280'}/>
      <circle cx="111" cy="43" r="3.5" fill="#263043" stroke="none"/>
      <circle cx="112" cy="42" r="1" fill="white" stroke="none"/>
      <circle cx="111" cy="53" r="4" fill="#f5a28a" stroke="none"/>
    </g>}
  </svg>;
}

const duckCode=`class Bebek:
    def __init__(self, nama, warna):
        self.nama = nama
        self.warna = warna
        self.pakan = 0

    def makan(self):
        self.pakan += 1

kiki = Bebek("Kiki", "kuning")
lulu = Bebek("Lulu", "putih")
kiki.makan()
print(kiki.pakan, lulu.pakan)  # 1 0`;

const inheritanceCode=`class Hewan:
    def makan(self):
        return "Sedang makan"

    def suara(self):
        return "Suara hewan"

class Unggas(Hewan):
    def penutup_tubuh(self):
        return "Bulu"

class Bebek(Unggas):
    def suara(self):
        return "Kwek!"

class Ayam(Unggas):
    def suara(self):
        return "Petok!"

class Kelinci(Hewan):
    pass

for hewan in [Bebek(), Ayam(), Kelinci()]:
    print(hewan.suara())  # Kwek!, Petok!, Suara hewan
print(Bebek().makan())  # Sedang makan`;

export function AnimalOop({moduleId}:{moduleId:number}) {
 const [pakan,setPakan]=useState<[number,number]>([0,0]);
 const [pick,setPick]=useState<Animal>('Bebek');
 const [call,setCall]=useState<'suara'|'makan'|null>(null);
 const first=moduleId===11;
 return <section className="oop-lab animal-oop" aria-label={first?'OOP bergambar: dua bebek':'OOP bergambar: pohon hewan'}>
  <div className="oop-heading">{first?<Feather aria-hidden="true"/>:<GitFork aria-hidden="true"/>}<div><p className="oop-kicker">{first?'CLASS, OBJECT, ATRIBUT, METHOD':'INHERITANCE DAN POLYMORPHISM'}</p><h3>{first?'Satu class, dua bebek':'Pohon keluarga hewan'}</h3></div></div>
  {first?<>
   <p><b>Class Bebek</b> adalah rancangan. Kiki dan Lulu adalah dua <b>objek</b>. Nama, warna, dan jumlah pakan adalah <b>atribut</b>; <code>makan()</code> adalah <b>method</b>.</p>
   <div className="oop-node animal-root"><small>CLASS · RANCANGAN</small><strong>Bebek</strong><span>Memiliki nama, warna, dan pakan</span></div>
   <div className="oop-flow"><ArrowDown aria-hidden="true"/> Dua objek dibuat dari rancangan yang sama</div>
   <div className="animal-siblings">{(['Kiki','Lulu'] as const).map((n,i)=><div key={n} className="oop-node animal-card">
    <AnimalArt animal="Bebek" white={i===1}/><small>OBJEK · {i===0?'KUNING':'PUTIH'}</small><strong>{n}</strong><span>Pakan: <b>{pakan[i]}</b> porsi</span>
    <button type="button" onClick={()=>setPakan(([a,b])=>i===0?[a+1,b]:[a,b+1])}>Beri {n} makan</button>
   </div>)}</div>
   <p className="oop-result" role="status">Kiki: {pakan[0]} porsi. Lulu: {pakan[1]} porsi.</p>
   <p><b>Coba:</b> Beri Kiki makan dua kali. Apakah pakan Lulu ikut bertambah? <code>self</code> menunjuk ke bebek yang memanggil <code>makan()</code>, bukan semua bebek.</p>
   <button type="button" onClick={()=>setPakan([0,0])}><RotateCcw size={15} aria-hidden="true"/> Ulangi pakan</button>
  </>:<>
   <p><b>Inheritance</b> berarti class turunan bisa memakai method induknya. <b>Polymorphism</b> berarti nama method yang sama bisa memberi hasil berbeda, tergantung objeknya.</p>
   <figure className="oop-figure">
    <div className="oop-node animal-root"><small>CLASS INDUK</small><strong>Hewan</strong><span><code>makan()</code> dan <code>suara()</code> umum</span></div>
    <div className="oop-flow"><ArrowDown aria-hidden="true"/> Turunan dari Hewan</div>
    <div className="animal-branches">
     <div className="animal-branch">
      <div className="oop-node"><strong>Unggas</strong><span>Menambahkan <code>penutup_tubuh()</code></span></div>
      <div className="oop-flow"><ArrowDown aria-hidden="true"/> Turunan dari Unggas</div>
      <div className="animal-siblings">{(['Bebek','Ayam'] as const).map(n=><div key={n} className={'oop-node animal-card'+(pick===n?' oop-active':'')}><AnimalArt animal={n}/><strong>{n}</strong><span className="animal-method">Override <code>suara()</code></span></div>)}</div>
     </div>
     <div className={'oop-node animal-card'+(pick==='Kelinci'?' oop-active':'')}><AnimalArt animal="Kelinci"/><strong>Kelinci</strong><span>Langsung dari Hewan, tanpa override</span></div>
    </div>
    <figcaption>Bebek dan Ayam adalah Unggas, sekaligus Hewan. Kelinci adalah Hewan, tetapi bukan Unggas. Ini contoh hierarki kode, bukan pohon klasifikasi lengkap.</figcaption>
   </figure>
   <div className="oop-actions" role="group" aria-label="Pilih hewan">{(['Bebek','Ayam','Kelinci'] as const).map(n=><button type="button" key={n} aria-pressed={pick===n} onClick={()=>{setPick(n);setCall(null);}}>{n}</button>)}</div>
   <div className="oop-actions"><button className="oop-primary" type="button" onClick={()=>setCall('suara')}>Panggil suara()</button><button type="button" onClick={()=>setCall('makan')}>Panggil makan()</button></div>
   <div className="oop-result" role="status">{call==='suara'?<><b>{sounds[pick][0]}</b> · <code>{sounds[pick][1]}</code>{pick==='Kelinci'?' (diwarisi)':' (override)'}</>:call==='makan'?<><b>Sedang makan</b> · <code>Hewan.makan()</code> (diwarisi {pick==='Kelinci'?'langsung':'melalui Unggas'})</>:<>Tebak hasilnya untuk {pick}, lalu panggil method.</>}</div>
   <p><b>Coba bandingkan:</b> Panggil <code>suara()</code> pada Bebek, lalu Ayam. Ganti ke <code>makan()</code>: ketiganya memakai method yang sama dari Hewan.</p>
  </>}
  <details><summary>Lihat kode Python untuk gambar ini</summary><pre className="animal-code" tabIndex={0}><code>{first?duckCode:inheritanceCode}</code></pre></details>
 </section>;
}
