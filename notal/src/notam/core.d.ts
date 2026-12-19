export interface ResolvedEvent {kind:'tone'|'pause';at:string;duration:string;seconds:number;durationSeconds:number;step:string;length:string;path:string;pitches:(number|null)[];tones:string[];intention:string|null;expression:string|null;techniques:string[];techniqueCodes:string[];selectors:Record<string,string|number>;techSuppressed:boolean;sign:1|-1;magnitude:string}
export interface Relation {kind:'transition';at:string;duration:string;states:{at:string;duration:string;eventIndices:number[]}[];techniques:string[];techniqueCodes:string[]}
export interface ResolvedScore {bpm:string|null;upm:string|null;ratio:string|null;domain:1|-1|null;figure:string|null;key:{mode:'major'|'minor';tonic:string;numerator:number;denominator:number}|null;measure:string|null;total:string;totalSeconds:number;mdum:string;normalizedUpm:string;normalizedRatio:string|null;events:ResolvedEvent[];relations:Relation[];source:string;ast:unknown[];definitions:unknown[];declarations:Record<string,unknown>}
export function resolve(source:string):ResolvedScore;
export const parseScripton:typeof resolve,parseNotam:typeof resolve;
export function validate(source:string):{ok:true;status:'resolved';diagnostics:[];result:ResolvedScore}|{ok:false;status:string;diagnostics:{code:string;message:string}[]};
export function expandScripton(source:string):string;
export function normalizeScripton(source:string):string;
export function normalize(source:string,options?:{domain?:'multiplicative'|'divisive'}):{ok:true;source:string}|{ok:false;reason:string;incompatible?:{index:number;divisor:string}[]};
export function compact(source:string):string;
export function compare(a:string,b:string):{status:'equivalent'|'different'|'indeterminate';reason?:string;profile?:string};
