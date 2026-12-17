import type {Note} from './score';
const names=['c','c#','d','d#','e','f','f#','g','g#','a','a#','b'];
export function encodeCode(notes:Note[],steps:number):string{
 const groups=new Map<number,Note[]>();for(const n of notes){const group=groups.get(n.step)??[];group.push(n);groups.set(n.step,group)}
 let pos=0;const out:string[]=[];for(const [step,group] of [...groups].sort((a,b)=>a[0]-b[0])){if(step>pos)out.push((step-pos)+'r');else if(step<pos)out.push('@'+(step+1));const tokens=group.map(n=>n.length+names[n.pitch%12]+(Math.floor(n.pitch/12)-1));out.push(tokens.length===1?tokens[0]:'['+tokens.join('+')+']');pos=step+Math.max(...group.map(n=>n.length))}
 if(pos<steps)out.push((steps-pos)+'r');return out.join(' ')
}
export function decodeCode(input:string,steps:number):Note[]{
 const notes:Note[]=[];let pos=0;
 for(const token of input.trim().split(/\s+/).filter(Boolean)){if(/^@\d+$/.test(token)){pos=Number(token.slice(1))-1;if(pos<0||pos>=steps)throw Error('Posição inválida: '+token);continue}
 if(/^\d+r$/i.test(token)){const d=Number(token.slice(0,-1));if(d<1||pos+d>steps)throw Error('Pausa inválida: '+token);pos+=d;continue}
 const parts=token.startsWith('[')&&token.endsWith(']')?token.slice(1,-1).split('+'):[token];let duration=0;for(const part of parts){const m=/^(\d+)([a-g]#?)(-?\d+)$/i.exec(part);if(!m)throw Error('Nota inválida: '+part);const length=Number(m[1]),p=names.indexOf(m[2].toLowerCase()),pitch=(Number(m[3])+1)*12+p;if(p<0||pitch<0||pitch>127||length<1||pos+length>steps||notes.length>=1024)throw Error('Nota fora dos limites: '+part);if(notes.some(n=>n.pitch===pitch&&n.step===pos))throw Error('Nota duplicada: '+part);notes.push({step:pos,pitch,length,velocity:90});duration=Math.max(duration,length)}pos+=duration
 }return notes
}
