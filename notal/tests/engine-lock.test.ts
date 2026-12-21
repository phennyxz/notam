import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const dir=new URL('../src/notam/',import.meta.url);
test('only official reference Scripton engine',()=>{
 const lock=JSON.parse(readFileSync(new URL('engine-lock.json',dir),'utf8'));
 assert.equal(lock.implementationVersion,'0.1.0-alpha.4');
 assert.equal(createHash('sha256').update(readFileSync(new URL('scripton-core.mjs',dir))).digest('hex'),lock.sha256);
});
