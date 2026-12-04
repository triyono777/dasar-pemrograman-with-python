import React from 'react';
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame} from 'remotion';

const W=1280,H=720,FPS=24,dark='#172b2c',paper='#fff0d5',mint='#b5d5b6';
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>1-(1-clamp(x))**3;
const p=(left,top)=>({position:'absolute',left,top});
const box=(left,top,width,height,background,borderRadius=20)=>({...p(left,top),width,height,background,borderRadius});
const strokes={stroke:'#193739',strokeWidth:5,strokeLinejoin:'round',strokeLinecap:'round'};
const themes={
 road:{icon:'road',hint:'POSISI BERUBAH',color:'#e3a667'},lab:{icon:'dial',hint:'BACA DAN UBAH NILAI',color:'#93c9bc'},
 scholarship:{icon:'card',hint:'PERIKSA SYARAT',color:'#adadd8'},shop:{icon:'shop',hint:'ATURAN DI KASIR',color:'#e4ae64'},
 boxes:{icon:'boxes',hint:'ULANGI LANGKAH',color:'#df965d'},books:{icon:'books',hint:'TELUSURI URUTAN',color:'#cbaa75'},
 delivery:{icon:'truck',hint:'JALANKAN PROSES',color:'#98cba8'},print:{icon:'printer',hint:'PROSES PESANAN',color:'#b0cadf'},
 library:{icon:'books',hint:'PERIKSA KOLEKSI',color:'#b7aaed'},sport:{icon:'card',hint:'CATAT HASIL',color:'#c3d287'},
 robot:{icon:'robot',hint:'OBJEK MENJALANKAN AKSI',color:'#91cabc'},files:{icon:'folder',hint:'CEK DAN TANGANI HASIL',color:'#e8b672'}
};
function Illustration({name,w=270,x=0,y=0,scale=1,angle=0,s=0,a=1,color=paper}){
 return <svg viewBox="0 0 300 210" width={w} style={{...p(x,y),transform:'translateY('+(-4*Math.cos(s))+'px) rotate('+angle+'deg) scale('+scale+')',opacity:a,overflow:'visible'}} aria-hidden="true">
 <ellipse cx="151" cy="178" rx="110" ry="15" fill={dark} opacity=".17"/>
 <g {...strokes} fill={color}>
 {name==='road'&&<><path d="M41 172 100 61h108l51 111Z" fill="#648376"/><path d="m151 73-1 74" stroke="#faead0" strokeDasharray="10 12"/><g transform={'translate('+(42+19*Math.sin(s))+',0)'}><path d="m38 127 14-28h56l19 31v25H38z" fill={color}/><circle cx="59" cy="153" r="13" fill={dark}/><circle cx="109" cy="153" r="13" fill={dark}/><path d="m60 104-9 22h58l-13-22Z" fill="#fff2d6"/></g></>}
 {name==='dial'&&<><rect x="85" y="23" width="131" height="147" rx="20" fill="#e9f1d6"/><path d="M146 54h22v65a25 25 0 1 1-22 0z" fill="#fff0d5"/><circle cx="157" cy="141" r="15" fill="#d66f51" stroke="none"/><path d={'M157 142V'+(75+10*Math.sin(s))} stroke="#d66f51" strokeWidth="12"/><path d="M177 65h19m-19 19h11m-11 19h19"/></>}
 {name==='card'&&<><path d="M87 33h124v137H87z" fill="#fff1cb"/><rect x="118" y="20" width="64" height="24" rx="7" fill={color}/><path d="M116 72h62m-62 25h62m-62 28h46" stroke="#687e6e"/><circle cx="199" cy="136" r="30" fill={color}/><path d="m185 136 10 10 19-22" fill="none"/></>}
 {name==='shop'&&<><path d="M68 73h161v110H68z"/><path d="M63 77 80 41h139l18 36-10 20H71Z" fill="#df8f68"/><path d="M105 41 99 95m51-54v53m45-52 11 52" stroke="#fff1d4"/><path d="M91 115h61v46H91zm83 0h34v68h-34z" fill="#809f89"/></>}
 {name==='boxes'&&[0,1,2].map(k=><g key={k} transform={'translate('+(k*55)+' '+((k===1?-21:0)+5*Math.sin(s+k))+')'}><rect x="46" y="85" width="93" height="76" rx="8"/><path d="M84 85h18v35H84z" fill="#fff0d5"/><path d="M117 144h12"/></g>)}
 {name==='books'&&[0,1,2,3].map(k=><g key={k} transform={'translate('+(k*46)+' '+((k===2?-16:0)+4*Math.sin(s+k))+')'}><rect x="51" y={61+(k%2)*9} width="42" height={103-(k%2)*9} rx="5" fill={k%2?'#91b6a3':color}/><path d="M59 123h25m-25 14h25" strokeWidth="3"/></g>)}
 {name==='truck'&&<g transform={'translate('+(14*Math.sin(s))+',0)'}><rect x="36" y="66" width="141" height="83" rx="10"/><path d="M177 83h53l40 36v29h-93z" fill="#89aa93"/><path d="M207 94h16l22 22h-38z" fill="#fff0d5"/><circle cx="80" cy="151" r="18" fill={dark}/><circle cx="221" cy="151" r="18" fill={dark}/><path d="M63 92h72m-72 20h56" stroke="#fff0d5"/></g>}
 {name==='printer'&&<><path d="M113 31h79v51h-79z" fill="#fff0d5"/><rect x="65" y="70" width="169" height="91" rx="14"/><path d="M97 118h106v15H97z" fill={dark}/><path d="m109 126 81 0v28h-81z" fill="#fff0d5"/><circle cx="209" cy="93" r="6" fill="#75aa89"/></>}
 {name==='robot'&&<><path d="M151 42V22m-13 0h26"/><rect x="83" y="48" width="137" height="81" rx="18"/><rect x="107" y="69" width="87" height="34" rx="9" fill={dark}/><circle cx="132" cy="86" r="5" fill="#ffe2a8" stroke="none"/><circle cx="171" cy="86" r="5" fill="#ffe2a8" stroke="none"/><rect x="105" y="132" width="93" height="42" rx="10" fill="#f0c384"/><path d="M104 145 73 132m126 13 29-14"/></>}
 {name==='folder'&&<><path d="M57 164V55h81l26 23h80v86Z"/><path d="M89 125V40h80l24 24v61z" fill="#fff0d5"/><path d="M104 80h67m-67 19h51" stroke="#7b9685"/><path d="M57 164 75 99h185l-17 65z" fill="#e3aa69"/></>}
 <path d="M52 189h196" opacity=".12" strokeWidth="2"/>
 </g></svg>;
}
function syntax(line){
 return line.split(/(#[^\n]*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d[\d_.]*\b|\b(?:def|return|for|in|while|if|else|elif|class|try|except|finally|raise|from|import|break|continue|lambda|and|or|not|True|False|None|print|input|range|super|len|sum|int|float|set|list|dict)\b)/g).map((s,i)=><span key={i} style={{color:/^#/.test(s)?'#a8c5b9':/^['"]/.test(s)?'#b9e4af':/^\d/.test(s)?'#ffd78c':/^(print|input|range|super|len|sum|int|float|set|list|dict)$/.test(s)?'#a9dbed':/^(def|return|for|in|while|if|else|elif|class|try|except|finally|raise|from|import|break|continue|lambda|and|or|not|True|False|None)$/.test(s)?'#f7a76c':'#fff3dd'}}>{s}</span>)
}
function RecursionRack({beat,u,answer,accent}){
  const stage=beat===1?Math.floor(clamp(u*.99)*4):0;
  const returned=beat===3?Math.floor(clamp(u*1.22)*4):0;
  const visible=beat===1?4-stage:beat===2?(u<.35?1:0):beat===3?returned:beat===5?(answer?5:0):4;
  const bags=beat===4||(beat===5&&answer&&u>.87), total=beat===3?[0,1,3,6,10][returned]:null;
  return <svg viewBox="0 0 360 155" width={360} style={p(50,108)} aria-hidden="true">
   <path d="M48 141h264" stroke="#9ead93" strokeWidth="4" strokeLinecap="round"/>
   {bags?(beat===4?[3,3,3,1]:[3,3,3,3,3]).map((n,i)=><g key={i} transform={'translate('+(25+i*63)+' 0)'} opacity={ease(u*5-i*.30)}>
     <path d="M9 85 15 50h35l6 35-3 38H12z" stroke="#183736" strokeWidth="3" fill="#eac4a3"/>
     {Array.from({length:n},(_,k)=><rect key={k} x={22} y={83+k*11} width="21" height="8" rx="2" fill="#326959"/>)}
    </g>):visible===0?<text x="180" y="103" textAnchor="middle" fill="#24493b" fontSize="23" fontWeight="800">{beat===5?'?':'0 kotak'}</text>:
     Array.from({length:visible},(_,row)=>Array.from({length:row+1},(_,col)=>{
      let show=!(beat===1&&u<.25&&row===visible-1);
      return <g key={row*8+col} transform={'translate('+(180-(row+1)*22+col*44)+' '+(134-(visible-row)*23)+')'} opacity={show?1:.48}>
       <rect width="39" height="20" rx="4" fill={accent} stroke="#274137" strokeWidth="2"/>
       <path d="M17 1h5v8h-5z" fill="#fff0d5"/>
      </g>;
     }))}
   {total!=null&&<text x="298" y="58" textAnchor="middle" fill="#24493b" fontSize="23" fontWeight="850">Σ {total}</text>}
  </svg>
}
function Film({episode}){
 const t=useCurrentFrame()/FPS;
 const ep=episode, theme=themes[ep.theme]||themes.shop;
 const beatIndex=Math.max(0,ep.beats.findIndex(b=>t<b.end));
 const b=ep.beats[t>=ep.beats.at(-1).end?ep.beats.length-1:beatIndex],j=ep.beats.indexOf(b),q=t-b.start,d=b.end-b.start,u=q/d;
 const bg=j%3===0?dark:paper,ink=j%3===0?paper:dark,accent=ep.accent||theme.color,enter=ease(q/.54);
 const revealed=!b.question||u>=(b.reveal??.6), panel=revealed?b:b.question;
 const active=revealed?b.active:[], phase=b.question?clamp((u-(b.reveal??.6))/(1-(b.reveal??.6))):u;
 const focus=active.length?active[Math.min(active.length-1,Math.floor(clamp(phase*.999)*active.length))]:0;
 const code=ep.code.map((line,i)=>(revealed&&b.codeEdits?.[i+1])||line);
 const displayResult=ep.id===7&&j===3?[0,1,3,6,10][Math.floor(clamp(u*1.22)*4)]+' kotak':panel.result;
 const scroll=Math.max(0,Math.min(ep.code.length-8,(focus||1)-4));const result=ease((u-.26)*7);
 return <AbsoluteFill style={{background:bg,color:ink,fontFamily:'DejaVu Sans, Arial, sans-serif',overflow:'hidden'}}>
  <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(circle, '+ink+'44 1px, transparent 2px)',backgroundSize:'22px 22px',opacity:.27}}/>
  <div style={{...p(57,36),letterSpacing:3,fontWeight:800,fontSize:17}}>PYTHON LAB / MODUL {String(ep.id).padStart(2,'0')}</div>
  <div style={{...p(815,36),width:407,textAlign:'right',letterSpacing:2,fontSize:16,fontWeight:800}}>{ep.draft?'PRATINJAU TANPA NARASI':theme.hint} / {j+1}·{ep.beats.length}</div>
  <div style={{...p(57,87),fontSize:b.heading.length>34?46:54,fontWeight:860,letterSpacing:-2,opacity:.42+.58*enter}}>{b.heading}</div>
  <section style={{...box(55,173,459,408,'#eae1ba'),color:dark,border:'1px solid #8c9878',boxShadow:'0 8px 0 #2942372d',overflow:'hidden'}}>
    <div style={{...box(17,15,141,30,'#224541',9),textAlign:'center',color:paper,fontSize:14,lineHeight:'30px',fontWeight:850,letterSpacing:1}}>KASUS NYATA</div>
    <div style={{...p(20,63),width:419,fontSize:b.action.length>37?24:27,fontWeight:800,lineHeight:1.1}}>{b.action}</div>
    {ep.id===7?<RecursionRack beat={j} u={u} answer={revealed} accent={theme.color}/>:<><div style={{...box(61,190,337,8,'#879b8290',8)}}/>
    <Illustration name={theme.icon} x={91+23*(enter-1)} y={103} w={278} s={q*2.1+j*.4} color={theme.color} scale={.88+.12*enter}/></>}
    {panel.items.map((v,k)=>{const e=ease((q-k*.13)/.53),w=126,gap=9,left=(459-(panel.items.length*w+(panel.items.length-1)*gap))/2+k*(w+gap);return <div key={k} style={{...box(left,272+18*(1-e),w,45,k===active.indexOf(focus)%panel.items.length?'#fff1cf':'#f6eed6',10),border:'1px solid #9ba587',textAlign:'center',lineHeight:'44px',fontSize:v.length>9?16:19,fontWeight:750,whiteSpace:'nowrap',opacity:e}}>{v}</div>})}
    <div style={{...box(16,340+9*(1-result),427,51,'#264540',11),display:'grid',placeItems:'center',fontSize:displayResult.length>28?19:24,color:'#fff0d5',fontWeight:850,opacity:result}}>{displayResult}</div>
  </section>
  <svg viewBox="0 0 50 50" width="47" style={p(525,347)}><circle cx="25" cy="25" r={16+7*enter} fill={accent}/><path d="M12 25h26m-9-9 9 9-9 9" fill="none" stroke={dark} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
  <section style={{...box(582,173,643,408,'#132d32'),color:'#f6ecd6',border:'1px solid #85a08a',boxShadow:'0 8px 0 #29423740'}}>
    <div style={{...p(18,18),color:accent,fontWeight:850,letterSpacing:1.6,fontSize:17}}>KODE PYTHON</div>
    <div style={{...p(447,19),width:175,textAlign:'right',color:mint,fontSize:14,fontWeight:700}}>BARIS {focus||'—'} / {ep.code.length}</div>
    <div style={{...p(14,55),width:615,paddingTop:9,borderTop:'1px solid #799b8b55'}}>
    {code.slice(scroll,scroll+8).map((line,k)=>{const i=scroll+k+1,h=focus===i,related=active.includes(i);return <div key={i} style={{height:38,display:'flex',alignItems:'center',borderLeft:'3px solid '+(h?accent:'transparent'),background:h?'#48604f':related?'#294447':'transparent',borderRadius:5,font:'21px DejaVu Sans Mono,monospace',whiteSpace:'pre'}}>
     <span style={{width:42,textAlign:'center',flexShrink:0,color:h?'#ffe8aa':'#b6c7bb',fontSize:14}}>{i}</span><code>{syntax(line)}</code>
    </div>})}
    </div>
  </section>
  <div style={{...p(55,600),width:1170,borderTop:'1px solid '+ink+'44'}}/>
  <div style={{...p(55,635),width:197,display:'flex',gap:6}}>{ep.beats.map((_,k)=><span key={k} style={{height:5,width:25,borderRadius:6,background:k===j?accent:ink+'44'}}/>)}</div>
  <div style={{...p(229,621),width:941,display:'flex',justifyContent:'center'}}><div style={{background:dark,color:'white',padding:'8px 14px',borderRadius:7,fontSize:26,lineHeight:1.17,fontWeight:700,textAlign:'center'}}>{panel.caption}</div></div>
  <div style={box(0,714,W*clamp(t/ep.beats.at(-1).end),6,accent,0)}/>
 </AbsoluteFill>;
}
registerRoot(()=> <Composition id="CaseCode" component={Film} width={W} height={H} fps={FPS}
 durationInFrames={240} calculateMetadata={({props})=>({durationInFrames:Math.round(props.episode.beats.at(-1).end*FPS)})}/>);
