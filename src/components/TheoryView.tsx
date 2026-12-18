import { OopInfographic } from './OopInfographic';
import { BookOpenText, Network, Lightbulb } from 'lucide-react';
import type { Theory } from '../data/theoryLessons';
import { THEORY_EXAMPLES } from '../data/theoryExamples';
export function TheoryView({theory,id,onVisual}: {theory:Theory;id:number;onVisual:()=>void}) {
  return <article id={`module-theory-${id}`} role="tabpanel" aria-labelledby={`module-theory-tab-${id}`} className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
    <header className="bg-slate-900 px-5 py-6 text-white sm:px-8">
      <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-sky-200"><BookOpenText size={16} aria-hidden="true"/> MODUL {String(id).padStart(2,'0')} · BACA TEORI</p>
      <h3 className="mt-2 text-2xl font-bold">{theory.title}</h3>
      <p className="mt-2 text-sm text-slate-300">Definisi, contoh kode, dan cara membaca hasilnya.</p>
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
      <OopInfographic moduleId={id}/>
      <section aria-label="Contoh Python" className="space-y-4">
        <h4 className="text-lg font-bold text-slate-900">Contoh Python dan hasilnya</h4>
        {id === 8 && (
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full table-fixed border-collapse text-center text-sm">
              <caption className="bg-slate-50 p-2 font-semibold text-slate-700">Peta indeks: apel, mangga, jeruk</caption>
              <thead className="bg-slate-100"><tr><th scope="col" className="p-2">Elemen</th><th scope="col" className="p-2">apel</th><th scope="col" className="p-2">mangga</th><th scope="col" className="p-2">jeruk</th></tr></thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="font-mono"><th scope="row" className="p-2 font-sans">Dari kiri</th><td>0</td><td>1</td><td>2</td></tr>
                <tr className="font-mono"><th scope="row" className="p-2 font-sans">Dari kanan</th><td>-3</td><td>-2</td><td>-1</td></tr>
              </tbody>
            </table>
          </div>
        )}
        {(THEORY_EXAMPLES[id] ?? []).map((example) => (
          <section key={example.title} className="min-w-0 rounded-xl border border-slate-200 p-4">
            <h5 className="font-bold text-slate-900">{example.title}</h5>
            <p className="mt-2 mb-3 text-sm leading-6 text-slate-700">{example.explanation}</p>
            <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
              <div className="min-w-0 rounded-lg bg-slate-950 p-3 text-white">
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-sky-200">Kode Python</p>
                <pre tabIndex={0} aria-label={`Kode: ${example.title}`} className="overflow-x-auto text-xs leading-6 sm:text-sm"><code>{example.code}</code></pre>
              </div>
              <div className="min-w-0 rounded-lg bg-slate-100 p-3 text-slate-900">
                <p className="mb-2 text-xs font-bold uppercase tracking-wide">Hasil di layar</p>
                <pre tabIndex={0} aria-label={`Hasil: ${example.title}`} className="overflow-x-auto text-xs leading-6 sm:text-sm"><code>{example.output}</code></pre>
              </div>
            </div>
          </section>
        ))}
        {id === 8 && <p className="text-xs text-slate-600">Rujukan: <a className="font-semibold text-blue-800 underline" href="https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences">Panduan resmi Python: struktur data</a>.</p>}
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
