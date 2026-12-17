// Núcleo experimental independente da interface. Aritmética racional exata em BigInt.
export function parseNotam(source){
  const fail=m=>{throw Error(m)};
  if(typeof source!=="string"||source.length>100000)fail("Fonte ausente ou acima do limite experimental.");
  const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t}return a||1n};
  const q=(n,d=1n)=>{if(!d)fail("Denominador zero");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return {n:n/g,d:d/g}};
  const add=(a,b)=>q(a.n*b.d+b.n*a.d,a.d*b.d), mul=(a,b)=>q(a.n*b.n,a.d*b.d), div=(a,b)=>q(a.n*b.d,a.d*b.n), cmp=(a,b)=>a.n*b.d-b.n*a.d;
  const fmt=a=>a.d===1n?String(a.n):a.n+"/"+a.d;
  const num=a=>Number(a.n)/Number(a.d);
  const rational=s=>{if(!/^\d+(?:[./]\d+)?$/.test(s)||s.length>40)fail("Racional inválido: "+s);if(s.includes("/")){const [n,d]=s.split("/");return q(BigInt(n),BigInt(d))}if(s.includes(".")){const [a,b]=s.split(".");return q(BigInt(a+b),10n**BigInt(b.length))}return q(BigInt(s))};
  const positive=(a,label)=>{if(a.n<=0n)fail(label+" deve ser positivo");return a};
  const integer=(s,label)=>{if(!/^\d+$/.test(s)||s.length>12)fail(label+" inválido");const v=Number(s);if(!Number.isSafeInteger(v)||v<=0)fail(label+" inválido");return v};
  const chrom="cCdDefFgGaAb";
  let i=0, count=0;const globals=new Map(), body=[];
  const ws=()=>{while(i<source.length&&/\s/.test(source[i]))i++};
  const delim=c=>c===undefined||/[\s;(),\[\]^]/.test(c);
  const sep=()=>{ws();if(source[i]===":"){i++;ws()}};
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const put=(k,v)=>{if(globals.has(k)&&!same(globals.get(k),v))fail("Declaração global conflitante: "+k);globals.set(k,v)};
  function listText(){
    let begin=i, stack=[];
    // Parentheses following I/X are unambiguously list delimiters. For S, a leading block
    // may instead be an open-list first item if followed by octave, repetition or comma.
    function closing(start){let depth=0;for(let j=start;j<source.length;j++){if(source[j]==="(")depth++;else if(source[j]===")"&&!--depth)return j}fail("Lista não fechada")}
    if(source[i]==="("){
      const end=closing(i);
      let next=end+1;while(/[ \t\r]/.test(source[next]||""))next++;
      if(!/[\d^]/.test(source[end+1]||"")&&source[next]!==","){
        i=end+1;return source.slice(begin+1,end);
      }
    }
    for(;i<source.length;i++){
      const c=source[i];
      if(c==="("||c==="[")stack.push(c);
      else if(c===")"||c==="]"){if(stack.pop()!==(c===")"?"(":"["))fail("Agrupamento desequilibrado em lista")}
      else if(!stack.length&&(c===";"||c==="\n")){
        if(c==="\n"&&source.slice(begin,i).trimEnd().endsWith(","))continue;
        const out=source.slice(begin,i);i++;return out;
      }
    }
    fail("Lista aberta exige terminador");
  }
  function splitList(s){
    const out=[];let start=0;const stack=[];
    for(let j=0;j<s.length;j++){const c=s[j];if(c==="("||c==="[")stack.push(c);else if(c===")"||c==="]"){if(stack.pop()!==(c===")"?"(":"["))fail("Lista desequilibrada")}else if(c===","&&!stack.length){out.push(s.slice(start,j).trim());start=j+1}}
    if(stack.length)fail("Lista desequilibrada");out.push(s.slice(start).trim());if(out.some(v=>!v))fail("Item vazio");return out;
  }
  function declaration(){
    const tail=source.slice(i);
    let m=/^(BPM|UPM)(?=\s|:|\d)/.exec(tail);
    if(m){i+=m[0].length;sep();const v=/^\d+(?:[./]\d+)?/.exec(source.slice(i));if(!v)fail("Frequência ausente");i+=v[0].length;if(!delim(source[i]))fail("Fronteira de frequência inválida");put(m[1],fmt(positive(rational(v[0]),m[1])));return true}
    m=/^(\d+(\.)?)?R(?=\s|:|[+\-\d])/.exec(tail);
    if(m){i+=m[0].length;sep();const v=/^([+-]?)(\d+(?:[./]\d+)?)/.exec(source.slice(i));if(!v)fail("Razão ausente");i+=v[0].length;if(!delim(source[i]))fail("Fronteira de R inválida");let figure=null;if(m[1]){const f=integer(m[1].replace(".",""),"Figura");if(!Number.isInteger(Math.log2(f)))fail("Figura não binária");figure=fmt(q(m[2]?3n:1n,BigInt(f)*(m[2]?2n:1n)))}put("R",{value:fmt(positive(rational(v[2]),"R")),sign:v[1]==="-"?-1:1,figure});return true}
    m=/^([Kk])(?=\s|:|\d)/.exec(tail);
    if(m){i++;sep();const v=/^(\d+)([cCdDefFgGaAb])(\d+)/.exec(source.slice(i));if(!v)fail("Compasso/tonalidade inválidos");i+=v[0].length;if(!delim(source[i]))fail("Fronteira métrica inválida");const n=integer(v[1],"Numerador"),d=integer(v[3],"Denominador");if(!Number.isInteger(Math.log2(d)))fail("Denominador não binário");put("K",{mode:m[1]==="K"?"major":"minor",tonic:v[2],numerator:n,denominator:d});return true}
    m=/^[IXS](?=\s|:|\(|;)/.exec(tail);
    if(m){const k=m[0];i++;sep();const values=splitList(listText());if(k!=="S"&&values.some(v=>/[()[\];:\n]/.test(v)))fail("Descritor fora da sintaxe experimental");put(k,values);return true}
    return false;
  }
  function parseExpr(depth=0){
    if(depth>100||++count>20000)fail("Limite estrutural experimental");
    ws();const mods={};let m;
    const selectors=[];
    while((m=/^(ix|i|x)(\d*)(?=\s|\(|\[|[ix]\d)/.exec(source.slice(i)))){
      const digits=m[2];
      if(digits.length>12|| (digits && !Number.isSafeInteger(Number(digits))))fail("Índice inválido");
      const index=digits===""?null:Number(digits);
      for(const family of m[1])selectors.push([family,index]);
      i+=m[0].length;ws();
    }
    const start=i;
    const prefix=/^([+-]?)(\d*)/.exec(source.slice(i));const sign=prefix[1]==="-"?-1:prefix[1]==="+"?1:null;
    const magnitude=prefix[2]?integer(prefix[2],"Temporizador"):null;
    i+=prefix[0].length;
    let node;
    if(source[i]==="("||source[i]==="["){
      const open=source[i++], close=open==="("?")":"]", children=[];
      ws();while(source[i]!==close){if(i>=source.length)fail("Bloco não fechado");children.push(parseExpr(depth+1));ws()}
      i++;if(!children.length)fail("Bloco vazio");
      const o=/^\d+/.exec(source.slice(i));let octave=null;if(o){octave=Number(o[0]);i+=o[0].length;if(o[0].length>3)fail("Oitava fora do limite")}
      node={kind:open==="("?"seq":"par",children,sign,magnitude,octave,mods};
    }else{
      if(!prefix[0]&&(m=/^s(\d+)/.exec(source.slice(i)))){i+=m[0].length;node={kind:"ref",index:integer(m[1],"Referência"),mods}}
      else if(source[i]==="p"){i++;node={kind:"pause",sign,magnitude,mods}}
      else{
        const groups=[];while(i<source.length&&chrom.includes(source[i])){
          const p=/^[cCdDefFgGaAb]+/.exec(source.slice(i))[0];i+=p.length;const o=/^\d+/.exec(source.slice(i));let octave=null;if(o){octave=Number(o[0]);i+=o[0].length;if(o[0].length>3)fail("Oitava fora do limite")}groups.push({tones:p,octave});
        }
        if(!groups.length)fail("Expressão inválida na posição "+(start+1)+": "+source.slice(start,start+30));
        node={kind:"tone",groups,sign,magnitude,mods};
      }
    }
    node.selectors=selectors;
    if(source[i]==="^"){i++;const n=/^\d+/.exec(source.slice(i));if(!n)fail("Repetição inválida");node.repeat=integer(n[0],"Repetição");i+=n[0].length}
    if(!delim(source[i]))fail("Fronteira de expressão inválida: "+source.slice(i,i+20));
    return node;
  }
  while(i<source.length){ws();if(i>=source.length)break;if(declaration()){ws();if(source[i]===";")i++;continue}body.push(parseExpr())}
  if(!body.length)fail("Composição vazia");
  // Parse reusable items with the same expression grammar, retaining their own source text.
  const sItems=globals.get("S")||[], defs=[];
  const original=source, pos=i;
  for(const item of sItems){source=item;i=0;const ast=parseExpr();ws();if(i!==source.length)fail("Item S deve conter uma expressão delimitada");defs.push(ast)}
  source=original;i=pos;
  const visit=(node,fn)=>{fn(node);for(const child of node.children||[])visit(child,fn)};
  const descriptors={i:globals.get("I")||[],x:globals.get("X")||[]};
  const checked=new Set(), visiting=new Set();
  function validateRef(n){
    if(n.kind==="ref")checkDef(n.index);
    for(const [k,raw] of n.selectors){
      if(raw===null&&descriptors[k].length!==1)fail("Índice implícito "+k+" irresolúvel");
      const index=raw===null?1:raw;
      if(index>descriptors[k].length)fail("Índice "+k+index+" inexistente");
      if(n.mods[k]!==undefined&&n.mods[k]!==index)fail("Seletores "+k+" contraditórios");
      n.mods[k]=index;
    }
  }
  function checkDef(n){if(n<1||n>defs.length)fail("Referência s"+n+" inexistente");if(visiting.has(n))fail("Ciclo em S: s"+n);if(checked.has(n))return;visiting.add(n);visit(defs[n-1],validateRef);visiting.delete(n);checked.add(n)}
  defs.forEach((_,j)=>checkDef(j+1));body.forEach(n=>visit(n,validateRef));
  let bpm=globals.has("BPM")?rational(globals.get("BPM")):null,upm=globals.has("UPM")?rational(globals.get("UPM")):null;
  const ratio=globals.get("R"),r=ratio?rational(ratio.value):null;
  if(r){if(bpm&&upm&&cmp(mul(bpm,r),upm)!==0n)fail("BPM, UPM e R inconsistentes");if(bpm&&!upm)upm=mul(bpm,r);if(upm&&!bpm)bpm=div(upm,r)}
  if(!bpm&&!upm)fail("Referência física ausente");
  const defaultSign=ratio?ratio.sign:upm&&!bpm?1:bpm&&!upm?-1:null;
  const events=[];let expanded=0;
  const zero=q(0n);
  function run(n,at,env,path,depth=0){
    if(depth>120||++expanded>20000)fail("Limite de expansão experimental");
    const e={...env,sign:n.sign??env.sign,magnitude:n.magnitude??env.magnitude,octave:n.octave??env.octave,mods:{...env.mods,...n.mods}};
    const hasMods=Object.keys(n.mods).length>0, before=events.length;let duration=zero;
    const rep=n.repeat??1;if(rep>20000)fail("Repetição acima do limite experimental");
    for(let j=0;j<rep;j++){
      if(++expanded>20000)fail("Limite de expansão experimental");
      const start=add(at,duration);let d=zero;
      if(n.kind==="ref")d=run(defs[n.index-1],start,e,path,depth+1);
      else if(n.kind==="seq"){for(const child of n.children)d=add(d,run(child,add(start,d),e,path,depth+1))}
      else if(n.kind==="par"){for(let k=0;k<n.children.length;k++){const a=run(n.children[k],start,e,path+"."+(k+1),depth+1);if(cmp(a,d)>0n)d=a}}
      else{
        if(!e.magnitude)fail("Temporizador ausente");if(!e.sign)fail("Domínio temporal indeterminado");
        if(e.sign===1){if(!upm)fail("UPM não definida");d=div(q(BigInt(60*e.magnitude)),upm)}
        else{if(!bpm)fail("BPM não definida");d=div(q(60n),mul(bpm,q(BigInt(e.magnitude))))}
        const pitches=[],tones=[];
        if(n.kind==="tone"){for(const group of n.groups){const o=group.octave??e.octave;if(o===null||o===undefined)fail("Oitava ausente");for(const t of group.tones){tones.push(t+o);pitches.push((o+1)*12+chrom.indexOf(t))}}}
        events.push({kind:n.kind,at:start,duration:d,path,pitches,tones,intention:e.mods.i?descriptors.i[e.mods.i-1]:null,expression:e.mods.x?descriptors.x[e.mods.x-1]:null});
      }
      duration=add(duration,d);
    }
    if(hasMods&&!events.slice(before).some(v=>v.kind==="tone"))fail("Modificador sem objeto tonal");
    return duration;
  }
  let total=zero;for(const n of body)total=add(total,run(n,total,{sign:defaultSign,magnitude:null,octave:null,mods:{}},"1"));
  const values=events.flatMap(e=>[e.at,e.duration]).concat(total).filter(v=>v.n>0n);
  let l=1n;for(const v of values)l=l/gcd(l,v.d)*v.d;
  let g=0n;for(const v of values){const a=v.n*(l/v.d);g=g===0n?a:gcd(g,a)}
  const mdum=q(g,l), normalizedUpm=div(q(60n),mdum);
  const exact=e=>({...e,at:fmt(e.at),duration:fmt(e.duration),seconds:num(e.at),durationSeconds:num(e.duration),step:fmt(div(e.at,mdum)),length:fmt(div(e.duration,mdum))});
  const key=globals.get("K")||null,figure=ratio?.figure||null;
  const measure=key&&figure&&bpm?div(mul(q(BigInt(key.numerator),BigInt(key.denominator)),div(q(60n),bpm)),rational(figure)):null;
  return {bpm:bpm?fmt(bpm):null,upm:upm?fmt(upm):null,ratio:r?fmt(r):null,domain:defaultSign,figure,key,measure:measure?fmt(measure):null,total:fmt(total),totalSeconds:num(total),mdum:fmt(mdum),normalizedUpm:fmt(normalizedUpm),normalizedRatio:bpm?fmt(div(normalizedUpm,bpm)):null,events:events.map(exact),source:original};
}
