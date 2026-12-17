export interface LayoutLyric {step:number;offset:number;text:string}
/** Piecewise linear mapping; widths are visual only. */
export function buildLayout(steps:number,lyrics:LayoutLyric[],measure:(text:string)=>number,min=36){
 const widths=Array.from({length:steps},()=>min);
 const events=[...lyrics].filter(l=>l.step>=0&&l.step<steps&&l.offset>=0&&l.offset<1).sort((a,b)=>a.step+a.offset-b.step-b.offset);
 const timeOf=(l:LayoutLyric)=>l.step+l.offset;
 const x=(t:number)=>{t=Math.max(0,Math.min(steps,t));const i=Math.floor(t);return widths.slice(0,i).reduce((a,b)=>a+b,0)+(i<steps?(t-i)*widths[i]:0)};
 // Reserve enough horizontal room before the next lyric, independent of note duration.
 for(let i=0;i<events.length;i++){const a=timeOf(events[i]),b=i+1<events.length?timeOf(events[i+1]):steps;if(b<=a)continue;const required=measure(events[i].text)+18;const deficit=required-(x(b)-x(a));if(deficit>0){const k=Math.floor(a),fraction=Math.min(b,k+1)-a;if(fraction>0)widths[k]+=Math.ceil(deficit/fraction)}}
 const time=(px:number)=>{let at=0;for(let i=0;i<steps;i++){if(px<=at+widths[i])return i+Math.max(0,px-at)/widths[i];at+=widths[i]}return steps};
 return {widths,x,time};
}
