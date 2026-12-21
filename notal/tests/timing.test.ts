import {test} from 'node:test';
import assert from 'node:assert/strict';
import {changeRatio,demo,timeline,parseScore} from '../src/music/score';
import {timingOf,figureSteps,measureSteps,unitSeconds} from '../src/music/timing';
import {parseNotam} from '../src/notam/core.js';
import {project} from '../src/workstation/notam-panel';
test('R4 para R12 mantém posições e durações',()=>{const a=timeline(demo);const {score,factor}=changeRatio(demo,'12');assert.equal(factor,3);assert.equal(timingOf(score).ratio,'12');assert.equal(timingOf(score).upm,'1320');assert.equal(score.steps,48);timeline(score).forEach((n,i)=>{assert.ok(Math.abs(n.at-a[i].at)<1e-12);assert.ok(Math.abs(n.duration-a[i].duration)<1e-12)})});
test('sinal autoral não altera grade resolvida',()=>{const {score}=changeRatio(demo,'-4');assert.equal(timingOf(score).ratio,'-4');assert.equal(timingOf(score).upm,'440');assert.deepEqual(timeline(score),timeline(demo))});
test('razões racionais e compatibilidade',()=>{const {score,factor}=changeRatio(demo,'3/2');assert.equal(factor,3);assert.equal(timingOf(score).ratio,'3/2');assert.equal(timingOf(score).upm,'1320');assert.equal(figureSteps(score,4),12);assert.equal(measureSteps(score),48)});
test('importação de divisão temporal sem arredondamento',()=>{const s=project(parseNotam('BPM120 4R-1 K4c4 (4c4 3d4 2e4 1f4)'));assert.equal(timingOf(s).upm,'1440');assert.deepEqual(s.tracks[0].notes.map(n=>n.length),[3,4,6,12]);assert.equal(s.steps,25);assert.equal(unitSeconds(s),1/24)});
test('compasso composto usa a figura da pulsação',()=>{const s=project(parseNotam('BPM48 3/8R3 K6c8 (3g4 1a4 2g4)'));assert.equal(figureSteps(s,8),2);assert.equal(measureSteps(s),12);assert.equal(s.steps*unitSeconds(s),2.5)});
test('R zero e grade inválida são rejeitados',()=>{assert.throws(()=>changeRatio(demo,'0'));assert.throws(()=>parseScore({...demo,timing:{...timingOf(demo),upm:'1'}}))});

test('figura pontuada histórica deve ser escrita como fração na versão de referência',()=>{assert.throws(()=>parseNotam('BPM48 4.R3 K6c8 (3g4 1a4 2g4)'))});
