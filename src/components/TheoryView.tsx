import { BookOpenText, Network, Lightbulb } from 'lucide-react';
import type { Theory } from '../data/theoryLessons';
export function TheoryView({theory,id,onVisual}: {theory:Theory;id:number;onVisual:()=>void}) {
  return <article aria-label="Teori Teks" className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
    <header className="bg-slate-900 px-5 py-6 text-white sm:px-8">
      <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-sky-200"><BookOpenText size={16} aria-hidden="true"/> MODUL {String(id).padStart(2,'0')} · BACA TEORI</p>
      <h3 className="mt-2 text-2xl font-bold">{theory.title}</h3>
      <p className="mt-2 text-sm text-slate-300">Baca penjelasan inti tanpa menjalankan kode.</p>
    </header>
    <div className="space-y-6 p-5 sm:p-8">
      <section aria-label="Konsep inti" className="space-y-3">
        <h4 className="font-bold text-slate-900">Konsep inti</h4>
        {theory.paragraphs.map((p,i)=><p key={i} className="max-w-[68ch] text-sm leading-7 text-slate-700 sm:text-base">{p}</p>)}
      </section>
      <section className="rounded-xl border border-sky-100 bg-sky-50 p-4" aria-label="Contoh sehari-hari">
        <h4 className="flex items-center gap-2 text-sm font-bold text-sky-900"><Network size={16} aria-hidden="true"/> Contoh sehari-hari</h4>
        <p className="mt-2 text-sm leading-6 text-slate-700">{theory.example}</p>
      </section>
      <section aria-label="Miskonsepsi">
        <h4 className="flex items-center gap-2 font-bold text-slate-900"><Lightbulb size={16} className="text-amber-700" aria-hidden="true"/> Yang sering tertukar</h4>
        <p className="mt-2 text-sm leading-6 text-slate-700">{theory.correction}</p>
      </section>
      <section className="border-t border-slate-200 pt-4" aria-label="Uji pemahaman teori">
        <h4 className="font-bold text-slate-900">Coba jawab</h4>
        <p className="my-2 text-sm text-slate-700">{theory.question}</p>
        <details className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <summary className="cursor-pointer text-sm font-semibold text-sky-900">Lihat jawaban dan alasan</summary>
          <p className="pt-2 text-sm leading-6 text-slate-700">{theory.answer}</p>
        </details>
      </section>
      <button type="button" onClick={onVisual} className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700">Kembali ke Konsep Bergambar</button>
    </div>
  </article>;
}
