import assert from 'node:assert/strict';
const tabs=await (await fetch('http://127.0.0.1:9228/json')).json();const page=tabs.find(t=>t.url.startsWith('http://127.0.0.1:5173/'));if(!page)throw Error('Abra NOTAL em Chromium com CDP na porta 9228');
const ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=no});let id=0;const pending=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result)}};
const call=(method,params)=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}))});
const r=await call('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:`(async()=>{
 const {parseNotam}=await import('/src/notam/core.js');const {scheduleNotam}=await import('/src/music/notam-audio.ts');
 async function render(src,allow=false){const ctx=new OfflineAudioContext(1,96000,48000);const score=parseNotam('BPM120 R4 '+src);scheduleNotam(ctx,score,0,allow);return (await ctx.startRendering()).getChannelData(0)}
 const [plain,stacc,vib,trem,slide,slideV,paramV]=await Promise.all([render('4e4'),render('ts(4e4)'),render('tv(4e4)'),render('tt(4e4)'),render('tS{4e4 4g4 4a4}',true),render('tS{4e4 tv(4g4) 4a4}',true),render('T: vibrato(rate=7Hz,depth=40ct); t1(4e4)')]);
 function rms(a,start,end){let sum=0;for(let i=Math.round(start*48000);i<end*48000;i++)sum+=a[i]*a[i];return Math.sqrt(sum/((end-start)*48000))}
 function difference(a,b,start,end){let sum=0;for(let i=Math.round(start*48000);i<end*48000;i++)sum+=(a[i]-b[i])**2;return Math.sqrt(sum/((end-start)*48000))}
 function hz(a,start,end){let n=0;for(let i=Math.round(start*48000)+1;i<end*48000;i++)if(a[i-1]<=0&&a[i]>0)n++;return n/(end-start)}
 return {normalLate:rms(plain,.35,.45),staccLate:rms(stacc,.35,.45),vibratoDiff:difference(plain,vib,.1,.2),tremoloDiff:difference(plain,trem,.1,.2),nestedVibratoDiff:difference(slide,slideV,.6,.8),parameterDiff:difference(vib,paramV,.1,.2),slideFinalHz:hz(slide,1.1,1.3),slideActive:rms(slide,1.1,1.3),slideAfter:rms(slide,1.6,1.8)};
})()`});
if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);const v=r.result.value;
assert.ok(v.normalLate>.01);assert.ok(v.staccLate<.00001);assert.ok(v.vibratoDiff>.001);assert.ok(v.tremoloDiff>.001);assert.ok(v.nestedVibratoDiff>.001);assert.ok(v.parameterDiff>.001);assert.ok(v.slideFinalHz>425&&v.slideFinalHz<455);assert.ok(v.slideActive>.01);assert.ok(v.slideAfter<.00001);console.log(JSON.stringify(v));ws.close();
