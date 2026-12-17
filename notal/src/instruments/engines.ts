import {midiByte} from './catalog';
export interface InstrumentEngine { play(note:number,velocity:number,duration:number):void; stop():void; dispose():void }
export class GMEngine implements InstrumentEngine {
 private timers=new Map<string,ReturnType<typeof setTimeout>>();
 private constructor(private synth:import('webaudio-tinysynth').default,private output:GainNode){}
 static async create(context:AudioContext,destination:AudioNode){const {default:Tiny}=await import('webaudio-tinysynth');const output=context.createGain();output.gain.value=.5;output.connect(destination);const synth=new Tiny({internalcontext:0,quality:1,voices:32});synth.setAudioContext(context,output);return new GMEngine(synth,output)}
 program=0; percussion=false;
 noteOn(note:number,velocity:number){midiByte(note);midiByte(velocity);const ch=this.percussion?9:0;if(ch===0)this.synth.setProgram(ch,this.program);this.synth.send([144+ch,note,velocity])}
 noteOff(note:number){midiByte(note);this.synth.send([128+(this.percussion?9:0),note,0])}
 play(note:number,velocity:number,duration:number){midiByte(note);midiByte(velocity);if(!Number.isFinite(duration)||duration<=0||duration>10)throw Error('Invalid duration');const ch=this.percussion?9:0,key=ch+':'+note;const old=this.timers.get(key);if(old){clearTimeout(old);this.synth.send([128+ch,note,0])}if(ch===0)this.synth.setProgram(ch,this.program);this.synth.send([144+ch,note,velocity]);this.timers.set(key,setTimeout(()=>{this.synth.send([128+ch,note,0]);this.timers.delete(key)},duration*1000))}
 stop(){for(const [key,timer] of this.timers){clearTimeout(timer);const [ch,note]=key.split(':').map(Number);this.synth.send([128+ch,note,0])}this.timers.clear();for(const ch of [0,9])this.synth.send([176+ch,120,0])}
 dispose(){this.stop();this.output.disconnect()}
}
export type ToneKind='basic'|'fm'|'am';
export async function createToneEngine(kind:ToneKind):Promise<InstrumentEngine>{const T=await import('tone');await T.start();const voice=kind==='fm'?new T.PolySynth(T.FMSynth):kind==='am'?new T.PolySynth(T.AMSynth):new T.PolySynth(T.Synth);const gain=new T.Gain(.25).toDestination();voice.connect(gain);return {play(note,velocity,duration){midiByte(note);midiByte(velocity);if(!Number.isFinite(duration)||duration<=0||duration>10)throw Error('Invalid duration');voice.triggerAttackRelease(T.Frequency(note,'midi').toFrequency(),duration,undefined,velocity/127)},stop(){voice.releaseAll()},dispose(){voice.dispose();gain.dispose()}}}
