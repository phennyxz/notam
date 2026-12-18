import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseNotam,serializeNotam,serializeNotamAst} from '../src/notam/core.js';
import {project} from '../src/workstation/notam-panel';
const parse=(s:string)=>parseNotam('BPM120 R4 '+s);

test('transições explícita e herdada preservam estados, relações e árvores distintas',()=>{
 const a=parse('tS{4e4 4g4 4a4}'),b=parse('tS{4(e g a)4}');
 assert.deepEqual(a.transitions[0].states.map(x=>[x.pitch,x.at,x.duration]),[[64,'0','1/2'],[67,'1/2','1/2'],[69,'1','1/2']]);
 assert.deepEqual(a.transitions[0].relations,[{from:0,to:1,direction:'ascending'},{from:1,to:2,direction:'ascending'}]);
 assert.deepEqual(b.transitions[0].states,a.transitions[0].states);
 assert.equal(a.transitions[0].nominalDuration,'3/2');
 assert.notDeepEqual(a.ast.body,b.ast.body);
 assert.match(a.diagnostics[0].message,/não estão definidos/);
});

test('seletores compostos, T antecipada e parâmetros preservam ordem e escopo',()=>{
 const a=parse('t1s2(4e4) T: vibrato(rate=5Hz,depth=20ct),tremolo;');
 assert.deepEqual(a.events[0].techniques?.map(t=>t.name),['vibrato','staccato','tremolo']);
 assert.equal(a.events[0].techniques?.[0].params.depth.value,'20');
 const b=parse('tSv{4e4 tv(4g4) 4a4}');
 assert.deepEqual(b.transitions[0].relations,[{from:0,to:1,direction:'ascending'},{from:1,to:2,direction:'ascending'}]);
 assert.deepEqual(b.transitions[0].states[1].techniques.map(t=>t.name),['slide','vibrato','vibrato']);
});

test('índices, definições e delimitadores inválidos geram erro',()=>{
 for(const source of ['t0(4c4)','t01(4c4)','t2(4c4) T: vibrato;','T: vibrato; T: staccato; 4c4','tS{4c4 4d4]','ts(4p)','T: vibrato(rate=0Hz); t1(4c4)'])assert.throws(()=>parse(source),source);
});

test('repetição, referências e I/X preservam atributos e serialização de fonte',()=>{
 const source='BPM120 R4 I(a) X(b) S(4c4) ix1 ts(s1)^2';const a=parseNotam(source);
 assert.deepEqual(a.events.map(e=>[e.intention,e.expression,e.techniques?.[0].name]),[['a','b','staccato'],['a','b','staccato']]);
 assert.equal(serializeNotam(JSON.parse(JSON.stringify(a))),source);
 assert.deepEqual(parseNotam(serializeNotam(a)).events,a.events);
});

test('projeção não descarta técnicas nem transições',()=>{
 assert.throws(()=>project(parse('tv(4e4)')),/não preserva técnicas/);
 assert.throws(()=>project(parse('tS{4e4 4g4}')),/não preserva técnicas/);
});

test('segmentação máxima distingue índices, códigos e caixa',()=>{
 const names=Array(11).fill('staccato').concat('vibrato').join(',');
 assert.deepEqual(parse(`T: ${names}; t12v(4e4)`).events[0].techniques?.map(t=>[t.name,t.index??t.code]),[['vibrato',12],['vibrato','v']]);
 assert.deepEqual(parse('T: staccato; tv1(4e4)').events[0].techniques?.map(t=>t.name),['vibrato','staccato']);
 assert.throws(()=>parse('T: staccato,vibrato; t12(4e4)'),/inexistente/);
});

test('direção e número de estados são preservados sem inserir eventos',()=>{
 const r=parse('tS{4(a g e)4}');assert.deepEqual(r.transitions[0].states.map(s=>s.pitch),[69,67,64]);assert.deepEqual(r.transitions[0].relations.map(x=>x.direction),['descending','descending']);assert.equal(r.events.length,3);assert.equal(r.timeAuthority,'nominal-reference');
 const seq=parse('4c4');assert.equal(seq.timeAuthority,'resolved');
});

test('técnica desconhecida e conflito são preservados com diagnósticos',()=>{
 const r=parse('T: ext.exemplo.tecnica; t1(4e4)');assert.equal(r.events[0].techniques?.[0].name,'ext.exemplo.tecnica');assert.ok(r.diagnostics.some(d=>d.kind==='unsupported-technique'));
 const c=parse('T: vibrato(rate=5Hz),vibrato(rate=6Hz); t1v2(4e4)');assert.ok(c.diagnostics.some(d=>d.kind==='technique-conflict'));
});

test('corpus alpha combina T, I/X, técnicas e transição com resultados independentes',async()=>{
 const {readFileSync}=await import('node:fs');
 const source=readFileSync('tests/fixtures/compositions/alpha-tecnicas.notam','utf8');const r=parseNotam(source);
 assert.equal(r.total,'3');assert.deepEqual(r.events.map(e=>e.pitches[0]),[64,67,69,64,67,69]);
 assert.deepEqual(r.events.map(e=>e.at),['0','1/2','1','3/2','2','5/2']);
 assert.deepEqual(r.transitions[0].relations.map(x=>[x.from,x.to]),[[3,4],[4,5]]);
 assert.ok(r.events.every(e=>e.intention==='suave'&&e.expression==='sereno'));
 assert.equal(serializeNotam(r),source);
});

test('aplicações individuais, paralelas e simultâneas preservam estrutura e notas',()=>{
 const seq=parse('ts(4(e g a)4)');assert.deepEqual(seq.events.map(e=>e.pitches[0]),[64,67,69]);assert.ok(seq.events.every(e=>e.techniques?.[0].name==='staccato'));
 const par=parse('tv[4e4 4g4]');assert.deepEqual(par.events.map(e=>e.at),['0','0']);assert.equal(par.total,'1/2');
 const left=parse('tsv(4e4)'),right=parse('tvs(4e4)');assert.deepEqual(left.events[0].techniques?.map(t=>t.name).sort(),right.events[0].techniques?.map(t=>t.name).sort());assert.notDeepEqual(left.ast.body,right.ast.body);
});

test('referência S contém transição; casos não formalizados não inventam pareamentos',()=>{
 const r=parse('S(tS{4(e g a)4}) s1');assert.deepEqual(r.transitions[0].states.map(s=>s.pitch),[64,67,69]);assert.equal(r.transitions[0].source,'{4(e g a)4}');
 for(const text of ['tS{4ceg4 4d4}','tS{4c4 4p 4d4}','tS{[4c4 4e4] 4d4}'])assert.throws(()=>parse(text),/ainda não possui regra/);
});

test('transição preserva alturas iguais e alteração de direção',()=>{
 const r=parse('tS{4(e g e a)4}');assert.deepEqual(r.transitions[0].relations.map(x=>x.direction),['ascending','descending','ascending']);
 const equal=parse('tS{4c4 4c4}');assert.equal(equal.transitions[0].relations[0].direction,'equal');assert.equal(equal.events.length,2);
});

test('efeitos técnicos não alteram ataques ou alturas nominais',()=>{
 const base=parse('4e4 4g4');const decorated=parse('tsv(4e4) tt(4g4)');
 assert.deepEqual(decorated.events.map(e=>[e.at,e.duration,e.pitches]),base.events.map(e=>[e.at,e.duration,e.pitches]));
 assert.equal(decorated.events.length,2);
});

test('árvore serializa e recupera semântica, inclusive alterações e declarações',()=>{
 for(const source of [
  'BPM120 R4 T: vibrato(rate=5Hz,depth=20ct); I(a) X(b) S(4e4) ix1 t1v(s1)',
  'BPM120 R4 tS{4(e g a)4}',
  'BPM48 4.R3 K6c8 3(c d e)4',
  'BPM120 R4 ts(4c4)^2',
 ]){
  const original=parseNotam(source);const restored=parseNotam(serializeNotamAst(original.ast));
  assert.deepEqual(restored.events,original.events);assert.deepEqual(restored.transitions.map(t=>[t.states,t.relations,t.nominalDuration]),original.transitions.map(t=>[t.states,t.relations,t.nominalDuration]));
 }
 const edited=parse('4c4').ast;const first=edited.body[0] as {groups:{tones:string}[]};first.groups[0].tones='d';
 assert.deepEqual(parseNotam(serializeNotamAst(edited)).events[0].pitches,[62]);
});

test('corpus NOTAM preserva eventos e relações na serialização estrutural',async()=>{
 const {readFileSync,readdirSync}=await import('node:fs');
 for(const file of readdirSync('tests/fixtures/compositions').filter(f=>f.endsWith('.notam'))){
  const input=parseNotam(readFileSync('tests/fixtures/compositions/'+file,'utf8'));
  const output=parseNotam(serializeNotamAst(input.ast));
  assert.deepEqual(output.events,input.events,file);
  assert.deepEqual(output.transitions.map(t=>[t.states,t.relations,t.nominalDuration]),input.transitions.map(t=>[t.states,t.relations,t.nominalDuration]),file);
 }
});
