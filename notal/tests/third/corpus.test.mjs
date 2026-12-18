import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {parseNotam} from '../../src/notam/core.js';
const fixture=n=>parseNotam(readFileSync(`tests/fixtures/compositions/${n}.notam`,'utf8'));
for(const [name,total,pitches] of [
 ['hino-alegria','8',[64,64,65,67,67,65,64,62,60,60,62,64,64,62,62]],
 ['valsa','6',[60,64,67,62,65,69,64,67,71,72,67,64]],
 ['composto','2',[60,62,64,65,67,69,67,65,64,62,60,60]],
 ['dueto','2',[60,62,64,65,55,53,52,50]],
 ['coral','2',[72,74,76,77,67,69,71,60,64,65,67,69,48,50,52,53]],
])test(name,()=>{const r=fixture(name);assert.equal(r.total,total);assert.deepEqual(r.events.map(e=>e.pitches[0]),pitches)});
test('extensa mil eventos',()=>{const r=fixture('extensa');assert.equal(r.total,'125');assert.equal(r.events.length,1000);assert.deepEqual(r.events.slice(0,8).map(e=>e.pitches[0]),[60,62,64,65,67,69,71,72]);assert.equal(r.events.at(-1).at,'999/8')});
