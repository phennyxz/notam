import {parseScripton as parseNotam,expandScripton,normalizeScripton,type ResolvedScore} from '../notam/core.js';
import {parseScore,type Score,type Track} from '../music/score';
import {MAX_STEPS,rational,fmt,num,mul,div,abs,commonMultiple,whole,fraction,type Timing} from '../music/timing';
import {intentProfiles} from '../music/intent';

const example='BPM120;4R-1;ts(4(e f 8(d a))4)';
export function project(r:ResolvedScore):Score{
 if(r.events.some(e=>e.techniques.length))throw Error('Projeção de técnicas ainda não implementada; a fonte permanece no painel.');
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
   // Only known expression names are representable in the legacy editor. Free descriptors stay in NOTAM.
   if(e.expression&&['normal','legato','staccato','accent','crescendo','decrescendo','vibrato','tremolo','slide'].includes(e.expression))t.expressions!.push({kind:e.expression,step,offset:0,duration:length,intensity:0});
 }
 if(tracks.size>8)throw Error('Mais de oito ramos na grade visual.');
 return parseScore({version:1,bpm,timing,steps,tracks:tracks.size?[...tracks.values()]:[{name:'Pausas',program:0,drums:false,volume:80,notes:[]}]});
}
export function mountNotam(open:HTMLElement,stopLegacy:()=>void,importScore:(s:Score)=>void){
 const dialog=document.createElement('dialog');dialog.className='notam-dialog';
 dialog.innerHTML='<div class="sectionbar"><h2>NOTAL · Scripton Core alpha</h2><button data-close>Fechar ×</button></div><div class="sectionbar"><button data-validate>Validar</button><button data-play>▶ Ouvir nominal</button><button data-stop>■ Parar</button><button data-import>Abrir no Code / Partitura</button><button data-save>Salvar .scripton</button><label>Abrir <input data-file type="file" accept=".scripton,.notam,.txt,text/plain"></label></div><textarea aria-label="Entrada autoral Scripton" spellcheck="false"></textarea><output role="status"></output><div class="notam-result"></div><p>Scripton é a fonte autoral. A projeção na grade dinâmica é uma cópia de trabalho, não uma conversão reversível. Intenções e expressões livres são preservadas aqui, mas ainda não têm interpretação acústica normativa. Letras permanecem fora do protocolo nesta revisão.</p>';
 document.body.append(dialog);
 const get=<T extends HTMLElement=HTMLElement>(s:string)=>dialog.querySelector<T>(s)!;
 const area=get<HTMLTextAreaElement>('textarea'),out=get('output'),result=get('.notam-result');
 area.value=example;
 let resolved:ResolvedScore|null=null,ctx:AudioContext|null=null,nodes:OscillatorNode[]=[],generation=0,finish:ReturnType<typeof setTimeout>|undefined;
 function stop(){generation++;if(finish!==undefined)clearTimeout(finish);finish=undefined;for(const o of nodes){try{o.stop()}catch{}o.disconnect()}nodes=[];}
 function validate(){stop();resolved=null;result.replaceChildren();try{
   const r=parseNotam(area.value);resolved=r;out.textContent='Resolvido pelo Scripton Core alpha · '+r.total+' s · MDUM '+r.mdum+' s · UPM normalizada '+r.normalizedUpm;
   for(const [title,value] of [['Resolução explícita',expandScripton(area.value)],['Normalização',normalizeScripton(area.value)]]){const h=document.createElement('h3');h.textContent=title;const pre=document.createElement('pre');pre.textContent=value;pre.style.whiteSpace='pre-wrap';result.append(h,pre)}
   const info=document.createElement('p');info.textContent='BPM '+(r.bpm??'—')+' · UPM '+(r.upm??'—')+' · compasso '+(r.key?r.key.numerator+'/'+r.key.denominator:'—')+' · duração do compasso '+(r.measure??'—');result.append(info);
   const table=document.createElement('table'),head=document.createElement('tr');for(const value of ['Ramo','Code','Início (s)','Duração (s)','Intenção','Expressão','Técnicas']){const h=document.createElement('th');h.textContent=value;head.append(h)}table.append(head);
   for(const e of r.events.slice(0,2000)){const row=document.createElement('tr');for(const value of [e.path,e.kind==='pause'?'p':e.tones.join(' '),e.at,e.duration,e.intention??'—',e.expression??'—',e.techniques.join(', ')||'—']){const cell=document.createElement('td');cell.textContent=value;row.append(cell)}table.append(row)}result.append(table);if(r.events.length>2000)result.append('Exibindo os primeiros 2.000 eventos.');
   return r;
 }catch(e){out.textContent=String(e);return null}}
 area.oninput=()=>{stop();resolved=null;result.replaceChildren();out.textContent='Fonte alterada. Valide novamente.'};
 open.onclick=()=>{stopLegacy();dialog.showModal();validate()};
 get('[data-close]').onclick=()=>dialog.close();dialog.addEventListener('close',stop);dialog.addEventListener('cancel',stop);
 get('[data-validate]').onclick=()=>{validate()};
 get('[data-stop]').onclick=()=>{stop();out.textContent='Reprodução interrompida.'};
 get('[data-play]').onclick=async()=>{const r=validate();if(!r)return;stopLegacy();if(!Number.isFinite(r.totalSeconds)||r.totalSeconds>600||r.events.reduce((a,e)=>a+e.pitches.length,0)>4000){out.textContent='Limite experimental de reprodução: 600 segundos / 4.000 notas.';return}
   if(r.events.some(e=>e.pitches.some(p=>p<0||p>127)||!Number.isFinite(e.durationSeconds)||e.durationSeconds<=0)){out.textContent='Altura ou duração fora da faixa de reprodução.';return}
   const ticket=generation;try{ctx??=new AudioContext();await ctx.resume();if(ticket!==generation)return;const base=ctx.currentTime+.06;for(const e of r.events){for(const pitch of e.pitches){const o=ctx.createOscillator(),gain=ctx.createGain(),start=base+e.seconds,end=start+e.durationSeconds,peak=.10/Math.max(1,e.pitches.length);o.type='triangle';o.frequency.value=440*2**((pitch-69)/12);gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(peak,start+Math.min(.012,e.durationSeconds/3));gain.gain.setValueAtTime(peak,Math.max(start+Math.min(.012,e.durationSeconds/3),end-Math.min(.025,e.durationSeconds/3)));gain.gain.linearRampToValueAtTime(0,end);o.connect(gain);gain.connect(ctx.destination);o.onended=()=>{o.disconnect();gain.disconnect()};o.start(start);o.stop(end);nodes.push(o)}}out.textContent='Reproduzindo alturas e durações nominais; técnicas não realizadas neste perfil.';finish=setTimeout(()=>{stop();out.textContent='Reprodução concluída.'},(r.totalSeconds+.08)*1000)}catch(e){stop();out.textContent=String(e)}};
 get('[data-import]').onclick=()=>{const r=validate();if(!r)return;try{const score=project(r);if(!confirm('Criar cópia visual de trabalho? Substitui o arranjo atual. A fonte NOTAM permanece neste painel.'))return;importScore(score);dialog.close()}catch(e){out.textContent=String(e)}};
 get('[data-save]').onclick=()=>{const url=URL.createObjectURL(new Blob([area.value],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='composicao.scripton';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 const file=get<HTMLInputElement>('[data-file]');file.onchange=async()=>{const f=file.files?.[0];if(!f)return;if(f.size>100000){out.textContent='Arquivo acima do limite experimental.';return}area.value=await f.text();file.value='';validate()};
}
