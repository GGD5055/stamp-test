/* イルミのキラキラ背景：電飾ガーランド＋玉ボケ＋きらめき。<canvas class="sparkle"> に描く */
(()=>{
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const COLS=["#ffd27a","#fff1c9","#ff9ec7","#8fd3ff","#ffd27a","#c9a6ff"];
document.querySelectorAll("canvas.sparkle").forEach(cv=>{
  const cx=cv.getContext("2d");let W=0,H=0,dpr=1,bokeh=[],twk=[],raf=0,vis=true;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  function size(){const r=cv.parentElement.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;
    cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
    bokeh=Array.from({length:Math.round(W/22)},()=>({x:rnd(0,W),y:rnd(H*.25,H),r:rnd(6,26),c:COLS[Math.floor(rnd(0,COLS.length))],a:rnd(.06,.22),vx:rnd(-.08,.08),vy:rnd(-.12,-.02),p:rnd(0,6.28)}));
    twk=Array.from({length:Math.round(W/30)},()=>({x:rnd(0,W),y:rnd(0,H),s:rnd(3,8),p:rnd(0,6.28),v:rnd(1.2,2.6)}));}
  // ガーランド：両端を留めた電線のたわみ
  const strings=[{y0:.0,sag:.09,step:24,ph:0},{y0:.02,sag:.15,step:30,ph:2}];
  function bulb(x,y,r,c,b){const g=cx.createRadialGradient(x,y,0,x,y,r*5);g.addColorStop(0,c);g.addColorStop(.25,c+"aa");g.addColorStop(1,c+"00");
    cx.globalAlpha=.25+.75*b;cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r*5,0,7);cx.fill();
    cx.globalAlpha=.6+.4*b;cx.fillStyle="#fff";cx.beginPath();cx.arc(x,y,r*.55,0,7);cx.fill();}
  function star(x,y,s,a){cx.globalAlpha=a;cx.fillStyle="#fff7dc";cx.beginPath();
    cx.moveTo(x,y-s);cx.quadraticCurveTo(x,y,x+s,y);cx.quadraticCurveTo(x,y,x,y+s);cx.quadraticCurveTo(x,y,x-s,y);cx.quadraticCurveTo(x,y,x,y-s);cx.fill();}
  function frame(t){
    t/=1000;cx.clearRect(0,0,W,H);
    bokeh.forEach(b=>{b.x+=b.vx;b.y+=b.vy;if(b.y<-30){b.y=H+30;b.x=rnd(0,W);}
      const a=b.a*(.7+.3*Math.sin(t*.8+b.p));const g=cx.createRadialGradient(b.x,b.y,0,b.x,b.y,b.r);
      g.addColorStop(0,b.c);g.addColorStop(.7,b.c);g.addColorStop(1,b.c+"00");cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.arc(b.x,b.y,b.r,0,7);cx.fill();});
    strings.forEach((s,si)=>{const y0=H*s.y0,sag=H*s.sag;cx.globalAlpha=.35;cx.strokeStyle="#5a4a2a";cx.lineWidth=1;cx.beginPath();
      for(let x=0;x<=W;x+=6){const u=x/W,y=y0+sag*4*u*(1-u)+Math.sin(t*.9+si)*2*u*(1-u)*4;x?cx.lineTo(x,y):cx.moveTo(x,y);}cx.stroke();
      let i=0;for(let x=s.step/2;x<W;x+=s.step,i++){const u=x/W,y=y0+sag*4*u*(1-u)+Math.sin(t*.9+si)*8*u*(1-u)+4;
        const b=.5+.5*Math.sin(t*3.2-i*.55+s.ph);bulb(x,y,2.6,COLS[(i+si*2)%COLS.length],b);}});
    twk.forEach(k=>{const a=Math.max(0,Math.sin(t*k.v+k.p));if(a>.05)star(k.x,k.y,k.s*a,a*.9);
      if(a<.02&&Math.random()<.02){k.x=rnd(0,W);k.y=rnd(0,H);}});
    cx.globalAlpha=1;
    if(!reduce&&vis)raf=requestAnimationFrame(frame);
  }
  size();frame(performance.now());
  addEventListener("resize",()=>{cancelAnimationFrame(raf);size();frame(performance.now());});
  document.addEventListener("visibilitychange",()=>{vis=!document.hidden;if(vis&&!reduce){cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);}});
});
})();
