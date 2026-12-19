import {test} from 'node:test';import assert from 'node:assert/strict';import {techniqueStatus,gateFactor,diagnostics,repertoireVersion} from '../src/music/repertoire';
test('repertoire version and aliases',()=>{assert.equal(repertoireVersion,'0.1.0');assert.equal(techniqueStatus('ts').id,'staccato');assert.equal(techniqueStatus('tS').id,'slide')});
test('grace is not shortened twice',()=>{assert.equal(techniqueStatus('grace').mode,'resolved');assert.equal(gateFactor(['grace'],true),1)});
test('staccato opt in',()=>{assert.equal(gateFactor(['ts'],false),1);assert.equal(gateFactor(['staccato'],true),.5)});
test('unknown and unsupported remain visible',()=>{assert.equal(techniqueStatus('trill').mode,'unsupported');assert.equal(techniqueStatus('custom').recognized,false);assert.equal(diagnostics(['trill','trill']).length,1)});
