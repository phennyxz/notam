import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseNotam} from '../src/notam/core.js';

const prefix = 'BPM120 4R4 ';
const pairs = (source:string) => parseNotam(prefix + source).events.map(e => [e.intention,e.expression]);

test('seletores compactos e separados preservam famílias independentes',()=>{
  for(const form of ['i1 x2','i1x2','x2i1'])
    assert.deepEqual(pairs(`I(a,b) X(c,d) ${form} 4c4`),[['a','d']]);
  assert.deepEqual(pairs('I(a,b) X(c,d) ix2 4c4'),[['b','d']]);
  assert.deepEqual(pairs('I(a) X(c,d) i0x2 4c4'),[[null,'d']]);
});

test('índices implícitos são resolvidos depois das declarações',()=>{
  for(const [source,want] of [
    ['i 4c4 I(a)',[['a',null]]], ['x 4c4 X(b)',[[null,'b']]],
    ['ix 4c4 I(a) X(b)',[['a','b']]],
    ['I(a) X(b) i x1 4c4',[['a','b']]],
  ] as const) assert.deepEqual(pairs(source),want);
  for(const source of ['i 4c4','x 4c4','I(a,b) i 4c4','X(a,b) x 4c4','I(a) ix 4c4','I(a,b) X(c) ix 4c4'])
    assert.throws(()=>pairs(source));
});

test('supressão individual e restauração do contexto superior',()=>{
  const r=pairs('I(a,b) X(c,d) ix1 (4c4 i0 4d4 x0 4e4 ix0 4f4 4g4)');
  assert.deepEqual(r,[['a','c'],[null,'c'],['a',null],[null,null],['a','c']]);
  assert.deepEqual(pairs('I(a,b) X(c,d) ix1 (4c4 ix2 (4d4 ix0 (4e4 4f4) 4g4) 4a4)'),[['a','c'],['b','d'],[null,null],[null,null],['b','d'],['a','c']]);
  assert.deepEqual(pairs('I(a,b) X(c) ix1 (i0 (4c4 i2 4d4 4e4) 4f4)'),[[null,'c'],['b','c'],[null,'c'],['a','c']]);
  assert.deepEqual(pairs('I(a) X(b) ix1 [i0 s1 s1] S(4c4)'),[[null,'b'],['a','b']]);
  assert.deepEqual(pairs('ix0 4c4'),[[null,null]]);
});

test('redundâncias equivalentes são aceitas e contradições rejeitadas',()=>{
  for(const form of ['i1 i1','i i1','ix1 i1 x1','i0 i0'])
    assert.equal(pairs(`I(a) X(b) ${form} 4c4`).length,1);
  for(const form of ['i1 i2','x1 x2','i0 i1','ix1 x0','i1x2 x1'])
    assert.throws(()=>pairs(`I(a,b) X(c,d) ${form} 4c4`));
});

test('índices inválidos, caixa e seletores sem objeto tonal',()=>{
  for(const s of ['I(a) i2 4c4','X(a) x2 4c4','I(a) X(b,c) ix2 4c4','i-1 4c4','x-1 4c4','ix-1 4c4','i0 4p','ix0 4p','i1','I(a) I1 4c4','s0 S(4c4)','0c4','4c4^0'])
    assert.throws(()=>pairs(s),s);
  assert.deepEqual(pairs('X(a) x0 4c4'),[[null,null]]);
});
