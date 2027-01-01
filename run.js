/* Crate Run: steer the boat, catch crates, miss the rocks. Three hits and it's over. */
{
const dlg=document.getElementById("run"), cv=dlg.querySelector("canvas"), x=cv.getContext("2d"), card=dlg.querySelector(".run-card"), btn=card.querySelector("button"), scoreEl=document.getElementById("run-score"), livesEl=document.getElementById("run-lives");
const INK="#2a1a2e", img=new Image();
const best=()=>{try{return +localStorage.getItem("shipdit-crate-run")||0}catch{return 0}}, keep=v=>{try{localStorage.setItem("shipdit-crate-run",v)}catch{}};
let W=0,H=0,bx=0,tx=0,keys={},things=[],pops=[],score=0,lives=3,t=0,nextT=0,safe=0,playing=false,last=0,raf=0;
const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!r.width)return;const k=W?r.width/W:1;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);bx=bx?bx*k:W/2;tx=tx?tx*k:W/2;things.forEach(o=>o.x*=k)};
const hud=()=>{scoreEl.textContent=score;livesEl.textContent=`Lives: ${lives}`};
const show=(h,p,b)=>{card.querySelector("h3").textContent=h;card.querySelector("p").textContent=p;btn.textContent=b;card.hidden=false;btn.focus({preventScroll:true})};
const start=()=>{things=[];pops=[];score=0;lives=3;t=0;nextT=.4;safe=0;bx=tx=W/2;keys={};playing=true;card.hidden=true;hud();cv.focus({preventScroll:true})};
const over=()=>{playing=false;const b=best();if(score>b)keep(score);show(score>b&&score?"New best!":"Game over",`You caught ${score} ${score===1?"point":"points"} of cargo. Your best is ${Math.max(b,score)}.`.replace(/You caught (\d+) points? of cargo/,`You scored ${score}`),"Play again")};
const boatW=()=>Math.min(84,W*.19);
const step=dt=>{t+=dt;const fast=H*(.34+Math.min(.5,t*.0075)),bw=boatW(),by=H-bw*.95;
  if(keys.ArrowLeft||keys.a)tx-=W*1.15*dt;if(keys.ArrowRight||keys.d)tx+=W*1.15*dt;tx=Math.max(bw/2,Math.min(W-bw/2,tx));bx+=(tx-bx)*Math.min(1,dt*14);safe-=dt;
  if((nextT-=dt)<=0){nextT=Math.max(.34,.85-t*.008)*(.75+Math.random()*.5);const r=Math.random(),kind=r<.1?"gold":r<.1+Math.min(.58,.36+t*.004)?"rock":"crate",s=kind==="rock"?Math.min(62,W*.13)*(.8+Math.random()*.45):Math.min(42,W*.092);things.push({kind,s,x:s/2+Math.random()*(W-s),y:-s,a:Math.random()*.5-.25})}
  things=things.filter(o=>{o.y+=fast*dt;const near=Math.abs(o.x-bx)<(o.s+bw)*.4&&Math.abs(o.y-by)<(o.s+bw)*.42;
    if(near&&o.kind!=="rock"){const n=o.kind==="gold"?5:1;score+=n;pops.push({x:o.x,y:by-bw*.6,t:0,s:"+"+n});hud();return false}
    if(near&&safe<=0){lives--;safe=1.3;pops.push({x:bx,y:by-bw*.6,t:0,s:"Ouch!"});hud();if(!lives)over();return false}
    return o.y<H+o.s});
  pops=pops.filter(p=>(p.t+=dt)<.8)};
const box=(o)=>{const s=o.s;x.save();x.translate(o.x,o.y);x.rotate(o.a);x.lineWidth=3.5;x.strokeStyle=INK;x.lineJoin="round";
  if(o.kind==="rock"){x.fillStyle="#6f7686";x.beginPath();x.moveTo(-s*.5,s*.34);x.lineTo(-s*.36,-s*.16);x.lineTo(-s*.06,-s*.46);x.lineTo(s*.28,-s*.22);x.lineTo(s*.5,s*.34);x.closePath();x.fill();x.stroke();x.fillStyle="#a3aabb";x.beginPath();x.moveTo(-s*.24,-s*.1);x.lineTo(-s*.06,-s*.34);x.lineTo(s*.04,-s*.08);x.closePath();x.fill();x.strokeStyle="#ffffffcc";x.lineWidth=4;x.beginPath();x.ellipse(0,s*.38,s*.56,s*.12,0,0,7);x.stroke()}
  else{x.fillStyle=o.kind==="gold"?"#f7b21b":"#c98a4b";x.beginPath();x.rect(-s/2,-s/2,s,s);x.fill();x.stroke();x.beginPath();x.moveTo(-s/2,-s/6);x.lineTo(s/2,-s/6);x.moveTo(-s/2,s/6);x.lineTo(s/2,s/6);x.stroke();if(o.kind==="gold"){x.fillStyle="#fff";x.font=`700 ${s*.6}px Fredoka,sans-serif`;x.textAlign="center";x.textBaseline="middle";x.lineWidth=5;x.strokeText("5",0,1);x.fillText("5",0,1)}}
  x.restore()};
const draw=()=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#2b8fd6");g.addColorStop(1,"#125a9e");x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle="#ffffff3d";x.lineWidth=4;x.lineCap="round";for(let i=0;i<14;i++){const px=(i*137)%W,y=((i*.37+t*(.34+Math.min(.5,t*.0075)))%1.1)*H;x.beginPath();x.moveTo(px,y);x.quadraticCurveTo(px+14,y-9,px+28,y);x.quadraticCurveTo(px+42,y+9,px+56,y);x.stroke()}
  things.forEach(box);
  const bw=boatW(),bh=bw*655/480,by=H-bw*.95;if(img.complete&&img.naturalWidth&&!(safe>0&&(safe*8|0)%2)){x.save();x.translate(bx,by);x.rotate(Math.max(-.22,Math.min(.22,(tx-bx)*.006)));x.drawImage(img,-bw/2,-bh*.62,bw,bh);x.restore()}
  x.textAlign="center";x.textBaseline="alphabetic";x.font="700 26px Fredoka,sans-serif";for(const p of pops){x.globalAlpha=1-p.t/.8;x.lineWidth=6;x.strokeStyle=INK;x.fillStyle="#fff";x.strokeText(p.s,p.x,p.y-p.t*46);x.fillText(p.s,p.x,p.y-p.t*46)}x.globalAlpha=1};
const loop=n=>{if(!dlg.open)return;const dt=Math.min(.034,(n-last)/1000||0);last=n;if(playing&&!document.hidden)step(dt);draw();raf=requestAnimationFrame(loop)};
document.getElementById("t-run").onclick=()=>{img.src=img.src||"img/boat.webp";dlg.showModal();fit();hud();const b=best();show("Crate Run","Catch the crates and steer around the rocks. Gold crates are worth 5. Drag to steer, or use the left and right arrow keys."+(b?` Your best is ${b}.`:""),"Start");last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};
btn.onclick=start;document.getElementById("run-x").onclick=()=>dlg.close();dlg.addEventListener("close",()=>{playing=false;cancelAnimationFrame(raf)});
const aim=e=>{if(playing)tx=e.clientX-cv.getBoundingClientRect().left};cv.addEventListener("pointermove",aim);cv.addEventListener("pointerdown",aim);
dlg.addEventListener("keydown",e=>{if(/^(Arrow(Left|Right)|a|d)$/.test(e.key)&&playing){keys[e.key]=true;e.preventDefault()}});dlg.addEventListener("keyup",e=>{keys[e.key]=false});
addEventListener("resize",()=>{if(dlg.open)fit()});
}
