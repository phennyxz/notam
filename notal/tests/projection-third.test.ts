import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseNotam} from '../src/notam/core.js';
import {parseScore,timeline} from '../src/music/score';
import {project} from '../src/workstation/notam-panel';

test('projeção e serialização preservam texto independente em I e X',()=>{
 const source=parseNotam('BPM120 4R4 I(suave) X(sereno) ix1 4c4');
 const score=project(source);
 assert.equal(source.events[0].expression,'sereno');
 assert.equal(score.tracks[0].intentions?.[0].text,'suave');
 assert.deepEqual(score.tracks[0].expressions,[{text:'sereno',step:0,offset:0,duration:4,intensity:0}]);
 assert.deepEqual(parseScore(JSON.parse(JSON.stringify(score))).tracks[0].expressions,score.tracks[0].expressions);
});

test('X herdado, aninhado e suprimido preserva escopo e independência de I',()=>{
 const score=project(parseNotam('BPM120 4R4 I(suave) X(sereno,intenso) ix1 (4c4 x0 4d4 x2 (4e4 4f4) 4g4)'));
 assert.deepEqual(score.tracks[0].intentions?.map(e=>e.text),['suave','suave','suave','suave','suave']);
 assert.deepEqual(score.tracks[0].expressions?.map(e=>[e.text,e.step]),[['sereno',0],['intenso',8],['intenso',12],['sereno',16]]);
});

test('descritor com nome de técnica não ativa efeito; evento legado mantém efeito',()=>{
 const score=project(parseNotam('BPM120 4R4 X(staccato) x1 4c4'));
 assert.deepEqual(score.tracks[0].expressions?.map(e=>e.text),['staccato']);
 assert.equal(timeline(score)[0].duration,.5);
 score.tracks[0].expressions=[{kind:'staccato',step:0,offset:0,duration:4,intensity:100}];
 const restored=parseScore(JSON.parse(JSON.stringify(score)));
 assert.equal(timeline(restored)[0].duration,.25);
});

test('texto de X é preservado sem truncamento e pode ser editado e recuperado',()=>{
 const text='suave '+ 'a'.repeat(400);
 const score=project(parseNotam(`BPM120 4R4 X(${text}) x1 4c4`));
 assert.equal(score.tracks[0].expressions?.[0].text,text);
 score.tracks[0].expressions![0]={...score.tracks[0].expressions![0],text:'sereno & claro'} as typeof score.tracks[0].expressions[0];
 assert.equal(parseScore(JSON.parse(JSON.stringify(score))).tracks[0].expressions?.[0].text,'sereno & claro');
});

test('projeção rejeita mais de oito ramos',()=>{
 const source=parseNotam('BPM120 4R4 [4c4 4d4 4e4 4f4 4g4 4a4 4b4 4c5 4d5]');
 assert.throws(()=>project(source),/oito ramos/);
});
