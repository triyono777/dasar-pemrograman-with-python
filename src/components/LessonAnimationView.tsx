import { useEffect, useId, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause, RotateCcw, ScanLine, Terminal } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { LessonScenario, TraceTone } from '../data/lessonAnimations';
import './lessonAnimation.css';

const nodeTones: Record<TraceTone, string> = {
  value:'trace-node-value', focus:'trace-node-focus', ok:'trace-node-ok', warning:'trace-node-warning', muted:'trace-node-muted',
};

export function LessonAnimationView({ scenarios }: { scenarios: LessonScenario[] }) {
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const scenario = scenarios.find(({ id }) => id === scenarioId) ?? scenarios[0];
  return (
    <section className="trace-shell" aria-label="Animasi Konsep">
      <header className="trace-header">
        <p className="trace-eyebrow"><ScanLine size={15} aria-hidden="true"/> LAB VISUAL PYTHON</p>
        <h3>Ikuti alur eksekusi</h3>
        <p>Pilih simulasi, amati baris aktif, lalu lihat apa yang berubah. Animasi ini mengikuti contoh tetap, bukan untuk menjalankan kode baru.</p>
      </header>
      <div className="trace-scenarios" role="group" aria-label="Pilih skenario">
        {scenarios.map((item) => (
          <button type="button" key={item.id} aria-pressed={scenarioId === item.id} onClick={() => setScenarioId(item.id)}>{item.label}</button>
        ))}
      </div>
      <TracePlayer key={scenario.id} scenario={scenario} />
    </section>
  );
}

function TracePlayer({ scenario }: { scenario: LessonScenario }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [pick, setPick] = useState<number | null>(null);
  const [predictionPick, setPredictionPick] = useState<number | null>(null);
  const id = useId();
  const reduce = useReducedMotion();
  const last = scenario.steps.length - 1;
  const frame = scenario.steps[index];
  const lines = scenario.code.split('\n');
  const seek = (position: number) => {
    setPlaying(false);
    setIndex(Math.max(0, Math.min(last, position)));
  };

  useEffect(() => {
    if (!playing) return;
    const handleVisibility = () => { if (document.hidden) setPlaying(false); };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [playing]);

  useEffect(() => {
    if (!playing || index >= last) return;
    const timer = window.setTimeout(() => {
      const next = index + 1;
      setIndex(next);
      if (next >= last) setPlaying(false);
    }, Math.min(9500, Math.max(3000, frame.explanation.length * 47)) / speed);
    return () => window.clearTimeout(timer);
  }, [playing, index, last, speed, frame.explanation.length]);

  const toggle = () => {
    if (playing) setPlaying(false);
    else {
      if (index === last) setIndex(0);
      setPlaying(true);
    }
  };

  return <>
    <p className="trace-intro">{scenario.summary}</p>
    {scenario.prediction && <section className="trace-check" aria-label="Prediksi sebelum menjalankan">
      <p className="trace-eyebrow">TEBAK DULU</p>
      <h4>{scenario.prediction.question}</h4>
      <div className="trace-scenarios" role="group" aria-label="Pilihan prediksi">
        {scenario.prediction.options.map((answer,k)=><button type="button" key={k} aria-pressed={predictionPick===k} onClick={()=>setPredictionPick(k)}>{answer}</button>)}
      </div>
      {predictionPick !== null && <p role="status">{index===last
        ? (predictionPick===scenario.prediction.answer ? 'Prediksi tepat. ' : 'Prediksi belum tepat. ')+scenario.prediction.explanation
        : 'Prediksi dicatat. Telusuri sampai langkah terakhir untuk mengeceknya.'}</p>}
    </section>}
    <div className="trace-controls">
      <button type="button" aria-label="Langkah sebelumnya" disabled={index === 0} onClick={() => seek(index - 1)}><ChevronLeft size={17} aria-hidden="true"/> <span>Sebelumnya</span></button>
      <button type="button" className="trace-play" onClick={toggle}>{playing ? <Pause size={17} aria-hidden="true"/> : <Play size={17} aria-hidden="true"/>}{playing ? 'Jeda' : 'Putar Otomatis'}</button>
      <button type="button" onClick={() => seek(index + 1)} disabled={index === last}>Berikutnya <ChevronRight size={17} aria-hidden="true"/></button>
      <button type="button" aria-label="Ulang dari awal" onClick={() => seek(0)}><RotateCcw size={17} aria-hidden="true"/></button>
      <label className="trace-speed">Kecepatan
        <select aria-label="Kecepatan pemutaran" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
          <option value={0.75}>0,75×</option><option value={1}>1×</option><option value={1.5}>1,5×</option><option value={2}>2×</option>
        </select>
      </label>
    </div>
    <div className="trace-timeline">
      <label htmlFor={id}>Langkah <strong>{index + 1} / {last + 1}</strong></label>
      <input id={id} type="range" min={0} max={last} value={index} aria-valuetext={'Langkah ' + (index + 1) + ': ' + frame.title} onChange={(e) => seek(Number(e.target.value))}/>
    </div>
    <div className="trace-scene" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
      <p className="trace-current">LANGKAH {String(index + 1).padStart(2,'0')}</p>
      <h4>{frame.title}</h4>
      <p>{frame.explanation}</p>
    </div>
    <div className="trace-lanes">
      {frame.lanes.map((lane, pos) => (
        <div className={'trace-lane' + (frame.activeLane === pos ? ' trace-lane-active' : '')} key={lane.name + '-' + pos}>
          <div className="trace-lane-heading"><span>{String(pos + 1).padStart(2,'0')}</span><h5>{lane.name}</h5></div>
          <div className="trace-nodes">
            {lane.nodes.map((node, ni) => (
              <motion.div className={'trace-node ' + nodeTones[node.tone ?? 'value']}
                key={node.label + ':' + (node.value ?? '') + ':' + ni}
                initial={reduce ? false : { opacity:0, scale:0.96, y:5 }} animate={{ opacity:1, scale:1, y:0 }}
                transition={{ duration:reduce ? 0 : 0.24, delay:reduce ? 0 : Math.min(ni * 0.035,0.16) }}>
                <span>{node.label}</span>{node.value !== undefined && <code>{node.value}</code>}
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
    {frame.transfer && <motion.div className="trace-transfer" key={frame.transfer} initial={reduce ? false : {x:-7,opacity:0}} animate={{x:0,opacity:1}} transition={{duration:reduce ? 0 : .2}}><ArrowRight size={16} aria-hidden="true"/> {frame.transfer}</motion.div>}
    <div className="trace-readout">
      <div className="trace-code" aria-label="Kode Python">
        <div className="trace-panel-heading"><span>PYTHON</span><span>BARIS {frame.line}</span></div>
        <pre><code>{lines.map((line, k) => (
          <span key={k} className={'trace-line' + (k + 1 === frame.line ? ' trace-active-line' : '')} aria-current={k + 1 === frame.line ? 'step' : undefined}><span aria-hidden="true" className="trace-line-number">{k + 1}</span><span>{line || ' '}</span></span>
        ))}</code></pre>
      </div>
      <div className="trace-console">
        <div className="trace-panel-heading"><span><Terminal size={14} aria-hidden="true"/> KONSOL</span><span>OUTPUT</span></div>
        {frame.output?.length ? <pre>{frame.output.join('\n')}</pre> : <p>Belum ada output.</p>}
      </div>
    </div>
    <div className="trace-steps" role="group" aria-label="Lompat ke langkah">
      {scenario.steps.map((s,k)=><button type="button" key={k} aria-current={k===index ? 'step' : undefined} onClick={()=>seek(k)}><span>{String(k+1).padStart(2,'0')}</span>{s.title}</button>)}
    </div>
    {index === last && <section className="trace-check" aria-label="Prediksi dan cek">
      <p className="trace-eyebrow">CEK CEPAT</p>
      <h4>{scenario.check.question}</h4>
      <div className="trace-scenarios" role="group" aria-label="Jawaban cek cepat">
        {scenario.check.options.map((answer,k)=><button type="button" key={k} aria-pressed={pick===k} onClick={()=>setPick(k)}>{answer}</button>)}
      </div>
      {pick !== null && <p role="status"><strong>{pick===scenario.check.answer ? 'Tepat. ' : 'Belum tepat. '}</strong>{scenario.check.explanation}</p>}
    </section>}
  </>;
}
