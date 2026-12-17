import assert from 'node:assert/strict';
const tabs=await (await fetch('http://127.0.0.1:9228/json')).json();const page=tabs.find(t=>t.url.startsWith('http://127.0.0.1:5173/'));if(!page)throw Error('Página NOTAL indisponível');
const ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=no});let id=0;const pending=new Map(),errors=[];ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result)}else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text)};
const call=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}))});
const ev=async expression=>{const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true,userGesture:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
await call('Runtime.enable');await call('Page.navigate',{url:'http://127.0.0.1:5173/'});await new Promise(r=>setTimeout(r,1000));
await ev(`document.querySelector('#notam-open').click()`);
assert.equal(await ev(`document.querySelectorAll('[data-examples] option').length`),17);
for(let i=0;i<16;i++){
 await ev(`(()=>{let s=document.querySelector('[data-examples]');s.value='${i}';s.dispatchEvent(new Event('change'))})()`);
 assert.match(await ev(`document.querySelector('.notam-dialog output').textContent`),/Válido/,`exemplo ${i}`);
}
await ev(`(()=>{let s=document.querySelector('[data-examples]');s.value='10';s.dispatchEvent(new Event('change'))})()`);
assert.match(await ev(`document.querySelector('.notam-result').textContent`),/e4 → g4 → a4/);
await ev(`document.querySelector('[data-import]').click()`);
assert.match(await ev(`document.querySelector('.notam-dialog output').textContent`),/não preserva técnicas/);
await ev(`document.querySelector('[data-experimental-transition]').checked=true;document.querySelector('[data-play]').click()`);
await new Promise(r=>setTimeout(r,300));const playing=await ev(`document.querySelector('.notam-dialog output').textContent`);
await ev(`document.querySelector('[data-pause]').click()`);await new Promise(r=>setTimeout(r,100));const paused=await ev(`document.querySelector('.notam-dialog output').textContent`);
await ev(`document.querySelector('[data-pause]').click()`);await new Promise(r=>setTimeout(r,100));const resumed=await ev(`document.querySelector('.notam-dialog output').textContent`);
await ev(`document.querySelector('[data-stop]').click()`);const stopped=await ev(`document.querySelector('.notam-dialog output').textContent`);
assert.match(playing,/Reproduzindo/);assert.match(paused,/pausada/);assert.match(resumed,/retomada/);assert.match(stopped,/interrompida/);assert.deepEqual(errors,[]);
console.log(JSON.stringify({examples:16,transition:'PASS',projectionWarning:'PASS',playing,paused,resumed,stopped,exceptions:errors}));ws.close();
