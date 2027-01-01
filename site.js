/* Clips, news, what's next, the live badge, the schedule and the seasonal looks */
{
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* clips: play only while on screen, and each has a pause button */
const PLAY='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 2.500v15l12-7.500z" fill="currentColor"/></svg>', PAUSE='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 3h4v14H4zM12 3h4v14h-4z" fill="currentColor"/></svg>';
document.querySelectorAll(".artbox video").forEach(v=>{const b=v.closest(".artbox").querySelector(".hold");let stopped=calm;v.muted=true;
  const show=()=>b.innerHTML=v.paused?PLAY:PAUSE;show();v.onplay=v.onpause=show;
  b.onclick=()=>{stopped=!v.paused;stopped?v.pause():v.play().catch(()=>{})};
  new IntersectionObserver(l=>l.forEach(i=>{if(i.isIntersecting){if(!stopped)v.play().catch(()=>{})}else v.pause()}),{threshold:.4}).observe(v)});

/* what's new */
const news=$("#news .news");
if(news){const row=n=>`<li><time datetime="${n.date}">${new Date(n.date+"T12:00").toLocaleDateString("en-US",{month:"short",day:"numeric"})}</time><b>${esc(n.on)}</b><span>${esc(n.text)}</span></li>`;
  news.innerHTML=NEWS.slice(0,4).map(row).join("");
  if(NEWS.length>4){const p=document.createElement("p");p.className="more";p.innerHTML='<button type="button" class="btn alt">Show older updates</button>';news.after(p);p.firstChild.onclick=()=>{news.innerHTML=NEWS.map(row).join("");p.remove();news.children[4].tabIndex=-1;news.children[4].focus({preventScroll:true})}}}

/* coming next */
const next=$("#next"), up=NEXT.filter(n=>new Date(n.at)>new Date()).sort((a,b)=>new Date(a.at)-new Date(b.at))[0];
if(next&&up){const d=new Date(up.at), days=Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-new Date(new Date().setHours(0,0,0,0)))/864e5);
  next.querySelector(".next").innerHTML=`<div><h3>${esc(up.title)}</h3><p>${esc(up.text)}</p><p><b>${d.toLocaleString("en-US",{weekday:"long",month:"long",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"})}</b></p></div><div class="count">${days<1?"Today":days===1?"Tomorrow":`In ${days} days`}</div>`;next.hidden=false}

/* schedule: written in US Central, shown in the visitor's own time */
const sch=$("#schedule");
if(sch&&SCHEDULE.length){const Z="America/Chicago", parts=d=>Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:Z,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}).formatToParts(d).map(p=>[p.type,+p.value]));
  const when=s=>{const n=parts(new Date()),[h,m]=s.time.split(":").map(Number),day=new Date(Date.UTC(n.year,n.month-1,n.day)).getUTCDay();let add=(s.day-day+7)%7;
    const guess=Date.UTC(n.year,n.month-1,n.day+add,h,m), g=parts(new Date(guess)), off=Date.UTC(g.year,g.month-1,g.day,g.hour,g.minute)-guess;let t=guess-off;if(t<Date.now()-36e5*3)t+=6048e5;return new Date(t)};
  sch.querySelector("ul").innerHTML=SCHEDULE.map(s=>({...s,at:when(s)})).sort((a,b)=>a.at-b.at).map(s=>`<li><time>${s.at.toLocaleDateString("en-US",{weekday:"short"})}</time><b>${s.at.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})}</b><span>${esc(s.what)}</span></li>`).join("");
  sch.querySelector(".note").textContent=`Times are in your time zone (${new Date().toLocaleTimeString("en-US",{timeZoneName:"short"}).split(" ").pop()}).`;sch.hidden=false}

/* video and footer links, once they're filled in */
const vid=$("#video");
if(vid&&/^[\w-]{11}$/.test(VIDEO)){vid.querySelector(".panel").innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${VIDEO}" title="Latest Shipdit video" loading="lazy" allow="fullscreen; picture-in-picture" style="display:block;width:100%;aspect-ratio:16/9;border:0"></iframe>`;vid.hidden=false}
const foot=$(".foot");
if(foot)foot.innerHTML=[["Join the Discord",DISCORD],["Leave a tip",TIPS],["Report a bug",BUGS]].filter(l=>/^https:\/\//.test(l[1])).map(l=>`<li><a href="${esc(l[1])}">${l[0]}</a></li>`).join("");

/* live on Twitch? While the channel is offline, Twitch swaps its preview picture for a "404" one.
   If the check can't run, nothing shows. */
const live=$("#live");
if(live){const check=()=>fetch(`https://static-cdn.jtvnw.net/previews-ttv/live_user_shipdit_-320x180.jpg?t=${Date.now()/6e4|0}`).then(r=>{const on=r.ok&&!r.redirected&&!r.url.includes("404_preview");live.hidden=!on;const a=document.querySelector('#socials a[href*="twitch.tv"] b');if(a)a.innerHTML="Twitch"+(on?' <span class="on-air">Live</span>':"");document.documentElement.dataset.twitch=on?"live":"offline"}).catch(()=>{document.documentElement.dataset.twitch="unknown"});check();setInterval(()=>document.hidden||check(),12e4)}

/* test the check by hand: ?check=channelname puts the answer in the tab title and changes nothing else */
const who=new URLSearchParams(location.search).get("check");
if(who&&/^\w{3,25}$/.test(who))fetch(`https://static-cdn.jtvnw.net/previews-ttv/live_user_${who.toLowerCase()}-320x180.jpg?t=${Date.now()}`).then(r=>document.title=who+": "+(r.ok&&!r.redirected&&!r.url.includes("404_preview")?"live":"offline")).catch(()=>document.title=who+": could not check");

/* seasons: winter Dec to Feb, summer Jun to Aug, Halloween Oct 15 to 31. Preview one with ?season=halloween */
const sky=$(".sky"), now=new Date(), md=(now.getMonth()+1)*100+now.getDate(), ask=new URLSearchParams(location.search).get("season");
const season=["winter","summer","halloween","none"].includes(ask)?ask:md>=1201||md<=229?"winter":md>=601&&md<=831?"summer":md>=1015&&md<=1031?"halloween":"none";
if(sky&&season!=="none"){document.documentElement.classList.add(season);
  const c=document.createElement("canvas");c.className="season";c.setAttribute("aria-hidden","true");sky.querySelector(".wrap").before(c);const x=c.getContext("2d");let W,H;
  const fit=()=>{const d=Math.min(2,devicePixelRatio||1);W=sky.clientWidth;H=sky.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);if(calm)draw(0)};
  const many=season==="winter"?Math.min(90,innerWidth/12|0):season==="halloween"?7:5;
  const bits=Array.from({length:many},(_,i)=>({x:Math.random(),y:Math.random(),r:Math.random(),s:.4+Math.random()*.6,i}));
  const draw=t=>{x.clearRect(0,0,W,H);t/=1000;
    for(const b of bits){
      if(season==="winter"){const y=((b.y+t*.035*b.s)%1)*(H+20)-10,px=b.x*W+Math.sin(t*.6+b.i)*14;x.fillStyle="#fff";x.globalAlpha=.55+.45*b.r;x.beginPath();x.arc(px,y,1.5+b.r*3,0,7);x.fill()}
      else{const dir=b.i%2?1:-1,px=((b.x+t*.02*b.s*dir)%1+1)%1*(W+120)-60,y=H*(.08+b.y*.3)+Math.sin(t*1.5+b.i)*8,f=Math.sin(t*(season==="summer"?3:8)*b.s+b.i)*.5+.5,s=12+b.r*12;
        x.globalAlpha=1;x.save();x.translate(px,y);
        if(season==="summer"){x.strokeStyle="#2a1a2e";x.lineWidth=3.5;x.lineCap="round";x.beginPath();x.moveTo(-s,-f*8);x.quadraticCurveTo(-s*.4,-s*.6-f*4,0,2);x.quadraticCurveTo(s*.4,-s*.6-f*4,s,-f*8);x.stroke()}
        else{x.fillStyle="#170c26";x.beginPath();x.moveTo(0,-4);x.quadraticCurveTo(s*.6,-s*(.2+f*.8),s*1.4,-f*s*.7);x.quadraticCurveTo(s,s*.15,s*.65,s*.3);x.quadraticCurveTo(s*.4,0,0,s*.55);x.quadraticCurveTo(-s*.4,0,-s*.65,s*.3);x.quadraticCurveTo(-s,s*.15,-s*1.4,-f*s*.7);x.quadraticCurveTo(-s*.6,-s*(.2+f*.8),0,-4);x.fill()}
        x.restore()}}
    x.globalAlpha=1};
  fit();addEventListener("resize",fit);let on=true;new IntersectionObserver(l=>{on=l[0].isIntersecting}).observe(sky);
  if(!calm){const loop=t=>{if(on&&!document.hidden)draw(t);requestAnimationFrame(loop)};requestAnimationFrame(loop)}}
}
