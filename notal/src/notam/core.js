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
  const delim=c=>c===undefined||/[\s;(),\[\]{}^]/.test(c);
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
      if(c==="("||c==="["||c==="{")stack.push(c);
      else if(c===")"||c==="]"||c==="}"){if(stack.pop()!==({")":"(","]":"[","}":"{"}[c]))fail("Agrupamento desequilibrado em lista")}
      else if(!stack.length&&(c===";"||c==="\n")){
        if(c==="\n"&&source.slice(begin,i).trimEnd().endsWith(","))continue;
        const out=source.slice(begin,i);i++;return out;
      }
    }
    fail("Lista aberta exige terminador");
  }
  function splitList(s){
    const out=[];let start=0;const stack=[];
    for(let j=0;j<s.length;j++){const c=s[j];if(c==="("||c==="["||c==="{")stack.push(c);else if(c===")"||c==="]"||c==="}"){if(stack.pop()!==({")":"(","]":"[","}":"{"}[c]))fail("Lista desequilibrada")}else if(c===","&&!stack.length){out.push(s.slice(start,j).trim());start=j+1}}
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
    if(/^T\s*:/.test(tail)){
      i++;ws();i++;const start=i;let depth=0;
      while(i<source.length){const c=source[i];if(c==="(")depth++;else if(c===")"){if(--depth<0)fail("Declaração T desequilibrada")}else if(c===';'&&!depth)break;i++}
      if(i>=source.length||depth)fail("Declaração T exige terminador e parênteses balanceados");
      const items=splitList(source.slice(start,i));i++;
      const techniques=items.map(item=>{const m=/^([a-z][a-z0-9_]*(?:\.[a-z][a-z0-9_]*)*)(?:\((.*)\))?$/.exec(item);if(!m)fail("Técnica declarada inválida: "+item);const params={};if(m[2]!==undefined){if(!m[2].trim())fail("Parâmetros vazios");for(const p of m[2].split(',')){const v=/^\s*([a-z][a-z0-9_]*)\s*=\s*([+-]?\d+(?:\/\d+)?)([a-zA-Z]*)\s*$/.exec(p);if(!v||Object.hasOwn(params,v[1]))fail("Parâmetro técnico inválido: "+p);if(v[2].includes('/')&&BigInt(v[2].split('/')[1])===0n)fail("Denominador zero");params[v[1]]={value:v[2],unit:v[3]}}}if(m[1]==='vibrato'){for(const [k,v] of Object.entries(params)){if(!['rate','depth'].includes(k)||v.unit!==(k==='rate'?'Hz':'ct'))fail('Parâmetro de vibrato inválido: '+k);const neg=v.value.startsWith('-'),value=rational(v.value.replace(/^[+-]/,''));if(neg||(k==='rate'&&value.n===0n))fail('Parâmetro de vibrato fora do intervalo')}}else if(['staccato','tremolo','slide'].includes(m[1])&&Object.keys(params).length)fail('Parâmetro não suportado para '+m[1]);return {name:m[1],params}});
      put('T',techniques);return true;
    }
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
    if(!prefix[0]&&source[i]==='t'){
      i++;const atoms=[];while(i<source.length&&!['(','[','{'].includes(source[i])){const v=/^\d+/.exec(source.slice(i));if(v){if(v[0][0]==='0')fail('Índice técnico inválido');atoms.push({index:integer(v[0],'Índice técnico')});i+=v[0].length}else if('svtS'.includes(source[i])){atoms.push({code:source[i++]})}else fail('Seletor técnico inválido na posição '+(i+1))}
      if(!atoms.length||!['(','[','{'].includes(source[i]))fail('Objeto técnico ausente');
      const child=parseExpr(depth+1), repeat=child.repeat;delete child.repeat;node={kind:'tech',atoms,children:[child],mods};if(repeat!==undefined)node.repeat=repeat;
    }else if(source[i]==="("||source[i]==="["||source[i]==="{"){
      const open=source[i++], close=({"(":")","[":"]","{":"}"})[open], children=[];
      ws();while(source[i]!==close){if(i>=source.length)fail("Bloco não fechado");children.push(parseExpr(depth+1));ws()}
      i++;if(!children.length)fail("Bloco vazio");
      const o=/^\d+/.exec(source.slice(i));let octave=null;if(o){octave=Number(o[0]);i+=o[0].length;if(o[0].length>3)fail("Oitava fora do limite")}
      node={kind:open==="("?"seq":open==="["?"par":"transition",children,sign,magnitude,octave,mods};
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
    node.source=source.slice(start,i);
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
    if(n.kind==='tech')for(const a of n.atoms)if(a.index!==undefined&&a.index>(globals.get('T')||[]).length)fail('Índice técnico t'+a.index+' inexistente');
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
  const events=[], transitions=[], diagnostics=[];let expanded=0;
  const codes={s:'staccato',v:'vibrato',t:'tremolo',S:'slide'};
  const zero=q(0n);
  function run(n,at,env,path,depth=0){
    if(depth>120||++expanded>20000)fail("Limite de expansão experimental");
    const e={...env,sign:n.sign??env.sign,magnitude:n.magnitude??env.magnitude,octave:n.octave??env.octave,mods:{...env.mods,...n.mods},techniques:env.techniques||[]};
    const hasMods=Object.keys(n.mods).length>0, before=events.length;let duration=zero;
    const rep=n.repeat??1;if(rep>20000)fail("Repetição acima do limite experimental");
    for(let j=0;j<rep;j++){
      if(++expanded>20000)fail("Limite de expansão experimental");
      const start=add(at,duration);let d=zero;
      if(n.kind==='tech'){
        const selected=n.atoms.map(a=>a.code?{name:codes[a.code],code:a.code,params:{}}:{...globals.get('T')[a.index-1],index:a.index});
        for(const t of selected)if(!Object.values(codes).includes(t.name))diagnostics.push({kind:'unsupported-technique',name:t.name,message:'Técnica preservada; realização não implementada.'});
        const signature=t=>JSON.stringify(Object.entries(t.params).sort(([a],[b])=>a.localeCompare(b)));
        const all=[...e.techniques,...selected];for(let x=0;x<all.length;x++)for(let y=x+1;y<all.length;y++)if(all[x].name===all[y].name&&signature(all[x])!==signature(all[y]))diagnostics.push({kind:'technique-conflict',name:all[x].name,message:'Parâmetros técnicos distintos exigem resolução explícita.'});
        const first=events.length;
        d=run(n.children[0],start,{...e,techniques:[...e.techniques,...selected]},path,depth+1);
        if(!events.slice(first).some(v=>v.kind==='tone'))fail('Técnica sem objeto tonal');
        if(selected.some(t=>t.name==='slide')&&n.children[0].kind!=='transition')diagnostics.push({kind:'slide-scope',message:'Slide fora de chaves preservado; relação não determinada.'});
      }
      else if(n.kind==="ref")d=run(defs[n.index-1],start,e,path,depth+1);
      else if(n.kind==='transition'){
        const begin=events.length;
        for(const child of n.children)d=add(d,run(child,add(start,d),e,path,depth+1));
        const states=events.slice(begin);
        if(states.some(v=>v.kind!=='tone'||v.pitches.length!==1||v.path!==path))fail('Transição com pausas, acordes ou ramos paralelos ainda não possui regra formal de correspondência.');
        if(states.length<2)fail('O perfil experimental de transição exige ao menos dois estados tonais; a regra geral permanece em estudo.');
        transitions.push({source:n.source,states:states.map((v,k)=>({event:begin+k,pitch:v.pitches[0],tones:v.tones,at:fmt(v.at),duration:fmt(v.duration),techniques:v.techniques||[]})),relations:states.slice(1).map((v,k)=>({from:begin+k,to:begin+k+1,direction:v.pitches[0]>states[k].pitches[0]?'ascending':v.pitches[0]<states[k].pitches[0]?'descending':'equal'})),nominalDuration:fmt(d),techniques:e.techniques.map(t=>({...t})),path});
        diagnostics.push({kind:'transition-realization',message:'A duração e os ataques sonoros da transição não estão definidos pela norma.'});
      }
      else if(n.kind==="seq"){for(const child of n.children)d=add(d,run(child,add(start,d),e,path,depth+1))}
      else if(n.kind==="par"){for(let k=0;k<n.children.length;k++){const a=run(n.children[k],start,e,path+"."+(k+1),depth+1);if(cmp(a,d)>0n)d=a}}
      else{
        if(!e.magnitude)fail("Temporizador ausente");if(!e.sign)fail("Domínio temporal indeterminado");
        if(e.sign===1){if(!upm)fail("UPM não definida");d=div(q(BigInt(60*e.magnitude)),upm)}
        else{if(!bpm)fail("BPM não definida");d=div(q(60n),mul(bpm,q(BigInt(e.magnitude))))}
        const pitches=[],tones=[];
        if(n.kind==="tone"){for(const group of n.groups){const o=group.octave??e.octave;if(o===null||o===undefined)fail("Oitava ausente");for(const t of group.tones){tones.push(t+o);pitches.push((o+1)*12+chrom.indexOf(t))}}}
        const event={kind:n.kind,at:start,duration:d,path,pitches,tones,intention:e.mods.i?descriptors.i[e.mods.i-1]:null,expression:e.mods.x?descriptors.x[e.mods.x-1]:null};if(e.techniques.length)event.techniques=e.techniques.map(t=>({...t}));events.push(event);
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
  return {bpm:bpm?fmt(bpm):null,upm:upm?fmt(upm):null,ratio:r?fmt(r):null,domain:defaultSign,figure,key,measure:measure?fmt(measure):null,total:fmt(total),totalSeconds:num(total),timeAuthority:transitions.length?'nominal-reference':'resolved',mdum:fmt(mdum),normalizedUpm:fmt(normalizedUpm),normalizedRatio:bpm?fmt(div(normalizedUpm,bpm)):null,events:events.map(exact),source:original,ast:{body,definitions:defs,declarations:Object.fromEntries(globals)},transitions,diagnostics};
}

// A serialização preserva integralmente a fonte original; não serializa edições arbitrárias da AST.
export function serializeNotam(result){if(!result||typeof result.source!=='string')throw Error('Representação NOTAM sem fonte');parseNotam(result.source);return result.source}

/** Serializa a árvore do subconjunto suportado; valida a fonte produzida antes de devolvê-la. */
export function serializeNotamAst(ast){
  if(!ast||!Array.isArray(ast.body)||!Array.isArray(ast.definitions)||!ast.declarations||typeof ast.declarations!=='object')throw Error('Árvore NOTAM inválida');
  const node=n=>{
    if(!n||typeof n!=='object')throw Error('Nó NOTAM inválido');
    const selectors=(n.selectors||[]).map(([family,index])=>family+(index===null?'':String(index))).join(' ');
    const prefix=(n.sign===1?'+':n.sign===-1?'-':'')+(n.magnitude??'');
    let core;
    if(n.kind==='tone')core=prefix+(n.groups||[]).map(g=>g.tones+(g.octave??'')).join('');
    else if(n.kind==='pause')core=prefix+'p';
    else if(n.kind==='ref')core='s'+n.index;
    else if(n.kind==='tech')core='t'+(n.atoms||[]).map(a=>a.code??a.index).join('')+node(n.children?.[0]);
    else if(['seq','par','transition'].includes(n.kind)){
      const marks=n.kind==='seq'?['(',')']:n.kind==='par'?['[',']']:['{','}'];
      core=prefix+marks[0]+(n.children||[]).map(node).join(' ')+marks[1]+(n.octave??'');
    }else throw Error('Nó NOTAM não suportado: '+String(n.kind));
    return (selectors?selectors+' ':'')+core+(n.repeat===undefined?'':'^'+n.repeat);
  };
  const d=ast.declarations, lines=[];
  if(d.BPM!==undefined)lines.push('BPM'+d.BPM);
  if(d.UPM!==undefined)lines.push('UPM'+d.UPM);
  if(d.R!==undefined){
    const r=d.R;let figure='';
    if(r.figure!==null){const parts=String(r.figure).split('/').map(Number),a=parts[0],b=parts[1]??1;if(a===1)figure=String(b);else if(a===3&&b%2===0)figure=String(b/2)+'.';else throw Error('Figura não serializável');}
    lines.push(figure+'R'+(r.sign===-1?'-':'')+r.value);
  }
  if(d.K!==undefined){const k=d.K;lines.push((k.mode==='major'?'K':'k')+k.numerator+k.tonic+k.denominator)}
  for(const key of ['I','X'])if(d[key]!==undefined)lines.push(key+'('+d[key].join(',')+')');
  if(d.T!==undefined)lines.push('T: '+d.T.map(t=>t.name+(Object.keys(t.params).length?'('+Object.entries(t.params).map(([k,v])=>k+'='+v.value+v.unit).join(',')+')':'')).join(',')+';');
  if(d.S!==undefined)lines.push('S('+ast.definitions.map(node).join(',')+')');
  lines.push(ast.body.map(node).join(' '));
  const result=lines.join('\n');parseNotam(result);return result;
}
