import {unitSeconds} from './timing';
import {SourceEngine} from './source';
import {TrackMix,readMix} from './mix';
import {GMEngine} from '../instruments/engines';
import {parseScore,timeline,type Score} from './score';
export class ScorePlayer {
 private master?:TrackMix;private mixers:TrackMix[]=[];private context?:AudioContext;private engines:(GMEngine|SourceEngine)[]=[];private timer?:ReturnType<typeof setInterval>;private generation=0;private elapsed=0;private origin=0;private running=false;
 get position(){return this.running&&this.context?Math.max(0,this.context.currentTime-this.origin):this.elapsed}
 pause(){const at=this.position;this.stop();this.elapsed=at;return at}
 stop(){this.running=false;this.elapsed=0;this.generation++;if(this.timer!==undefined)clearInterval(this.timer);this.timer=undefined;for(const e of this.engines)e.dispose();this.engines=[];for(const m of this.mixers)m.dispose();this.mixers=[];this.master?.dispose();this.master=undefined}
 async play(input:Score,onStep:(step:number)=>void=()=>{},loop=false,offset=0){this.stop();const token=this.generation,s=parseScore(input);const context=this.context??=new AudioContext();await context.resume();if(token!==this.generation)return;
 try{this.master=new TrackMix(context,context.destination);for(const t of s.tracks){const m=new TrackMix(context,this.master.input);this.mixers.push(m);const e=t.source?new SourceEngine(context,m.input,t.source):await GMEngine.create(context,m.input);if(token!==this.generation){e.dispose();m.dispose();return}if(e instanceof GMEngine){e.program=t.program;e.percussion=t.drums;}this.engines.push(e)}}catch(e){if(token===this.generation)this.stop();throw e}
 this.updateMix(input);
 const events=timeline({...s,tracks:s.tracks.map(t=>({...t,volume:100}))}),unit=unitSeconds(s),total=s.steps*unit;let start=context.currentTime-Math.max(0,Math.min(total-.001,offset)),index=0;this.origin=start;this.running=true;
 const tick=()=>{if(token!==this.generation)return;let elapsed=context.currentTime-start;if(elapsed>=total){if(!loop){this.stop();onStep(-1);return}for(const e of this.engines)e.stop();start+=Math.floor(elapsed/total)*total;this.origin=start;elapsed=context.currentTime-start;index=0}
 while(index<events.length&&events[index].at<=elapsed){const n=events[index++];const remaining=n.duration-(elapsed-n.at);if(n.velocity>0&&remaining>0){const engine=this.engines[n.track];if(engine instanceof SourceEngine)engine.play(n.pitch,n.velocity,Math.min(10,remaining),n.effects??{});else engine.play(n.pitch,n.velocity,Math.min(10,remaining))}}
 onStep(Math.floor(elapsed/unit))};this.timer=setInterval(tick,15);tick()}
 updateMix(s:Score){const master=readMix(s.master?.mix);this.master?.apply(master,s.master?.volume??100,!master.mute);const solo=s.tracks.some(t=>readMix(t.mix).solo);this.mixers.forEach((m,i)=>{const t=s.tracks[i];if(t){const x=readMix(t.mix);m.apply(x,t.volume,!x.mute&&(!solo||x.solo))}})}
 async dispose(){this.stop();await this.context?.close();this.context=undefined}
}
