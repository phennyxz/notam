import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseNotam} from '../src/notam/core.js';
import {project} from '../src/workstation/notam-panel';
test('projeção preserva intenção textual e perde expressão livre desconhecida',()=>{
 const source=parseNotam('BPM120 4R4 I(suave) X(sereno) ix1 4c4');
 const score=project(source);
 assert.equal(source.events[0].expression,'sereno');
 assert.equal(score.tracks[0].intentions?.[0].text,'suave');
 assert.deepEqual(score.tracks[0].expressions,[]);
});
test('projeção rejeita mais de oito ramos',()=>{
 const source=parseNotam('BPM120 4R4 [4c4 4d4 4e4 4f4 4g4 4a4 4b4 4c5 4d5]');
 assert.throws(()=>project(source),/oito ramos/);
});
