import {parseNotam,type ResolvedScore} from '../notam/core.js';
import {parseScore,type Score,type Track} from '../music/score';
import {MAX_STEPS,rational,fmt,num,mul,div,abs,commonMultiple,whole,fraction,type Timing} from '../music/timing';
import {intentProfiles} from '../music/intent';
import {scheduleNotam} from '../music/notam-audio';

const example='BPM120 4R4 K4c4 I(suave,intenso) X(alegre,sereno) S(4(c d e)4,2(g f e)4) i1 x2 (s1 s2)';
const examples:[string,string][]=[
 ['Escala','BPM120 R4 4(c d e f g a b c5)4'],['Acordes','BPM120 R4 4(ceg fac gbD ceg)4'],
 ['Sequência e paralelo','BPM120 R4 [4(c d e f)4 4(c g c5 g4)3]'],['Herança','BPM120 R4 4(c d 2e f5)4'],
 ['Intenção e expressão','BPM120 R4 I(suave) X(sereno) ix1 4(c d e)4'],['Staccato','BPM120 R4 ts(4(c d e f)4)'],
 ['Vibrato','BPM120 R4 tv(4(e g a)4)'],['Tremolo','BPM120 R4 tt(4(c e g)4)'],
 ['Técnicas simultâneas','BPM120 R4 tsv(4(e g)4)'],['Técnicas aninhadas','BPM120 R4 ts(4e4 tv(4g4) 4a4)'],
 ['Slide ascendente','BPM120 R4 tS{4e4 4g4 4a4}'],['Slide descendente','BPM120 R4 tS{4a4 4g4 4e4}'],
 ['Transição composta','BPM120 R4 tS{4(e g e a)4}'],['Transição com vibrato','BPM120 R4 tS{4e4 tv(4g4) 4a4}'],
 ['T parametrizada','BPM120 R4 T: vibrato(rate=5Hz,depth=20ct); t1(4(e g)4)'],
 ['Composição combinada','BPM120 R4 I(suave) X(sereno) ix1 (ts(4e4) tv(4g4) tS{4a4 4g4 4e4})']
];
export function project(r:ResolvedScore):Score{
 if(r.transitions.length||r.events.some(e=>e.techniques?.length))throw Error('Esta projeção ainda não preserva técnicas ou transições. A fonte NOTAM permanece disponível.');
 const b=r.bpm?rational(r.bpm):null;
 let upm=rational(r.normalizedUpm);
 // Refine to include the declared authorial ratio and metric grid, without moving any event.
 if(r.upm)upm=commonMultiple(upm,rational(r.upm));
 if(b&&r.figure){const figure=rational(r.figure);upm=commonMultiple(upm,mul(b,mul(figure,fraction(16n))));if(r.key)upm=commonMultiple(upm,mul(b,div(mul(figure,fraction(BigInt(r.key.denominator))),fraction(BigInt(r.key.numerator)))))}
 const timing:Timing={bpm:r.bpm,upm:fmt(upm),ratio:r.ratio?(r.domain===-1?'-':'')+r.ratio:null,figure:r.figure,meter:r.key};
 const bpm=b?num(b):120; // display fallback only; timing.bpm remains null for UPM-only source
 const exactSteps=(s:string)=>whole(div(mul(rational(s),upm),fraction(60n)));
 const steps=exactSteps(r.total);if(steps<1||steps>MAX_STEPS)throw Error('Grade normalizada excede '+MAX_STEPS+' passos visuais; reprodução NOTAM permanece disponível.');
 const tracks=new Map<string,Track>();
 for(const e of r.events){
   if(e.kind==='pause')continue;
   const step=exactSteps(e.at),length=exactSteps(e.duration);
   let t=tracks.get(e.path);if(!t){t={name:'Voz '+e.path,program:0,drums:false,volume:80,notes:[],intentions:[],expressions:[]};tracks.set(e.path,t)}
   for(const pitch of e.pitches){if(pitch<0||pitch>127)throw Error('Altura fora do intervalo MIDI.');if(t.notes.some(v=>v.pitch===pitch&&v.step<step+length&&step<v.step+v.length))throw Error('Sobreposição de mesma altura na grade visual.');t.notes.push({pitch,step,length,velocity:90})}
   if(e.intention)t.intentions!.push({text:e.intention,step,offset:0,duration:length,intensity:0,profile:Object.hasOwn(intentProfiles,e.intention)?e.intention:'neutro'});
   if(e.expression!==null)t.expressions!.push({text:e.expression,step,offset:0,duration:length,intensity:0});
 }
 if(tracks.size>8)throw Error('Mais de oito ramos na grade visual.');
 return parseScore({version:1,bpm,timing,steps,tracks:tracks.size?[...tracks.values()]:[{name:'Pausas',program:0,drums:false,volume:80,notes:[]}]});
}
export function mountNotam(open:HTMLElement,stopLegacy:()=>void,importScore:(s:Score)=>void){
 const dialog=document.createElement('dialog');dialog.className='notam-dialog';
 dialog.innerHTML='<div class="sectionbar"><h2>NOTAL · NOTAM integral</h2><button data-close>Fechar ×</button></div><div class="sectionbar"><button data-validate>Validar</button><button data-play>▶ Ouvir / reiniciar</button><button data-pause>Ⅱ Pausar / continuar</button><button data-stop>■ Parar</button><span data-position aria-label="Posição de reprodução">0.00 s</span><button data-import>Abrir no Code / Partitura</button><button data-save>Salvar .notam</button><label>Abrir <input data-file type="file" accept=".notam,.txt,text/plain"></label><label>Exemplos <select data-examples><option value="">Escolher exemplo</option></select></label></div><label><input data-experimental-transition type="checkbox"> Perfil experimental de slide: interpolação linear e sustentação final</label><textarea aria-label="Expressão NOTAM integral" spellcheck="false"></textarea><output role="status"></output><div class="notam-result"></div><p>NOTAM é a fonte autoral. A projeção na grade dinâmica é uma cópia de trabalho, não uma conversão reversível. Intenções e expressões livres são preservadas aqui, mas ainda não têm interpretação acústica normativa. Letras permanecem fora do protocolo nesta revisão.</p>';
 document.body.append(dialog);
 const get=<T extends HTMLElement=HTMLElement>(s:string)=>dialog.querySelector<T>(s)!;
 const area=get<HTMLTextAreaElement>('textarea'),out=get('output'),result=get('.notam-result');
 area.value=example;
 const exampleSelector=get<HTMLSelectElement>('[data-examples]');examples.forEach(([label],i)=>{const option=document.createElement('option');option.value=String(i);option.textContent=label;exampleSelector.append(option)});
 let resolved:ResolvedScore|null=null,ctx:AudioContext|null=null,nodes:AudioScheduledSourceNode[]=[],generation=0,finishAt=0,finish:ReturnType<typeof setTimeout>|undefined,positionTimer:ReturnType<typeof setInterval>|undefined;
 function stop(){generation++;if(finish!==undefined)clearTimeout(finish);finish=undefined;if(positionTimer!==undefined)clearInterval(positionTimer);positionTimer=undefined;get('[data-position]').textContent='0.00 s';for(const o of nodes){try{o.stop()}catch{}o.disconnect()}nodes=[];}
 function validate(){stop();resolved=null;result.replaceChildren();try{
   const r=parseNotam(area.value);resolved=r;out.textContent='Válido no núcleo experimental · '+(r.transitions.length?'referência nominal ': '')+r.total+' s · MDUM '+r.mdum+' s · UPM normalizada '+r.normalizedUpm+(r.diagnostics.length?' · '+r.diagnostics.map(d=>d.message).join(' '):'');
   const info=document.createElement('p');info.textContent='BPM '+(r.bpm??'—')+' · UPM '+(r.upm??'—')+' · compasso '+(r.key?r.key.numerator+'/'+r.key.denominator:'—')+' · duração do compasso '+(r.measure??'—');result.append(info);
   const table=document.createElement('table'),head=document.createElement('tr');for(const value of ['Ramo','Code','Início (s)','Duração (s)','Intenção','Expressão']){const h=document.createElement('th');h.textContent=value;head.append(h)}table.append(head);
   for(const e of r.events.slice(0,2000)){const row=document.createElement('tr');for(const value of [e.path,e.kind==='pause'?'p':e.tones.join(' '),e.at,e.duration,e.intention??'—',e.expression??'—']){const cell=document.createElement('td');cell.textContent=value;row.append(cell)}table.append(row)}result.append(table);if(r.events.length>2000)result.append('Exibindo os primeiros 2.000 eventos.');
   for(const transition of r.transitions){const p=document.createElement('p');p.textContent='Transição '+transition.source+': '+transition.states.map(s=>s.tones.join(' ')).join(' → ')+' · referência nominal '+transition.nominalDuration+' s';result.append(p)}
   return r;
 }catch(e){out.textContent=String(e);return null}}
 area.oninput=()=>{stop();resolved=null;result.replaceChildren();out.textContent='Fonte alterada. Valide novamente.'};
 exampleSelector.onchange=()=>{if(exampleSelector.value==='')return;area.value=examples[Number(exampleSelector.value)][1];validate()};
 open.onclick=()=>{stopLegacy();dialog.showModal();validate()};
 get('[data-close]').onclick=()=>dialog.close();dialog.addEventListener('close',stop);dialog.addEventListener('cancel',stop);
 get('[data-validate]').onclick=()=>{validate()};
 get('[data-stop]').onclick=()=>{stop();out.textContent='Reprodução interrompida.'};
 function scheduleFinish(){if(!ctx)return;finish=setTimeout(()=>{stop();out.textContent='Reprodução concluída.'},Math.max(0,(finishAt-ctx.currentTime)*1000))}
 get('[data-pause]').onclick=async()=>{if(!ctx||!nodes.length)return;try{if(ctx.state==='running'){await ctx.suspend();if(finish!==undefined)clearTimeout(finish);finish=undefined;out.textContent='Reprodução pausada.'}else if(ctx.state==='suspended'){await ctx.resume();scheduleFinish();out.textContent='Reprodução retomada.'}}catch(e){out.textContent=String(e)}};
 get('[data-play]').onclick=async()=>{const r=validate();if(!r)return;stopLegacy();if(!Number.isFinite(r.totalSeconds)||r.totalSeconds>600||r.events.reduce((a,e)=>a+e.pitches.length,0)>4000){out.textContent='Limite experimental de reprodução: 600 segundos / 4.000 notas.';return}
   if(r.events.some(e=>e.pitches.some(p=>p<0||p>127)||!Number.isFinite(e.durationSeconds)||e.durationSeconds<=0)){out.textContent='Altura ou duração fora da faixa de reprodução.';return}
   const ticket=generation;try{ctx??=new AudioContext();await ctx.resume();if(ticket!==generation)return;const base=ctx.currentTime+.06;nodes=scheduleNotam(ctx,r,base,get<HTMLInputElement>('[data-experimental-transition]').checked);out.textContent=r.transitions.length?'Reproduzindo com perfil experimental de slide (linear, sustentação final).':'Reproduzindo com perfil sonoro experimental.';finishAt=base+r.totalSeconds+.02;positionTimer=setInterval(()=>{if(ctx)get('[data-position]').textContent=Math.min(r.totalSeconds,Math.max(0,ctx.currentTime-base)).toFixed(2)+' / '+r.totalSeconds.toFixed(2)+' s'},100);scheduleFinish()}catch(e){stop();out.textContent=String(e)}};
 get('[data-import]').onclick=()=>{const r=validate();if(!r)return;try{const score=project(r);if(!confirm('Criar cópia visual de trabalho? Substitui o arranjo atual. A fonte NOTAM permanece neste painel.'))return;importScore(score);dialog.close()}catch(e){out.textContent=String(e)}};
 get('[data-save]').onclick=()=>{const url=URL.createObjectURL(new Blob([area.value],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='composicao.notam';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 const file=get<HTMLInputElement>('[data-file]');file.onchange=async()=>{const f=file.files?.[0];if(!f)return;if(f.size>100000){out.textContent='Arquivo acima do limite experimental.';return}area.value=await f.text();file.value='';validate()};
}
