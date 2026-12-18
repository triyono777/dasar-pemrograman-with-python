import { OopInfographic } from './OopInfographic';
import { useEffect, useState } from 'react';
import { AArrowUp, ArrowRight, Bike, BookOpen, Box, BusFront, ChartNoAxesColumn, CheckCircle2, ChevronLeft, ChevronRight, CircleStop, Clock3, Coffee, Coins, CupSoda, FileText, Flag, GitFork, Hash, KeyRound, LayoutGrid, LockKeyhole, Pause, Play, Plug, Printer, ReceiptText, RotateCcw, Route, ScanLine, Search, Share2, ShoppingBag, SkipForward, Stamp, Tag, Ticket, ToggleLeft, TrainFront, Trash2, TriangleAlert, UserRound, UsersRound, Utensils, Wrench } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { VisualCase, VisualFrame, VisualIcon, VisualLesson, VisualPlot } from '../data/visualLessons';
import './visualConcept.css';

const icons = {
  route: Route, clock: Clock3, flag: Flag, tag: Tag, box: Box, number: Hash, text: AArrowUp,
  toggle: ToggleLeft, meter: ChartNoAxesColumn, coin: Coins, check: CheckCircle2, ticket: Ticket,
  split: GitFork, bag: ShoppingBag, stamp: Stamp, skip: SkipForward, stop: CircleStop, cup: Coffee,
  kettle: CupSoda, receipt: ReceiptText, plate: Utensils, slices: LayoutGrid, share: Share2,
  book: BookOpen, shelf: LayoutGrid, lock: LockKeyhole, key: KeyRound, bin: Trash2, dots: UsersRound,
  search: Search, person: UserRound, bike: Bike, bell: Printer, bus: BusFront, train: TrainFront,
  plug: Plug, warn: TriangleAlert, tool: Wrench, paper: FileText, basket: ShoppingBag,
} satisfies Record<VisualIcon, typeof Box>;

const fmt = new Intl.NumberFormat('id-ID', {maximumFractionDigits:2});
const themes = ['#0a7381','#2462ad','#96511d','#86511f','#5b4591','#a04f25','#50439e','#0b6660','#7c442d','#285a9c','#246256','#704298','#a14b3a'];

export function VisualConceptView({lesson,moduleId,onOpenTrace}: {lesson:VisualLesson;moduleId:number;onOpenTrace?:()=>void}) {
  const [selected,setSelected] = useState(0);
  const StampIcon=icons[lesson.seed];
  const num=String(moduleId).padStart(2,'0');
  return (
    <section className="visual-concept" style={{'--vc-accent':themes[moduleId-1] ?? themes[0]} as React.CSSProperties} aria-label="Konsep Bergambar">
      <header className="vc-hero">
        <div className="vc-head-copy">
          <p className="vc-kicker">MODUL {num} <span>·</span> BELAJAR TANPA KODE</p>
          <h3>{lesson.title}</h3>
          <p className="vc-question">{lesson.question}</p>
        </div>
        <div className="vc-cover" aria-hidden="true">
          <span className="vc-cover-orbit"></span>
          <span className="vc-cover-icon"><StampIcon strokeWidth={1.7}/></span>
          <span className="vc-cover-caption">{lesson.coloredLabel}</span>
        </div>
      </header>
      <div className="vc-body">
        <div className="vc-pick">
          <p className="vc-label">1 <span>Pilih yang ingin dicoba</span></p>
          <div className="vc-options" role="group" aria-label="Pilih contoh bergambar">
            {lesson.cases.map((entry,k)=><button type="button" key={entry.label} aria-pressed={selected===k} onClick={()=>setSelected(k)}>{entry.label}</button>)}
          </div>
        </div>
        <VisualPlayer key={selected} example={lesson.cases[selected]} lesson={lesson}/>
        <OopInfographic moduleId={moduleId}/>
        <div className="vc-bridge">
          <div>
            <p className="vc-kicker">JEMBATAN KE PYTHON</p>
            <h4>Ide di balik cerita</h4>
            <p>{lesson.takeaway}</p>
          </div>
          {onOpenTrace&&<button type="button" className="vc-trace" onClick={onOpenTrace}><ScanLine size={16} aria-hidden="true"/> Lihat Animasi Kode <ArrowRight size={16} aria-hidden="true"/></button>}
          <dl>{lesson.terms.map(([term,meaning])=><div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}

function VisualPlayer({example,lesson}:{example:VisualCase;lesson:VisualLesson}) {
  const [position,setPosition]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [pick,setPick]=useState<number|null>(null);
  const reduced=useReducedMotion();
  const last=example.steps.length-1;
  const frame=example.steps[position];
  const go=(n:number)=>{setPlaying(false);setPosition(Math.max(0,Math.min(n,last)));};

  useEffect(()=>{
    if(!playing) return;
    const pauseHidden=()=>{if(document.hidden)setPlaying(false);};
    document.addEventListener('visibilitychange',pauseHidden);
    const timer=window.setTimeout(()=>{
      const next=position+1;
      setPosition(next);
      if(next>=last)setPlaying(false);
    },Math.max(3850,Math.min(frame.explain.length*43,7500)));
    return ()=>{
      document.removeEventListener('visibilitychange',pauseHidden);
      window.clearTimeout(timer);
    };
  },[playing,position,last,frame.explain.length]);

  return <>
    <div className="vc-steps-section">
      <p className="vc-label">2 <span>Ikuti ceritanya</span></p>
      <div className="vc-controls">
        <button type="button" aria-label="Gambar sebelumnya" disabled={position===0} onClick={()=>go(position-1)}><ChevronLeft size={18} aria-hidden="true"/></button>
        <button type="button" className="vc-play" onClick={()=>{if(playing)setPlaying(false);else{if(position===last)setPosition(0);setPlaying(true);}}}>
          {playing?<Pause size={16} aria-hidden="true"/>:<Play size={16} aria-hidden="true"/>}{playing?'Jeda':'Putar Otomatis'}
        </button>
        <button type="button" disabled={position===last} onClick={()=>go(position+1)}>Gambar Berikutnya <ChevronRight size={17} aria-hidden="true"/></button>
        <button type="button" aria-label="Ulangi cerita" onClick={()=>{go(0);setPick(null);}}><RotateCcw size={17} aria-hidden="true"/></button>
      </div>
      <div className="vc-progress" aria-label="Pilih langkah cerita" role="group">
        {example.steps.map((item,i)=><button type="button" key={item.title} aria-current={i===position?'step':undefined} onClick={()=>go(i)}><span>{String(i+1).padStart(2,'0')}</span><span>{item.title}</span></button>)}
      </div>
      <figure className="vc-figure">
        <figcaption className="vc-scene-caption" aria-live={playing?'off':'polite'} aria-atomic="true">
          <div className="vc-caption-count" aria-hidden="true">{String(position+1).padStart(2,'0')}<small>/{example.steps.length}</small></div>
          <div><h4>{frame.title}</h4><p>{frame.explain}</p></div>
        </figcaption>
        <Diagram frame={frame} index={position} reduced={!!reduced}/>
        {frame.plot && <Plot key={frame.plot.title} chart={frame.plot} reduced={!!reduced}/>}
      </figure>
    </div>
    {position===last && <section className="vc-quiz" aria-label="Cek pemahaman visual">
      <p className="vc-label">3 <span>Cek pemahaman</span></p>
      <h4>{lesson.quiz.question}</h4>
      <div className="vc-options" role="group" aria-label="Jawaban visual">
        {lesson.quiz.options.map((option,i)=><button type="button" key={option} aria-pressed={pick===i} onClick={()=>setPick(i)}>{option}</button>)}
      </div>
      {pick!==null&&<p className="vc-feedback" role="status"><strong>{pick===lesson.quiz.correct?'Tepat. ':'Coba lihat lagi. '}</strong>{lesson.quiz.feedback}</p>}
    </section>}
  </>;
}

function Diagram({frame,index,reduced}:{frame:VisualFrame;index:number;reduced:boolean}) {
  const layout=frame.layout??'flow';
  return (
    <div className={'vc-art vc-art-'+layout} key={index}>
      {layout==='path' && <svg className="vc-branch" viewBox="0 0 600 96" aria-hidden="true" focusable="false" preserveAspectRatio="none">
        <path d={frame.art.length===2?'M300 4 V20 H150 V82 M300 20 H450 V82':'M300 4 V82 M300 20 H100 V82 M300 20 H500 V82'} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 6"/>
        <circle cx="300" cy="6" r="5" fill="currentColor"/>
      </svg>}
      {frame.art.map(([icon,label,value,tone],i)=>{
        const Icon=icons[icon];
        return <div className="vc-item-wrap" key={label}>
          <motion.div className={'vc-item vc-item-'+(tone??'plain')} initial={reduced?false:{y:8,opacity:0,scale:.965}} animate={{y:0,opacity:1,scale:1}} transition={{duration:reduced?0:.32,delay:reduced?0:i*.085}}>
            <span className="vc-symbol"><Icon strokeWidth={1.7} aria-hidden="true"/></span>
            <div><p>{label}</p>{value&&<strong>{value}</strong>}</div>
          </motion.div>
          {(layout==='flow'||layout==='stack')&&i<frame.art.length-1&&<span className="vc-wire" aria-hidden="true"><ArrowRight size={19}/></span>}
        </div>;
      })}
    </div>
  );
}

function Plot({chart,reduced}:{chart:VisualPlot;reduced:boolean}) {
  return (
    <div className="vc-plot" role="group" aria-label={chart.title}>
      <p className="vc-plot-heading">{chart.title}</p>
      {chart.kind==='bars' ?
        <div className="vc-bars">{chart.bars.map(([label,val])=><div key={label} className="vc-bar-row">
          <span>{label}</span><div className="vc-bar-track" aria-hidden="true"><motion.div initial={reduced?false:{width:0}} animate={{width:(100*val/chart.max)+'%'}} transition={{duration:reduced?0:.4}}/></div><strong>{fmt.format(val)} {chart.unit}</strong>
        </div>)}</div>:
        <div className="vc-tiles">{chart.tiles.map(([position,desc,mode])=><div className={'vc-tile vc-tile-'+mode} key={position}><span>Posisi {position}</span><strong>{desc}</strong>{mode==='hit'&&<small>Dipilih</small>}{mode==='active'&&<small>Dicek</small>}{mode==='skip'&&<small>Dilewati</small>}</div>)}</div>}
    </div>
  );
}
