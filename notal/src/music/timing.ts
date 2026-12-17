// Grade inteira resolvida, independente do domínio autoral NOTAM.
// Frequências e razões são mantidas como frações exatas; Number só para apresentação/áudio.
export type Timing = {bpm:string|null;upm:string;ratio:string|null;figure:string|null;meter:{numerator:number;denominator:number;mode?:'major'|'minor';tonic?:string}|null};
export const MAX_STEPS=2048;
export type Fraction={n:bigint;d:bigint};
function gcd(a:bigint,b:bigint):bigint{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t}return a||1n}
export function fraction(n:bigint,d=1n):Fraction{if(!d)throw Error('Denominador zero');if(d<0n){n=-n;d=-d}const g=gcd(n,d);return {n:n/g,d:d/g}}
export function rational(s:string):Fraction{if(typeof s!=='string'||s.length>40||!/^[-+]?\d+(?:[./]\d+)?$/.test(s))throw Error('Racional inválido: '+s);if(s.includes('/')){const [a,b]=s.split('/');return fraction(BigInt(a),BigInt(b))}if(s.includes('.')){const [a,b]=s.split('.');return fraction(BigInt(a+b),10n**BigInt(b.length))}return fraction(BigInt(s))}
export const mul=(a:Fraction,b:Fraction)=>fraction(a.n*b.n,a.d*b.d);
export const div=(a:Fraction,b:Fraction)=>fraction(a.n*b.d,a.d*b.n);
export const fmt=(a:Fraction)=>a.d===1n?String(a.n):a.n+'/'+a.d;
export const num=(a:Fraction)=>Number(a.n)/Number(a.d);
export const abs=(a:Fraction)=>fraction(a.n<0n?-a.n:a.n,a.d);
export function positive(a:Fraction){if(a.n<=0n||!Number.isFinite(num(a)))throw Error('Referência positiva e finita exigida');return a}
export function commonMultiple(a:Fraction,b:Fraction){positive(a);positive(b);return fraction(a.n/gcd(a.n,b.n)*b.n,gcd(a.d,b.d))}
export function whole(a:Fraction,label='Grade'):number{if(a.d!==1n||a.n<0n||a.n>BigInt(Number.MAX_SAFE_INTEGER))throw Error(label+' não é inteiro representável');return Number(a.n)}
export function defaultTiming(bpm:number):Timing{return {bpm:String(bpm),upm:fmt(mul(rational(String(bpm)),fraction(4n))),ratio:'4',figure:'1/4',meter:{numerator:4,denominator:4}}}
type Clock={bpm:number;timing?:Timing};
export const timingOf=(s:Clock):Timing=>s.timing??defaultTiming(s.bpm);
export const unitSeconds=(s:Clock)=>num(div(fraction(60n),positive(rational(timingOf(s).upm))));
export function pulseSteps(s:Clock):number|null{const t=timingOf(s);return t.bpm?num(div(rational(t.upm),rational(t.bpm))):null}
export function figureSteps(s:Clock,denominator:number):number|null{const t=timingOf(s);if(!t.bpm||!t.figure)return null;return num(div(div(rational(t.upm),rational(t.bpm)),mul(rational(t.figure),fraction(BigInt(denominator)))))}
export function measureSteps(s:Clock):number|null{const t=timingOf(s),m=t.meter;if(!m)return null;const a=figureSteps(s,m.denominator);return a===null?null:a*m.numerator}
export function validateTiming(t:Timing){if(!t||typeof t!=='object')throw Error('Tempo inválido');const p=positive(rational(t.upm));if(t.bpm!==null)positive(rational(t.bpm));if(t.ratio!==null){const r=rational(t.ratio);if(!r.n)throw Error('R zero');if(t.bpm){const grid=div(p,rational(t.bpm));whole(div(grid,abs(r)),'Refinamento de R')}}if(t.figure!==null)positive(rational(t.figure));if(t.meter!==null){const m=t.meter;if(!Number.isSafeInteger(m.numerator)||m.numerator<1||m.numerator>128||!Number.isSafeInteger(m.denominator)||m.denominator<1||!Number.isInteger(Math.log2(m.denominator)))throw Error('Compasso inválido')}return t}
export function refineTiming(t:Timing,requested:string):{timing:Timing;factor:number}{if(!t.bpm)throw Error('Declare BPM antes de alterar R');const r=rational(requested);if(!r.n)throw Error('R zero');const old=positive(rational(t.upm)),target=mul(rational(t.bpm),abs(r)),upm=commonMultiple(old,target),factor=whole(div(upm,old));return {timing:{...t,upm:fmt(upm),ratio:fmt(r)},factor}}
export function retime(t:Timing,bpm:string):Timing{const b=positive(rational(bpm));if(!t.bpm)throw Error('Composição UPM sem BPM: declare R antes de estabelecer andamento');return {...t,bpm:fmt(b),upm:fmt(mul(div(rational(t.upm),rational(t.bpm)),b))}}
