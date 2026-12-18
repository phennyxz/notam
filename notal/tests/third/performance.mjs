import {performance} from 'node:perf_hooks';
import {parseNotam} from '../../src/notam/core.js';
for(const n of [100,1000,10000,100000]){
  const source='BPM120 R4 '+'1c4 '.repeat(n);
  global.gc?.();const before=process.memoryUsage();const start=performance.now();
  try {const r=parseNotam(source);const after=process.memoryUsage();console.log(JSON.stringify({events:n,sourceCharacters:source.length,parsed:r.events.length,total:r.total,elapsedMs:+(performance.now()-start).toFixed(2),heapDeltaBytes:after.heapUsed-before.heapUsed,rssDeltaBytes:after.rss-before.rss}));}
  catch(e){console.log(JSON.stringify({events:n,sourceCharacters:source.length,elapsedMs:+(performance.now()-start).toFixed(2),error:e.message}));}
}
