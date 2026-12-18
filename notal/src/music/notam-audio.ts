import type {ResolvedEvent,ResolvedScore,Technique} from '../notam/core.js';

/** Perfil acústico experimental: não define semântica normativa de transições. */
export function scheduleNotam(context:AudioContext|OfflineAudioContext,score:ResolvedScore,base:number,experimentalTransitions=false):AudioScheduledSourceNode[]{
 const supported=new Set(['staccato','vibrato','tremolo','slide']);
 if(score.diagnostics.some(d=>d.kind==='unsupported-technique'||d.kind==='technique-conflict'||d.kind==='slide-scope'))throw Error('Técnica sem realização compatível: consulte os diagnósticos.');
 if(score.events.some(e=>e.techniques?.some(t=>!supported.has(t.name))))throw Error('Técnica não suportada pelo motor.');
 if(score.transitions.length&&!experimentalTransitions)throw Error('Transição requer habilitar o perfil sonoro experimental.');
 const inTransition=new Set<number>();
 for(const transition of score.transitions){
  if(!transition.techniques.some(t=>t.name==='slide'))throw Error('Transição sem slide não possui realização sonora definida.');
  for(const state of transition.states){
   if(inTransition.has(state.event))throw Error('Transições sobrepostas não são suportadas pelo motor.');
   if(state.techniques.some(t=>!['slide','vibrato'].includes(t.name)))throw Error('Combinação de técnicas não suportada na transição experimental.');
   inTransition.add(state.event);
  }
 }
 for(const [i,e] of score.events.entries())if(!inTransition.has(i)&&e.techniques?.some(t=>t.name==='slide'))throw Error('Slide sem transição relacional não tem realização definida.');
 const number=(value:string)=>{const [a,b]=value.split('/');return Number(a)/(b?Number(b):1)};
 for(const e of score.events)for(const t of e.techniques??[])if(t.name==='vibrato'){const rate=t.params.rate?number(t.params.rate.value):5,depth=t.params.depth?number(t.params.depth.value):20;if(!Number.isFinite(rate)||!Number.isFinite(depth)||rate<=0||depth<0||rate>200||depth>1200)throw Error('Parâmetros de vibrato fora da capacidade do motor.')}
 const nodes:AudioScheduledSourceNode[]=[];
 const vibrato=(osc:OscillatorNode,t:Technique,start:number,end:number)=>{
  const rate=t.params.rate?number(t.params.rate.value):5,depth=t.params.depth?number(t.params.depth.value):20;
  if(!Number.isFinite(rate)||!Number.isFinite(depth)||rate<=0||depth<0||rate>200||depth>1200)throw Error('Parâmetros de vibrato fora da capacidade do motor.');
  const modulation=context.createOscillator(),gain=context.createGain();modulation.frequency.value=rate;gain.gain.value=depth;modulation.connect(gain);gain.connect(osc.detune);modulation.start(start);modulation.stop(end);modulation.onended=()=>{modulation.disconnect();gain.disconnect()};nodes.push(modulation);
 };
 const envelope=(gain:GainNode,start:number,end:number,peak:number)=>{const span=end-start,attack=Math.min(.012,span/3),release=Math.min(.025,span/3);gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(peak,start+attack);gain.gain.setValueAtTime(peak,Math.max(start+attack,end-release));gain.gain.linearRampToValueAtTime(0,end)};
 const frequency=(pitch:number)=>440*2**((pitch-69)/12);
 for(const transition of score.transitions){
  const first=transition.states[0],last=transition.states.at(-1)!;const start=base+Number(score.events[first.event].seconds),end=base+score.events[last.event].seconds+score.events[last.event].durationSeconds;
  const osc=context.createOscillator(),gain=context.createGain();osc.type='triangle';osc.frequency.setValueAtTime(frequency(first.pitch),start);
  for(const state of transition.states.slice(1))osc.frequency.linearRampToValueAtTime(frequency(state.pitch),base+score.events[state.event].seconds);
  envelope(gain,start,end,.1);osc.connect(gain);gain.connect(context.destination);
  for(const state of transition.states){const event=score.events[state.event];const technique=state.techniques.find(t=>t.name==='vibrato');if(technique)vibrato(osc,technique,base+event.seconds,base+event.seconds+event.durationSeconds)}
  osc.start(start);osc.stop(end);osc.onended=()=>{osc.disconnect();gain.disconnect()};nodes.push(osc);
 }
 for(const [index,e] of score.events.entries()){
  if(e.kind==='pause'||inTransition.has(index))continue;
  const techniques=e.techniques??[],start=base+e.seconds,duration=e.durationSeconds*(techniques.some(t=>t.name==='staccato')?.5:1),end=start+duration;
  for(const pitch of e.pitches){const osc=context.createOscillator(),gain=context.createGain(),trem=context.createGain();osc.type='triangle';osc.frequency.value=frequency(pitch);envelope(gain,start,end,.1/Math.max(1,e.pitches.length));osc.connect(gain);gain.connect(trem);trem.connect(context.destination);
   const v=techniques.find(t=>t.name==='vibrato');if(v)vibrato(osc,v,start,end);
   if(techniques.some(t=>t.name==='tremolo')){const modulation=context.createOscillator(),depth=context.createGain();trem.gain.value=.75;modulation.frequency.value=5;depth.gain.value=.25;modulation.connect(depth);depth.connect(trem.gain);modulation.start(start);modulation.stop(end);modulation.onended=()=>{modulation.disconnect();depth.disconnect()};nodes.push(modulation)}
   osc.start(start);osc.stop(end);osc.onended=()=>{osc.disconnect();gain.disconnect();trem.disconnect()};nodes.push(osc);
  }
 }
 return nodes;
}
