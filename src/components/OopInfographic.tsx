import {AnimalOop} from './AnimalOop';
import {useState} from 'react';
import {ArrowDown, ArrowRight, GitFork, Wallet, RotateCcw} from 'lucide-react';
import './oopInfographic.css';

const staff = [
  {name:'Rani', kind:'Pegawai', base:3, bonus:0, source:'Pegawai.hitung_gaji()'},
  {name:'Dimas', kind:'Manajer', base:3, bonus:2, source:'Manajer.hitung_gaji()'},
] as const;

function Node({tag, title, detail, active = false}: {tag:string; title:string; detail:string; active?:boolean}) {
  return <div className={'oop-node'+(active?' oop-active':'')}><small>{tag}</small><strong>{title}</strong><span>{detail}</span></div>;
}

export function OopInfographic({moduleId}: {moduleId:number}) {
  if (moduleId !== 11 && moduleId !== 12) return null;
  return <><AnimalOop key={moduleId} moduleId={moduleId}/><details className="animal-extra"><summary>{moduleId===11?'Contoh lain: dua dompet':'Contoh lain: Pegawai dan Manajer'}</summary>{moduleId===11?<WalletLab/>:<InheritanceLab/>}</details></>;
}

function WalletLab() {
  const [balance, setBalance]=useState<[number,number]>([20,30]);
  const [selected,setSelected]=useState(0);
  const [message,setMessage]=useState('Belum ada method yang dipanggil.');
  const [reveal,setReveal]=useState(false);
  const names=['dompet_ani','dompet_budi'];
  const limit=Math.max(50,...balance);
  function deposit(amount:number) {
    const next:[number,number]=[...balance];
    next[selected]+=amount;
    setBalance(next);
    setMessage(names[selected]+'.isi('+amount+') → saldo Rp'+next[selected]+'.000. Saldo dompet lain tidak berubah.');
  }
  return <section className="oop-lab" aria-label="Infografis Dasar OOP">
    <div className="oop-heading"><Wallet aria-hidden="true"/><div><p className="oop-kicker">PETA CLASS DAN OBJECT</p><h3>Satu rancangan, dua dompet</h3></div></div>
    <p><b>Class</b> menentukan bentuk dan perilaku. <b>Object</b> adalah dompet yang dibuat dari rancangan itu. Saldo disimpan oleh masing-masing objek.</p>
    <figure className="oop-figure">
      <Node tag="Class · rancangan" title="Dompet" detail="Atribut: saldo · Method: isi(jumlah)"/>
      <div className="oop-flow"><ArrowDown aria-hidden="true"/> <span>Buat dua objek dengan <code>Dompet(...)</code></span></div>
      <div className="oop-grid">{balance.map((amount,i)=><Node key={i} tag={'Objek '+(i+1)} title={names[i]} detail={'Atribut saldo: Rp'+amount+'.000'} active={selected===i}/>)}</div>
      <figcaption>Garis dari rancangan berarti “dibuat dari class yang sama”, bukan “berbagi saldo”.</figcaption>
    </figure>
    <p><b>Tebak dulu:</b> Jika Ani mengisi dompetnya, apakah saldo Budi juga berubah?</p>
    <div className="oop-actions" role="group" aria-label="Pilih dompet">{names.map((n,i)=><button key={n} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}>{i===0?'Dompet Ani':'Dompet Budi'}</button>)}</div>
    <div className="oop-actions"><button className="oop-primary" type="button" onClick={()=>deposit(10)}>Isi Rp10.000</button><button type="button" onClick={()=>{setBalance([20,30]);setSelected(0);setMessage('Saldo awal dikembalikan.');setReveal(false);}}><RotateCcw size={15} aria-hidden="true"/> Ulangi</button></div>
    <figure className="oop-figure">
      <h4>Grafik saldo per objek</h4>
      {balance.map((n,i)=><div className="oop-chart" key={i}><span>{i===0?'Ani':'Budi'}</span><div className="oop-track" aria-hidden="true"><div className={'oop-bar oop-bar-'+i} style={{width:(n/limit*100)+'%'}}/></div><strong>Rp{n}.000</strong></div>)}
      <figcaption>Skala kedua batang sama: Rp0 sampai Rp{limit}.000.</figcaption>
    </figure>
    <p className="oop-result" role="status">{message}</p>
    <button type="button" aria-expanded={reveal} onClick={()=>setReveal(!reveal)}>Mengapa hanya satu saldo berubah?</button>
    {reveal&&<p><code>self</code> merujuk ke objek yang memanggil method. Saat <code>dompet_ani.isi(10)</code> dijalankan, perubahan <code>self.saldo</code> hanya berlaku pada dompet Ani.</p>}
  </section>;
}

function InheritanceLab() {
  const [chosen,setChosen]=useState<0|1>(0);
  const [ran,setRan]=useState(false);
  const [showInit,setShowInit]=useState(false);
  const person=staff[chosen];
  return <section className="oop-lab" aria-label="Infografis OOP Lanjutan">
    <div className="oop-heading"><GitFork aria-hidden="true"/><div><p className="oop-kicker">POHON PEWARISAN DAN JEJAK METHOD</p><h3>Satu pemanggilan, hasil bisa berbeda</h3></div></div>
    <p><b>Inheritance:</b> Manajer adalah jenis Pegawai. <b>Override:</b> Manajer menulis ulang <code>hitung_gaji()</code>. <b>Polymorphism:</b> kode pemanggil tetap sama; implementasinya mengikuti objek yang dipakai.</p>
    <figure className="oop-figure">
      <Node tag="Induk" title="Pegawai" detail="nama, gaji_pokok · hitung_gaji() mengembalikan gaji pokok" active={ran&&chosen===0}/>
      <div className="oop-flow"><ArrowDown aria-hidden="true"/> <span><code>class Manajer(Pegawai)</code> berarti Manajer adalah turunan Pegawai</span></div>
      <Node tag="Turunan" title="Manajer" detail="menambah tunjangan · override hitung_gaji()" active={ran&&chosen===1}/>
      <figcaption>Contoh ini memakai pewarisan tunggal.</figcaption>
    </figure>
    <button type="button" aria-expanded={showInit} onClick={()=>setShowInit(!showInit)}>Bagaimana objek Manajer dibuat?</button>
    {showInit&&<ol className="oop-steps"><li><code>Manajer.__init__()</code> mulai berjalan.</li><li><code>super().__init__(nama, gaji_pokok)</code> menjalankan inisialisasi Pegawai pada objek Manajer yang sama.</li><li><code>self.tunjangan = tunjangan</code> menambahkan data khusus Manajer.</li></ol>}
    <p><b>Tebak dulu:</b> Gaji pokok keduanya Rp3 juta. Dimas punya tunjangan Rp2 juta. Apa hasil perintah yang sama untuk tiap objek?</p>
    <div className="oop-actions" role="group" aria-label="Pilih jenis pegawai">{staff.map((s,i)=><button type="button" key={s.name} aria-pressed={chosen===i} onClick={()=>{setChosen(i===0?0:1);setRan(false);}}>{s.name} · {s.kind}</button>)}</div>
    <div className="oop-actions"><button className="oop-primary" type="button" onClick={()=>setRan(true)}>Jalankan pegawai.hitung_gaji()</button><button type="button" onClick={()=>{setChosen(0);setRan(false);setShowInit(false);}}><RotateCcw size={15} aria-hidden="true"/> Ulangi</button></div>
    {ran&&<div className="oop-result" role="status"><p className="oop-execution"><code>pegawai.hitung_gaji()</code><ArrowRight size={18} aria-hidden="true"/><strong>{person.source}</strong></p><p>Hasil {person.name}: Rp{person.base+person.bonus} juta{person.bonus?' (gaji pokok + tunjangan)':' (gaji pokok saja)'}.</p></div>}
    <figure className="oop-figure">
      <h4>Grafik komponen gaji</h4><p className="oop-legend"><span>■ Gaji pokok</span><span>▧ Tunjangan</span></p>
      {staff.map(s=><div className="oop-chart" key={s.name}><span>{s.name}</span><div className="oop-track" aria-hidden="true"><div className="oop-bar oop-bar-0" style={{width:s.base/5*100+'%'}}/>{s.bonus>0&&<div className="oop-bar oop-bar-1" style={{width:s.bonus/5*100+'%'}}/>}</div><strong>Rp{s.base+s.bonus} juta</strong></div>)}
      <figcaption>Rani: Rp3 juta pokok. Dimas: Rp3 juta pokok dan Rp2 juta tunjangan. Skala batang Rp0–5 juta.</figcaption>
    </figure>
    <details><summary>Jika tidak ada override, method mana yang dijalankan?</summary><p>Python memakai method yang diwarisi dari Pegawai. Tunjangan tetap bisa tersimpan sebagai atribut, tetapi tidak masuk hitungan jika method Pegawai tidak membacanya.</p></details>
  </section>;
}
