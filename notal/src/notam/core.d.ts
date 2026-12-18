export interface ResolvedEvent {kind:'tone'|'pause';at:string;duration:string;seconds:number;durationSeconds:number;step:string;length:string;path:string;pitches:number[];tones:string[];intention:string|null;expression:string|null;techniques:string[];techniqueCodes:string[];sign:1|-1;magnitude:string}
export interface ResolvedScore {bpm:string|null;upm:string|null;ratio:string|null;domain:1|-1|null;figure:string|null;key:{mode:'major'|'minor';tonic:string;numerator:number;denominator:number}|null;measure:string|null;total:string;totalSeconds:number;mdum:string;normalizedUpm:string;normalizedRatio:string|null;events:ResolvedEvent[];source:string}
export function parseNotam(source:string):ResolvedScore;
export const parseScripton:typeof parseNotam;
export function expandScripton(source:string,normalized?:boolean):string;
export function normalizeScripton(source:string):string;

