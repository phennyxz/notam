export type StaffClef='treble'|'bass'|'alto';
const natural=[0,2,4,5,7,9,11],sharps=[3,0,4,1,5,2,6],flats=[6,2,5,1,4,0,3];
export function keyAlteration(d:number,fifths:number):number{const degree=((d%7)+7)%7;return fifths>0&&sharps.slice(0,fifths).includes(degree)?1:fifths<0&&flats.slice(0,-fifths).includes(degree)?-1:0}
export function staffPitch(d:number,fifths:number,accidental:number|null=null):number{return Math.floor(d/7)*12+natural[((d%7)+7)%7]+(accidental??keyAlteration(d,fifths))}
export function staffSpelling(pitch:number,fifths:number){const candidates:{diatonic:number;accidental:number;cost:number}[]=[];for(let d=Math.floor(pitch/12)*7-2;d<=Math.floor(pitch/12)*7+8;d++){const a=pitch-staffPitch(d,0,0);if(Math.abs(a)>1)continue;const cost=(a===keyAlteration(d,fifths)?0:4)+(a===0?0:(fifths<0?a===-1:a===1)?1:2);candidates.push({diatonic:d,accidental:a,cost})}candidates.sort((a,b)=>a.cost-b.cost);return candidates[0]}
