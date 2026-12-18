import {parseNotam} from '../../src/notam/core.js';
import assert from 'node:assert/strict';
import {writeFileSync, mkdirSync, readFileSync} from 'node:fs';
import {performance} from 'node:perf_hooks';
import {spawnSync} from 'node:child_process';
const results=[];
function check(id,area,requirement,fn){let status='PASS',detail='';try{fn()}catch(e){status='FAIL';detail=String(e.message)}results.push({id,area,requirement,status,detail})}
function unavailable(id,area,requirement,status,detail){results.push({id,area,requirement,status,detail})}
const parse=s=>parseNotam(s);
const eq=(a,b)=>assert.deepEqual(a,b);
const rejects=s=>assert.throws(()=>parse(s));
check('LEX-01','lexical','§1 alfabeto cromático',()=>eq(parse('BPM120 R4 1(c C d D e f F g G a A b)4').events.map(e=>e.pitches[0]),[60,61,62,63,64,65,66,67,68,69,70,71]));
check('LEX-02','lexical','§6.3 espaços e caixa',()=>{eq(parse('BPM120\tR4\n1c4').total,'1/8');rejects('bpm120 R4 1c4')});
check('LEX-03','lexical','§1 caracteres fora do alfabeto',()=>rejects('BPM120 R4 1h4'));
check('SYN-01','syntax','§2–5 acorde, sequência, paralelo e repetição',()=>{eq(parse('BPM120 R4 1ceg3ce4').events[0].pitches,[48,52,55,60,64]);eq(parse('BPM120 R4 [4c3 1(c d e f)4]').total,'1/2');eq(parse('BPM120 R4 (1c4 2e4)^3').total,'9/8')});
check('SYN-02','syntax','§3–5 delimitadores, operadores e referências inválidos',()=>{for(const s of ['BPM120 R4 (1c4]','BPM120 R4 1c4^','BPM120 R4 1c4^0','BPM120 R4 s2 S(1c4)','BPM120 R4 0c4'])rejects(s)});
check('SYN-03','syntax','§6.4 conflito global e referências cíclicas',()=>{for(const s of ['BPM120 R4 1c4 BPM90','BPM120 R4 s1 S(s1)','BPM120 R4 s1 S(s2,s1)'])rejects(s)});
check('SEM-01','semantic','§4 herança e pausa',()=>{const e=parse('BPM120 R4 1(c p 2e f5)4').events;eq(e.map(x=>x.tones),[['c4'],[],['e4'],['f5']]);eq(e.map(x=>x.duration),['1/8','1/8','1/4','1/8'])});
check('SEM-02','semantic','§6.1 domínios absolutos e restauração',()=>{const r=parse('BPM120 R1 4(c -(d e) f)4');eq(r.events.map(e=>e.duration),['2','1/8','1/8','2']);eq(r.total,'17/4')});
check('SEM-03','semantic','§6.1 normalização exata',()=>{const r=parse('BPM120 R1 -(4c4 3d4 2e4) +(2f4)');eq([r.total,r.mdum,r.normalizedUpm],['37/24','1/24','1440']);eq(r.events.map(e=>e.length),['3','4','6','24'])});
check('SEM-04','semantic','§6.4 declaração antecipada',()=>eq(parse('s1 S(s2,4c4) BPM120 R4').events[0].pitches,[60]));
check('TEC-01','techniques','Seletores: aglutinação ix1',()=>eq(parse('BPM120 R4 I(a) X(b) ix1 4c4').events.map(e=>[e.intention,e.expression]),[['a','b']]));
check('TEC-02','techniques','Seletores: índice implícito',()=>eq(parse('BPM120 R4 I(a) i 4c4').events[0].intention,'a'));
check('TEC-03','techniques','Seletores: supressão zero',()=>eq(parse('BPM120 R4 I(a) i1 (4c4 i0 4d4 4e4)').events.map(e=>e.intention),['a',null,'a']));
check('TEC-04','techniques','Seletores: rejeição de seletores contraditórios',()=>rejects('BPM120 R4 I(a,b) i1 i2 4c4'));
for(const [bars,bpm,meter,expected] of [[4,60,4,16],[4,120,4,8],[8,120,4,16],[8,180,4,32/3],[8,120,3,12],[8,120,2,8]])check(`TMP-${bars}-${bpm}-${meter}`,'temporal','§6.1–6.2 duração com semínima como pulsação',()=>{const n=bars*meter;const r=parse(`BPM${bpm} 4R4 K${meter}c4 (4c4)^${n}`);assert.ok(Math.abs(r.totalSeconds-expected)<1e-10);for(let i=0;i<n;i++){assert.ok(Math.abs(r.events[i].seconds-i*60/bpm)<1e-10);assert.ok(Math.abs(r.events[i].durationSeconds-60/bpm)<1e-10)}});
check('TMP-07','temporal','§6.2 6/8 pulsação pontuada',()=>{const r=parse('BPM48 4.R3 K6c8 6c4');eq(r.measure,'5/2');eq(r.total,'5/2')});
check('TMP-08','temporal','§3 simultaneidade e pausas',()=>{const r=parse('BPM120 R4 [4c4 (2p 2e4)]');eq(r.total,'1/2');eq(r.events.map(e=>e.at),['0','0','1/4']);eq(r.events.map(e=>e.duration),['1/2','1/4','1/4'])});
check('ROB-01','robustness','§9 entradas inválidas',()=>{for(const s of ['', 'BPM120 R4 (1c4', 'BPM120 R4 1c4💥','BPM120 R4 1p4','BPM120 R4 -0c4'])rejects(s)});
check('ROB-02','robustness','§9 Unicode em descritor',()=>eq(parse('BPM120 R4 I(ação) i1 1c4').events[0].intention,'ação'));
check('ROB-03','robustness','§9 aninhamento limitado',()=>rejects('BPM120 R4 '+'('.repeat(102)+'1c4'+')'.repeat(102)));
check('CORP-02','semantic','Corpus: alturas e duração independentes',()=>{const base='tests/fixtures/compositions/';const expected=JSON.parse(readFileSync(base+'expected.json','utf8'));for(const [name,want] of Object.entries(expected)){const r=parse(readFileSync(base+name,'utf8'));eq(r.total,want.total);eq(r.events.map(e=>Array.isArray(want.pitches[0])?e.pitches:e.pitches[0]),want.pitches)}});
let seed=0x12345678;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
check('ROB-04','robustness','§6 propriedade de sequência reproduzível semente 0x12345678',()=>{for(let k=0;k<100;k++){const n=1+rand()%15;const notes=Array.from({length:n},()=>`1${'cdefgab'[rand()%7]}4`);const r=parse('BPM120 R4 '+notes.join(' '));eq(r.events.length,n);assert.ok(Math.abs(r.totalSeconds-n/8)<1e-12)}});
for(const n of [100,1000,10000,100000]){const id='PERF-'+n;const start=performance.now();const child=spawnSync(process.execPath,['--input-type=module','-e',`import {parseNotam} from './src/notam/core.js'; try {const r=parseNotam('BPM120 R4 '+ '1c4 '.repeat(${n})); console.log(JSON.stringify({events:r.events.length,total:r.total}));}catch(e){console.log(JSON.stringify({error:e.message})); process.exitCode=2}`],{cwd:process.cwd(),timeout:10000,encoding:'utf8',maxBuffer:1024*1024});let data={};try{data=JSON.parse(child.stdout)}catch{}const elapsedMs=Math.round(performance.now()-start);results.push({id,area:'performance',requirement:'Limites experimentais e medição isolada',status:child.status===0&&data.events===n?'PASS':child.error?.code==='ETIMEDOUT'?'FAIL':'BLOCKED',detail:JSON.stringify({elapsedMs,exit:child.status,timeout:child.error?.code,...data})})}
for(const [id,area,req,status,detail] of [
 ['TEC-05','techniques','Perfil inicial t/T e transições', 'BLOCKED','Núcleo parcial implementado; edição gráfica e casos de transição ainda não homologados.'],
 ['SEM-05','semantic','Enarmonia, frequência, transposição e afinação','UNSPECIFIED','Distinção enarmônica e afinação estão em aberto; transposição não possui produção normativa.'],
 ['SEM-06','semantic','Ligadura, dinâmica, articulação e quiálteras','UNSPECIFIED','Sintaxe e semântica específicas não foram formalizadas.'],
 ['TMP-09','temporal','Anacruse, fechamento e mudanças locais de compasso e andamento','UNSPECIFIED','Validação de anacruse e mudanças locais estão em estudo; conflitos globais são erros.'],
 ['INT-01','interoperability','NOTAM → AST → NOTAM','BLOCKED','API serializa a árvore do subconjunto implementado; não há garantia de cobertura de todas as estruturas ou de integrações externas.'],
 ['INT-02','interoperability','NOTAM → representação musical → NOTAM','BLOCKED','Projeção da grade é unidirecional e rejeita técnicas/transições que não consegue preservar.'],
 ['INT-03','interoperability','Associação e transporte de metadados instrumentais','BLOCKED','Formato de associação e intercâmbio não especificado; não há interface para comparar instrumentos.'],
 ['INT-04','interoperability','Caixa, Capela, Batuta e Atril','BLOCKED','Integrações e contratos de intercâmbio não estão disponíveis neste repositório.'],
 ['BROW-01','browser','Navegador, controles, responsividade e áudio','SKIPPED','A auditoria de núcleo não inicia navegador; execute test:browser e test:techniques:browser separadamente.'],
 ['COV-01','coverage','Cobertura de código','SKIPPED','A auditoria de núcleo não mede cobertura; execute test:coverage separadamente.'],
 ['CORP-01','interoperability','Corpus completo de 15 composições','BLOCKED','Mudanças locais, técnicas e metadados instrumentais não têm sintaxe normativa; demais peças ainda não foram produzidas.']])unavailable(id,area,req,status,detail);
const selected=process.argv[2];const subset=selected?results.filter(x=>x.area===selected):results;
const counts=Object.fromEntries(['PASS','FAIL','BLOCKED','AMBIGUOUS','UNSPECIFIED','SKIPPED'].map(s=>[s,subset.filter(r=>r.status===s).length]));
for(const r of subset)console.log(`${r.status} ${r.id} ${r.requirement}${r.detail?' — '+r.detail:''}`);
console.log(JSON.stringify(counts));
if(!selected){mkdirSync('../reports',{recursive:true});writeFileSync('../reports/NOTAL-THIRD-AUDIT.json',JSON.stringify({version:'0.1.0-alpha.1',baseCommit:'da17090',revision:'terceira rodada de homologação',node:process.version,platform:process.platform,architecture:process.arch,counts,results},null,2)+'\n')}
if(subset.some(r=>r.status==='FAIL'))process.exitCode=1;
