import {figureSteps,measureSteps,timingOf} from './timing';
import type {Score} from './score';
const esc=(v:string)=>v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
/** Strict monophonic bridge: reject unsupported timing rather than silently alter it. */
export function exportMusicXml(score:Score,index:number){
 const divisions=figureSteps(score,4),measure=measureSteps(score),timing=timingOf(score);if(divisions===null||measure===null||!timing.meter||!Number.isInteger(divisions)||!Number.isInteger(measure)||divisions<1||measure<1)throw Error('MusicXML requer figura e compasso com grade inteira.');const tempo=score.bpm*(Number(timing.figure?.split('/')[0]??1)/Number(timing.figure?.split('/')[1]??4))*4;
 const t=score.tracks[index];if(!t)throw Error('Selecione uma faixa');
 const notes=[...t.notes].sort((a,b)=>a.step-b.step);
 let end=0;for(const n of notes){if(n.step<end)throw Error('Exportação vocal requer uma linha monofônica');end=n.step+n.length}
 const lyrics=t.lyrics??[];const map=new Map<number,string>();
 for(const l of lyrics){if(l.offset!==0||!notes.some(n=>n.step===l.step&&n.length===l.duration)||map.has(l.step))throw Error('MusicXML inicial exige um evento de letra por nota, com início e duração iguais; eventos fracionários e melismas permanecem no JSON.');map.set(l.step,l.text)}
 const pitch=(p:number)=>{const names=['C','C','D','D','E','F','F','G','G','A','A','B'];return '<pitch><step>'+names[p%12]+'</step>'+([1,3,6,8,10].includes(p%12)?'<alter>1</alter>':'')+'<octave>'+(Math.floor(p/12)-1)+'</octave></pitch>'};
 let xml='<?xml version="1.0" encoding="UTF-8"?><score-partwise version="4.0"><part-list><score-part id="P1"><part-name>'+esc(t.name)+'</part-name></score-part></part-list><part id="P1">';
 for(let start=0;start<score.steps;start+=measure){const limit=Math.min(start+measure,score.steps);xml+='<measure number="'+(start/measure+1)+'"'+(limit-start<measure?' implicit="yes"':'')+'>';if(start===0)xml+='<attributes><divisions>'+divisions+'</divisions><time><beats>'+timing.meter.numerator+'</beats><beat-type>'+timing.meter.denominator+'</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes><direction><direction-type><metronome><beat-unit>quarter</beat-unit><per-minute>'+tempo+'</per-minute></metronome></direction-type><sound tempo="'+tempo+'"/></direction>';
 let cursor=start;for(const n of notes.filter(n=>n.step<limit&&n.step+n.length>start)){const a=Math.max(start,n.step),b=Math.min(limit,n.step+n.length);if(a>cursor)xml+='<note><rest/><duration>'+(a-cursor)+'</duration></note>';const prev=n.step<start||notes.some(p=>p.tie&&p.pitch===n.pitch&&p.step+p.length===n.step),next=n.step+n.length>limit||!!n.tie&&notes.some(p=>p.pitch===n.pitch&&p.step===n.step+n.length);xml+='<note>'+pitch(n.pitch)+'<duration>'+(b-a)+'</duration>'+(prev?'<tie type="stop"/>':'')+(next?'<tie type="start"/>':'')+((prev||next)?'<notations>'+(prev?'<tied type="stop"/>':'')+(next?'<tied type="start"/>':'')+'</notations>':'')+(a===n.step&&map.has(a)?'<lyric><text>'+esc(map.get(a)!)+'</text></lyric>':'')+'</note>';cursor=b}if(cursor<limit)xml+='<note><rest/><duration>'+(limit-cursor)+'</duration></note>';xml+='</measure>'}
 return xml+'</part></score-partwise>';
}
