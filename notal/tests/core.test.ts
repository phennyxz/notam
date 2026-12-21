import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseNotam} from '../src/notam/core.js';
const canonical='BPM120 4R4 K4c4 I(suave,intenso) X(alegre,sereno) S(4(c d e)4,2(g f e)4) i1 x2 (s1 s2)';
const forms=[canonical,'i1 x2 (s1 s2) S(4(c d e)4,2(g f e)4) X(alegre,sereno) I(suave,intenso) K4c4 4R4 BPM120'];
test('formas equivalentes e metadados',()=>{const a=parseNotam(canonical);for(const s of forms){const b=parseNotam(s);assert.deepEqual(b.events,a.events);assert.equal(b.total,'9/4');assert.equal(b.measure,'2');assert.equal(b.events[0].intention,'suave');assert.equal(b.events[0].expression,'sereno')}});
test('dualidade e normalização exata',()=>{const r=parseNotam('BPM120 R1 -(4c4 3d4 2e4) +(2f4)');assert.equal(r.total,'37/24');assert.equal(r.mdum,'1/24');assert.equal(r.normalizedUpm,'1440');assert.deepEqual(r.events.map(e=>e.length),['3','4','6','24'])});
test('herança independente de domínio e magnitude',()=>assert.equal(parseNotam('BPM120 R1 4(c -(d e) f)4').total,'17/4'));
test('referências antecipadas',()=>assert.equal(parseNotam('s1 S(s2,4c4) BPM120 R4').total,'1/2'));
test('lista fechada seguida de evento numérico',()=>assert.equal(parseNotam('BPM120 R4 I(suave) 4c4').total,'1/2'));
test('pausas, acordes, paralelos e repetição',()=>{assert.equal(parseNotam('BPM120 R4 [4c3 1(c d e f)4]').total,'1/2');assert.deepEqual(parseNotam('BPM120 R4 1ceg3ce4').events[0].pitches,[48,52,55,60,64]);assert.equal(parseNotam('BPM120 R4 1c4^4').events.length,4);assert.equal(parseNotam('BPM120 R4 1(c p e)4').events[1].kind,'pause')});
test('erros explícitos',()=>{for(const s of ['BPM120 R4 (4c4 BPM90 4d4)','s1 S(s2,s1) BPM120 R4','s1 S(s1) BPM120 R4','s2 S(4c4) BPM120 R4','BPM120 UPM480 4c4','BPM120 R4 i1 4p I(suave)','BPM120 R4 0c4','BPM120 R4 4c4 BPM90','BPM120 R4 I(a,b) I(b,a) 4c4'])assert.throws(()=>parseNotam(s))});

test('gramática histórica de listas sem parênteses não é aceita',()=>{for(const s of ['BPM120;4R4;I: suave; i1 4c4','BPM120;4R4;I suave\ni1 4c4'])assert.throws(()=>parseNotam(s),/Lista exige parênteses/)});
test('motor atual: transições e técnicas',()=>{const r=parseNotam('BPM120;4R-1;tS{4e4 4g4} 4a4');assert.equal(r.total,'3/8');assert.equal(r.relations.length,1);assert.deepEqual(r.relations[0].techniques,['slide']);});
