export const families=['Vozes'];
const names=['Soprano','Mezzo-soprano','Contralto','Tenor','Barítono','Baixo','Coral Ah','Coral Oh'];
export const instruments=names.map((name,program)=>({program,name,family:families[0]}));
export const drums=Array.from({length:47},(_,i)=>i+35);
export function midiByte(value:number){if(!Number.isInteger(value)||value<0||value>127)throw Error('Invalid MIDI byte');return value}
