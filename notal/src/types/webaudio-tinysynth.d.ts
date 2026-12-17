declare module 'webaudio-tinysynth' {
 export default class TinySynth {
 constructor(options?: {internalcontext?:number;quality?:number;voices?:number});
 setAudioContext(context:AudioContext,destination:AudioNode):void;
 setProgram(channel:number,program:number):void;
 send(message:number[]):void;
 }
}
