(function(){
  'use strict';
  const C={blue:'#1d4f91',red:'#db0011',green:'#0b7a53',amber:'#c38700',grid:'#e1e5e8',text:'#63707b',ink:'#161616',navy:'#101820'};
  const registry=new Map();

  function prepare(canvas){
    const rect=canvas.getBoundingClientRect();
    const dpr=Math.min(window.devicePixelRatio||1,2);
    const w=Math.max(220,Math.round(rect.width||canvas.parentElement?.clientWidth||600));
    const h=Math.max(150,Math.round(rect.height||canvas.parentElement?.clientHeight||300));
    canvas.width=w*dpr;canvas.height=h*dpr;
    const ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    return {ctx,w,h};
  }
  function money(v){return Math.abs(v)>=1e6?(v/1e6).toFixed(1)+'M':Math.abs(v)>=1e3?(v/1e3).toFixed(0)+'K':v.toFixed(0)}
  function line(canvas,series,opts={}){
    const {ctx,w,h}=prepare(canvas),pad={l:52,r:18,t:22,b:32};
    const values=series.flatMap(s=>s.data),min=Math.min(...values),max=Math.max(...values),range=max-min||1;
    const count=Math.max(...series.map(s=>s.data.length));
    const x=i=>pad.l+(w-pad.l-pad.r)*(i/Math.max(1,count-1));
    const y=v=>pad.t+(h-pad.t-pad.b)*(1-(v-min)/range);
    ctx.font='10px Segoe UI';ctx.fillStyle=C.text;ctx.strokeStyle=C.grid;ctx.lineWidth=1;
    for(let i=0;i<5;i++){const yy=pad.t+(h-pad.t-pad.b)*i/4;ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(w-pad.r,yy);ctx.stroke();const val=max-range*i/4;ctx.fillText((opts.prefix||'')+money(val)+(opts.suffix||''),4,yy+3)}
    (opts.labels||[]).forEach((lab,i)=>{if(i%(opts.labelStep||2)===0){ctx.textAlign='center';ctx.fillText(lab,x(i),h-10)}});ctx.textAlign='left';
    series.forEach((s,si)=>{ctx.beginPath();s.data.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.strokeStyle=s.color||[C.blue,C.red,C.green][si%3];ctx.lineWidth=s.width||2.2;ctx.stroke();if(s.fill){ctx.lineTo(x(s.data.length-1),h-pad.b);ctx.lineTo(x(0),h-pad.b);ctx.closePath();ctx.globalAlpha=.09;ctx.fillStyle=s.color||C.blue;ctx.fill();ctx.globalAlpha=1}});
  }
  function bars(canvas,labels,sets,opts={}){
    const {ctx,w,h}=prepare(canvas),pad={l:48,r:14,t:18,b:34};
    const vals=sets.flatMap(s=>s.data),max=Math.max(...vals,1),min=Math.min(0,...vals),range=max-min||1;
    const y=v=>pad.t+(h-pad.t-pad.b)*(1-(v-min)/range),y0=y(0),group=(w-pad.l-pad.r)/labels.length,bar=Math.min(24,group/(sets.length+1));
    ctx.font='10px Segoe UI';ctx.strokeStyle=C.grid;ctx.fillStyle=C.text;
    for(let i=0;i<5;i++){const val=min+range*i/4,yy=y(val);ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(w-pad.r,yy);ctx.stroke();ctx.textAlign='right';ctx.fillText(money(val),pad.l-7,yy+3)}
    labels.forEach((lab,i)=>{sets.forEach((s,j)=>{const v=s.data[i],xx=pad.l+i*group+group/2+(j-(sets.length-1)/2)*(bar+4)-bar/2,yy=v>=0?y(v):y0,hh=Math.max(1,Math.abs(y(v)-y0));ctx.fillStyle=s.color||[C.green,C.red,C.blue][j%3];ctx.fillRect(xx,yy,bar,hh)});ctx.fillStyle=C.text;ctx.textAlign='center';ctx.fillText(lab,pad.l+i*group+group/2,h-10)});
  }
  function donut(canvas,items,opts={}){
    const {ctx,w,h}=prepare(canvas),cx=Math.min(w*.38,h*.5),cy=h/2,r=Math.min(w,h)*.31,inner=r*.64,total=items.reduce((s,i)=>s+i.value,0)||1;
    let start=-Math.PI/2;items.forEach((it,i)=>{const end=start+Math.PI*2*it.value/total;ctx.beginPath();ctx.arc(cx,cy,r,start,end);ctx.arc(cx,cy,inner,end,start,true);ctx.closePath();ctx.fillStyle=it.color||[C.blue,C.red,C.green,C.amber,'#6c5ce7','#607d8b'][i%6];ctx.fill();start=end});
    ctx.textAlign='center';ctx.fillStyle=C.ink;ctx.font='700 16px Segoe UI';ctx.fillText(opts.center||money(total),cx,cy+2);ctx.font='10px Segoe UI';ctx.fillStyle=C.text;ctx.fillText(opts.sub||'Total',cx,cy+18);
    const lx=Math.max(cx+r+32,w*.58);items.slice(0,7).forEach((it,i)=>{const yy=28+i*27;ctx.fillStyle=it.color||[C.blue,C.red,C.green,C.amber,'#6c5ce7','#607d8b'][i%6];ctx.fillRect(lx,yy-7,9,9);ctx.fillStyle=C.ink;ctx.textAlign='left';ctx.font='10px Segoe UI';ctx.fillText(it.name,lx+15,yy);ctx.fillStyle=C.text;ctx.textAlign='right';ctx.fillText((it.value/total*100).toFixed(1)+' %',w-12,yy)});
  }
  function candles(canvas,candles,opts={}){
    const {ctx,w,h}=prepare(canvas),pad={l:54,r:55,t:18,b:28};
    const highs=candles.map(c=>c.high),lows=candles.map(c=>c.low),max=Math.max(...highs),min=Math.min(...lows),range=max-min||1;
    const y=v=>pad.t+(h-pad.t-pad.b)*(1-(v-min)/range),step=(w-pad.l-pad.r)/candles.length,bw=Math.max(2,Math.min(9,step*.58));
    ctx.font='9px Segoe UI';ctx.strokeStyle=C.grid;ctx.fillStyle=C.text;
    for(let i=0;i<6;i++){const val=min+range*i/5,yy=y(val);ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(w-pad.r,yy);ctx.stroke();ctx.textAlign='right';ctx.fillText(val.toFixed(opts.decimals??2),w-5,yy+3)}
    candles.forEach((c,i)=>{const x=pad.l+step*i+step/2,up=c.close>=c.open,col=up?C.green:C.red;ctx.strokeStyle=col;ctx.beginPath();ctx.moveTo(x,y(c.high));ctx.lineTo(x,y(c.low));ctx.stroke();ctx.fillStyle=col;const top=y(Math.max(c.open,c.close)),bottom=y(Math.min(c.open,c.close));ctx.fillRect(x-bw/2,top,bw,Math.max(1,bottom-top))});
    const last=candles[candles.length-1];ctx.setLineDash([4,3]);ctx.strokeStyle=last.close>=last.open?C.green:C.red;ctx.beginPath();ctx.moveTo(pad.l,y(last.close));ctx.lineTo(w-pad.r,y(last.close));ctx.stroke();ctx.setLineDash([]);
  }
  function spark(canvas,data,color=C.blue){const {ctx,w,h}=prepare(canvas),min=Math.min(...data),max=Math.max(...data),range=max-min||1;ctx.beginPath();data.forEach((v,i)=>{const x=w*i/(data.length-1),y=5+(h-10)*(1-(v-min)/range);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.stroke()}
  function heatmap(canvas,matrix,labels){const {ctx,w,h}=prepare(canvas),n=matrix.length,top=28,left=70,cw=(w-left-4)/n,ch=(h-top-4)/n;ctx.font='9px Segoe UI';labels.forEach((l,i)=>{ctx.fillStyle=C.text;ctx.textAlign='center';ctx.fillText(l,left+i*cw+cw/2,17);ctx.textAlign='right';ctx.fillText(l,left-7,top+i*ch+ch/2+3)});matrix.forEach((row,i)=>row.forEach((v,j)=>{const a=Math.min(.88,Math.abs(v));ctx.fillStyle=v>=0?`rgba(11,122,83,${.08+a*.8})`:`rgba(201,25,46,${.08+a*.8})`;ctx.fillRect(left+j*cw,top+i*ch,cw-1,ch-1);ctx.fillStyle=Math.abs(v)>.55?'#fff':C.ink;ctx.textAlign='center';ctx.fillText(v.toFixed(2),left+j*cw+cw/2,top+i*ch+ch/2+3)}))}
  function seedCandles(base,count=80){let p=base;return Array.from({length:count},(_,i)=>{const drift=Math.sin(i*.37)*.004+(Math.random()-.48)*.012,o=p,c=o*(1+drift),hi=Math.max(o,c)*(1+Math.random()*.006),lo=Math.min(o,c)*(1-Math.random()*.006);p=c;return{open:o,close:c,high:hi,low:lo}})}
  function register(canvas,fn){if(!canvas)return;registry.set(canvas,fn);fn();}
  let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>registry.forEach(fn=>fn()),120)});
  window.FinCharts={line,bars,donut,candles,spark,heatmap,seedCandles,register,colors:C};
})();
