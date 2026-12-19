import catalog from './techniques.json';
export const repertoireVersion=catalog.version;
const entries=new Map(catalog.entries.flatMap(e=>[e.id,...e.aliases].map(a=>[a,e] as const)));
export function techniqueStatus(name:string){
 const e=entries.get(name);const id=e?.id??name;
 return {id,recognized:!!e,mode:id==='grace'?'resolved':id==='staccato'?'experimental':'unsupported'};
}
export function gateFactor(names:string[],enabled:boolean){
 return enabled&&names.some(n=>techniqueStatus(n).id==='staccato')?.5:1;
}
export function diagnostics(names:string[]){
 return [...new Set(names)].map(name=>({name,...techniqueStatus(name)}));
}
