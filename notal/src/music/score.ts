import {MAX_STEPS,defaultTiming,timingOf,validateTiming,unitSeconds,refineTiming,type Timing} from './timing';
import {type StaffClef} from './staff';
import {type ExpressionEvent,validateExpression,applyExpression} from './expression';
import {applyIntent,validateIntent,type IntentEvent} from './intent';
import {parseSource,type Source,type NoteEffects} from './source';
import {readMix,type Mix} from './mix';
export interface Note {pitch:number;step:number;length:number;velocity:number;effects?:NoteEffects;tie?:boolean;articulation?:'normal'|'staccato'|'accent'|'legato'}
export interface LyricEvent {step:number;offset:number;duration:number;text:string}
export interface Track {name:string;program:number;drums:boolean;volume:number;notes:Note[];mix?:Mix;source?:Source;lyrics?:LyricEvent[];intentions?:IntentEvent[];expressions?:ExpressionEvent[];notation?:{clef:StaffClef;fifths:number}}
export interface Score {version:1;bpm:number;timing?:Timing;steps:number;tracks:Track[];master?:{volume:number;mix:Mix}}
const obj=(x:unknown):x is Record<string,unknown>=>typeof x==='object'&&x!==null&&!Array.isArray(x);
const int=(x:unknown,min:number,max:number):x is number=>typeof x==='number'&&Number.isInteger(x)&&x>=min&&x<=max;
export function parseScore(x:unknown):Score{
 if(!obj(x)||x.version!==1||typeof x.bpm!=='number'||!Number.isFinite(x.bpm)||x.bpm<=0||!int(x.steps,1,MAX_STEPS)||!Array.isArray(x.tracks)||x.tracks.length<1||x.tracks.length>8)throw Error('Composição inválida');
 if(x.timing!==undefined)validateTiming(x.timing as Timing);const steps=x.steps;if(x.master!==undefined){if(!obj(x.master)||!int(x.master.volume,0,100)||x.master.mix===undefined)throw Error('Master inválido');readMix(x.master.mix)}
 for(const t of x.tracks){if(!obj(t)||typeof t.name!=='string'||t.name.length>80||!int(t.program,0,127)||typeof t.drums!=='boolean'||!int(t.volume,0,100)||!Array.isArray(t.notes)||t.notes.length>1024)throw Error('Faixa inválida');
 if(t.notation!==undefined&&(!obj(t.notation)||!['treble','bass','alto'].includes(String(t.notation.clef))||!int(t.notation.fifths,-7,7)))throw Error('Clave ou armadura inválida');if(t.lyrics!==undefined){if(!Array.isArray(t.lyrics)||t.lyrics.length>1024)throw Error('Letra inválida');for(const l of t.lyrics){if(!obj(l)||!int(l.step,0,steps-1)||typeof l.text!=='string'||l.text.length>300||typeof l.offset!=='number'||!Number.isFinite(l.offset)||l.offset<0||l.offset>=1||typeof l.duration!=='number'||!Number.isFinite(l.duration)||l.duration<=0||l.step+l.offset+l.duration>steps)throw Error('Evento vocal inválido')}}if(t.intentions!==undefined){if(!Array.isArray(t.intentions)||t.intentions.length>1024)throw Error('Intenções inválidas');for(const e of t.intentions)validateIntent(e,steps)}if(t.expressions!==undefined){if(!Array.isArray(t.expressions)||t.expressions.length>1024)throw Error('Expressões inválidas');for(const e of t.expressions)validateExpression(e,steps)}readMix(t.mix);if(t.source!==undefined)parseSource(t.source);
 for(const n of t.notes){if(!obj(n)||!int(n.pitch,0,127)||!int(n.step,0,steps-1)||!int(n.length,1,steps-n.step)||!int(n.velocity,1,127))throw Error('Nota inválida');if(n.effects!==undefined){if(!obj(n.effects))throw Error('Efeitos inválidos');for(const [key,min,max] of [['slide',-24,24],['vibrato',0,100],['tremolo',0,100]] as const){const v=n.effects[key];if(v!==undefined&&(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max))throw Error('Efeito inválido: '+key)}}if(n.tie!==undefined&&typeof n.tie!=='boolean')throw Error('Ligadura inválida');if(n.articulation!==undefined&&!['normal','staccato','accent','legato'].includes(String(n.articulation)))throw Error('Articulação inválida')}}
 const s=structuredClone(x) as unknown as Score;s.timing=timingOf(s);return s;
}
export const demo:Score={version:1,bpm:110,steps:16,tracks:[{name:'Melodia',program:0,drums:false,volume:80,notes:[60,64,67,69,67,64,62,60].map((pitch,i)=>({pitch,step:i*2,length:2,velocity:90}))},{name:'Baixo',program:5,drums:false,volume:65,notes:[48,48,43,48].map((pitch,i)=>({pitch,step:i*4,length:4,velocity:80}))},{name:'Coral',program:6,drums:false,volume:50,notes:[0,4,8,12].map(step=>({pitch:36,step,length:1,velocity:100}))}]};
export function resolveTies(notes:Note[]):Note[]{const sorted=notes.map(n=>({...n})).sort((a,b)=>a.step-b.step);const result:Note[]=[];for(const n of sorted){const previous=[...result].reverse().find(p=>p.pitch===n.pitch&&p.step+p.length===n.step&&p.tie);if(previous){previous.length+=n.length;previous.tie=n.tie}else result.push(n)}return result}
export function timeline(score:Score){const s=parseScore(score),unit=unitSeconds(s);return s.tracks.flatMap((t,track)=>resolveTies(t.notes).map(raw=>{const n=applyExpression(applyIntent(raw,t.intentions??[]),t.expressions??[]);return {track,pitch:n.pitch,effects:n.effects,at:n.step*unit,duration:n.length*unit*(n.articulation==='staccato'?.5:n.articulation==='legato'?1.08:1),velocity:Math.round(Math.min(127,n.velocity*(n.articulation==='accent'?1.25:1))*t.volume/100)}})).sort((a,b)=>a.at-b.at)}

/** Refina todas as posições e durações; não quantiza nem altera o andamento. */
export function changeRatio(input:Score,requested:string):{score:Score;factor:number}{
 const s=parseScore(input),{timing,factor}=refineTiming(timingOf(s),requested);
 if(s.steps*factor>MAX_STEPS)throw Error('Refinamento excede o limite visual de '+MAX_STEPS+' passos; fonte NOTAM preservada.');
 s.timing=timing;s.steps*=factor;
 for(const t of s.tracks){for(const n of t.notes){n.step*=factor;n.length*=factor}for(const lane of [t.lyrics??[],t.intentions??[],t.expressions??[]])for(const e of lane){const at=(e.step+e.offset)*factor;e.step=Math.floor(at);e.offset=at-e.step;e.duration*=factor}}
 return {score:parseScore(s),factor};
}
