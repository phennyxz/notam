import {diagnostics,gateFactor,repertoireVersion} from '../music/repertoire';
import {validate as validateSource,expandScripton,normalizeScripton,normalize,compact,compare,type ResolvedScore} from '../notam/core.js';
import {parseScore,type Score,type Track} from '../music/score';
import {MAX_STEPS,rational,fmt,num,mul,div,abs,commonMultiple,whole,fraction,type Timing} from '../music/timing';


const example='BPM120;4R-1;ts(4(e f 8(d a))4)';
export function project(r:ResolvedScore):Score{
 if(r.relations.length||r.events.some(e=>e.techniques.length||e.intention||e.expression||Object.keys(e.selectors).length||e.techSuppressed))throw Error('A grade legada não conserva relações ou qualificações Scripton. Use a fonte e a leitura integral.');
 const b=r.bpm?rational(r.bpm):null;
 let upm=rational(r.normalizedUpm);
 // Refine to include the declared authorial ratio and metric grid, without moving any event.
 if(r.upm)upm=commonMultiple(upm,rational(r.upm));
 if(b&&r.figure){const figure=rational(r.figure);upm=commonMultiple(upm,mul(b,mul(figure,fraction(16n))));if(r.key)upm=commonMultiple(upm,mul(b,div(mul(figure,fraction(BigInt(r.key.denominator))),fraction(BigInt(r.key.numerator)))))}
 const timing:Timing={bpm:r.bpm,upm:fmt(upm),ratio:r.ratio?(r.domain===-1?'-':'')+r.ratio:null,figure:r.figure,meter:r.key};
 const bpm=b?num(b):120; // display fallback only; timing.bpm remains null for UPM-only source
 const exactSteps=(s:string)=>whole(div(mul(rational(s),upm),fraction(60n)));
 const steps=exactSteps(r.total);if(steps<1||steps>MAX_STEPS)throw Error('Grade normalizada excede '+MAX_STEPS+' passos visuais; reprodução Scripton permanece disponível.');
 const tracks=new Map<string,Track>();
 for(const e of r.events){
   if(e.kind==='pause')continue;
   const step=exactSteps(e.at),length=exactSteps(e.duration);
   let t=tracks.get(e.path);if(!t){t={name:'Voz '+e.path,program:0,drums:false,volume:80,notes:[],intentions:[],expressions:[]};tracks.set(e.path,t)}
   for(const pitch of e.pitches){if(pitch===null||pitch<0||pitch>127)throw Error('Altura fora do intervalo MIDI.');if(t.notes.some(v=>v.pitch===pitch&&v.step<step+length&&step<v.step+v.length))throw Error('Sobreposição de mesma altura na grade visual.');t.notes.push({pitch,step,length,velocity:90})}
 }
 if(tracks.size>8)throw Error('Mais de oito ramos na grade visual.');
 return parseScore({version:1,bpm,timing,steps,tracks:tracks.size?[...tracks.values()]:[{name:'Pausas',program:0,drums:false,volume:80,notes:[]}]});
}
export function mountScripton(open:HTMLElement,stopLegacy:()=>void,importScore:(s:Score)=>void){
 const dialog=document.createElement('dialog');dialog.className='notam-dialog';
 dialog.innerHTML='<div class="sectionbar"><h2>Atril · Scripton</h2><button data-close>Fechar ×</button></div><div class="sectionbar"><button data-validate>Validar</button><button data-play>▶ Ouvir</button><label><input type="checkbox" data-tech> Staccato experimental</label><button data-stop>■ Parar</button><button data-import>Cópia para grade / partitura</button><button data-expand>Explicitar</button><button data-normalize>Multiplicativa</button><button data-divide>Divisiva</button><button data-compact>Adensar</button><button data-save>Salvar .scripton</button><label>Abrir <input data-file type="file" accept=".scripton,.notam,.txt,text/plain"></label></div><textarea aria-label="Entrada autoral Scripton" spellcheck="false"></textarea><output role="status"></output><div class="notam-result"></div><p>A fonte Scripton é preservada. A grade e a partitura legadas são cópias de trabalho, não uma edição bidirecional. Transformações são candidatas: não substituem automaticamente a fonte. A reprodução é nominal.</p>';
 document.body.append(dialog);
 const get=<T extends HTMLElement=HTMLElement>(s:string)=>dialog.querySelector<T>(s)!;
 const area=get<HTMLTextAreaElement>('textarea'),out=get('output'),result=get('.notam-result');
 area.value=example;
 let resolved:ResolvedScore|null=null,ctx:AudioContext|null=null,nodes:OscillatorNode[]=[],generation=0,finish:ReturnType<typeof setTimeout>|undefined;
 function stop(){generation++;if(finish!==undefined)clearTimeout(finish);finish=undefined;for(const o of nodes){try{o.stop()}catch{}o.disconnect()}nodes=[];}
 function validate(){stop();resolved=null;result.replaceChildren();try{
   const v=validateSource(area.value);if(!v.ok){out.textContent=v.diagnostics.map(d=>d.code+': '+d.message).join('\n');return null}const r=v.result;resolved=r;out.textContent='Resolvido pelo Scripton.js · '+r.total+' s · MDUM '+r.mdum+' s · UPM normalizada '+r.normalizedUpm;
   
   const info=document.createElement('p');info.textContent='BPM '+(r.bpm??'—')+' · UPM '+(r.upm??'—')+' · compasso '+(r.key?r.key.numerator+'/'+r.key.denominator:'—')+' · duração do compasso '+(r.measure??'—');result.append(info);
   const tech=document.createElement('p');tech.textContent='Repertório '+repertoireVersion+' · '+diagnostics([...r.events.flatMap(e=>e.techniques),...r.relations.flatMap(e=>e.techniques)]).map(v=>v.name+': '+(v.mode==='resolved'?'duração já resolvida':v.mode==='experimental'?'perfil opcional':v.recognized?'sem realização':'técnica particular sem realização')).join(' · ');result.append(tech);
   const table=document.createElement('table'),head=document.createElement('tr');for(const value of ['Ramo','Code','Início (s)','Duração (s)','Intenção','Expressão','Técnicas']){const h=document.createElement('th');h.textContent=value;head.append(h)}table.append(head);
   for(const e of r.events.slice(0,2000)){const row=document.createElement('tr');for(const value of [e.path,e.kind==='pause'?'p':e.tones.join(' '),e.at,e.duration,e.intention??'—',e.expression??'—',e.techniques.join(', ')||'—']){const cell=document.createElement('td');cell.textContent=value;row.append(cell)}table.append(row)}result.append(table);if(r.relations.length){const h=document.createElement('h3');h.textContent='Relações estruturais';const pre=document.createElement('pre');pre.textContent=JSON.stringify(r.relations,null,2);result.append(h,pre)}if(r.events.length>2000)result.append('Exibindo os primeiros 2.000 eventos.');
   return r;
 }catch(e){out.textContent=String(e);return null}}
 area.oninput=()=>{stop();resolved=null;result.replaceChildren();out.textContent='Fonte alterada. Valide novamente.'};
 open.onclick=()=>{stopLegacy();dialog.showModal();validate()};
 get('[data-close]').onclick=()=>dialog.close();dialog.addEventListener('close',stop);dialog.addEventListener('cancel',stop);
 get('[data-validate]').onclick=()=>{validate()};
 get('[data-stop]').onclick=()=>{stop();out.textContent='Reprodução interrompida.'};
 get('[data-play]').onclick=async()=>{const r=validate();if(!r)return;stopLegacy();if(!Number.isFinite(r.totalSeconds)||r.totalSeconds>600||r.events.reduce((a,e)=>a+e.pitches.length,0)>4000){out.textContent='Limite experimental de reprodução: 600 segundos / 4.000 notas.';return}
   if(r.events.some(e=>e.pitches.some(p=>p===null||p<0||p>127)||!Number.isFinite(e.durationSeconds)||e.durationSeconds<=0)){out.textContent='Altura ou duração fora da faixa de reprodução.';return}
   const ticket=generation;try{ctx??=new AudioContext();await ctx.resume();if(ticket!==generation)return;const base=ctx.currentTime+.06;for(const e of r.events){for(const pitch of e.pitches){if(pitch===null)continue;const o=ctx.createOscillator(),gain=ctx.createGain(),start=base+e.seconds,end=start+e.durationSeconds*gateFactor(e.techniques,get<HTMLInputElement>('[data-tech]').checked),peak=.10/Math.max(1,e.pitches.length);o.type='triangle';o.frequency.value=440*2**((pitch-69)/12);gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(peak,start+Math.min(.012,(end-start)/3));gain.gain.setValueAtTime(peak,Math.max(start+Math.min(.012,(end-start)/3),end-Math.min(.025,(end-start)/3)));gain.gain.linearRampToValueAtTime(0,end);o.connect(gain);gain.connect(ctx.destination);o.onended=()=>{o.disconnect();gain.disconnect()};o.start(start);o.stop(end);nodes.push(o)}}out.textContent='Reproduzindo eventos resolvidos; staccato apenas se ativado. Outras técnicas e relações não realizadas.';finish=setTimeout(()=>{stop();out.textContent='Reprodução concluída.'},(r.totalSeconds+.08)*1000)}catch(e){stop();out.textContent=String(e)}};
 get('[data-import]').onclick=()=>{const r=validate();if(!r)return;try{const score=project(r);if(!confirm('Criar cópia visual de trabalho? Substitui o arranjo atual. A fonte Scripton permanece neste painel.'))return;importScore(score);dialog.close()}catch(e){out.textContent=String(e)}};
 function candidate(transform:()=>string){try{const text=transform();const c=compare(area.value,text);const h=document.createElement('h3');h.textContent='Candidato · '+c.status;const pre=document.createElement('pre');pre.textContent=text;const copy=document.createElement('button');copy.textContent='Copiar candidato';copy.onclick=async()=>{try{await navigator.clipboard.writeText(text);out.textContent='Candidato copiado; fonte original intacta.'}catch{out.textContent='Não foi possível copiar; selecione o texto do candidato.'}};result.prepend(h,copy,pre);out.textContent='Comparação nominal: '+c.status+' · fonte original preservada.'}catch(e){out.textContent=String(e)}}
 get('[data-expand]').onclick=()=>candidate(()=>expandScripton(area.value));
 get('[data-normalize]').onclick=()=>candidate(()=>normalizeScripton(area.value));
 get('[data-divide]').onclick=()=>candidate(()=>{const n=normalize(area.value,{domain:'divisive'});if(!n.ok)throw Error(n.reason);return n.source});
 get('[data-compact]').onclick=()=>candidate(()=>compact(area.value));
 get('[data-save]').onclick=()=>{const url=URL.createObjectURL(new Blob([area.value],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='composicao.scripton';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 const file=get<HTMLInputElement>('[data-file]');file.onchange=async()=>{const f=file.files?.[0];if(!f)return;if(f.size>100000){out.textContent='Arquivo acima do limite experimental.';return}area.value=await f.text();file.value='';validate()};
}
