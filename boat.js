/* The interactive boat: drawing, movement, toys, sound and chat. His lines are in talk.js. */
const BOAT=`<svg viewBox="0 90 960 1310" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round"><defs><linearGradient id="bRed" x1="0" x2="1"><stop offset="0" stop-color="#ea3350"/><stop offset=".55" stop-color="#dd1f3e"/><stop offset="1" stop-color="#b80f2d"/></linearGradient><linearGradient id="bCream" x1="0" x2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".6" stop-color="#fdf1dd"/><stop offset="1" stop-color="#cdbfb0"/></linearGradient><linearGradient id="bGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfeeff"/><stop offset="1" stop-color="#eaf8ff"/></linearGradient><radialGradient id="bPoop" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#b47a45"/><stop offset=".6" stop-color="#8d5528"/><stop offset="1" stop-color="#6a3c1a"/></radialGradient><radialGradient id="bWater"><stop offset=".55" stop-color="#5fbdf0"/><stop offset="1" stop-color="#2f93d8"/></radialGradient><linearGradient id="bIris" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#241529"/><stop offset="1" stop-color="#5a3f8c"/></linearGradient><clipPath id="bGlassClip"><path d="M234 692 Q400 726 574 712 L578 872 Q400 890 222 838Z"/></clipPath><clipPath id="bHullClip"><path d="M62 932 Q84 988 160 994 Q250 996 330 1010 Q520 1052 680 1042 Q772 1030 788 992 L893 690 L760 1190 Q600 1268 350 1262 Q170 1236 108 1130Z"/></clipPath><clipPath id="bCabinClip"><path d="M196 640 L182 985 Q300 1060 480 1062 Q610 1060 662 1020 L684 890 L668 630Z"/></clipPath></defs><g class="b-water"><ellipse cx="470" cy="1196" rx="462" ry="186" fill="url(#bWater)"/><g fill="none" stroke="#fff" stroke-width="13" opacity=".75"><path class="b-ring" d="M60 1140 Q110 1320 380 1336 Q700 1330 850 1160" stroke-dasharray="62 40"/><path class="b-ring two" d="M22 1190 Q110 1366 400 1364 Q720 1360 900 1190" stroke-dasharray="34 58" opacity=".6"/></g></g><g class="b-ship"><path d="M62 922 L196 640 L790 606 Q888 622 893 672 L786 990 Q770 1030 680 1042 L330 1020 L110 985Z" fill="#7c0d22" stroke="#2a1a2e" stroke-width="44"/><path d="M128 962 L236 730 L780 726 L842 760 L768 1010 L600 1040 L128 985Z" fill="#e3bb7e"/><path d="M724 770 L700 1030 M790 770 L738 1026" stroke="#b98d50" stroke-width="7"/><g class="b-poop"><path d="M560 838 Q556 764 640 744 Q600 690 668 656 Q640 610 690 584 Q650 520 690 484 Q720 462 744 478 Q752 440 758 430 Q776 416 788 440 Q792 480 762 508 Q760 520 744 528 Q790 560 764 608 Q818 632 796 694 Q846 724 838 784 Q820 850 700 852 Q590 856 560 838Z" fill="url(#bPoop)" stroke="#2a1a2e" stroke-width="22"/><path d="M690 632 Q732 636 764 608 M672 716 Q756 730 796 694" fill="none" stroke="#5c3315" stroke-width="9" opacity=".7"/><path class="b-peye" d="M706 676 Q730 642 756 680" fill="none" stroke="#2a1a2e" stroke-width="13"/><path d="M660 706 L716 704 Q700 742 666 738Z" fill="#8d1230" stroke="#2a1a2e" stroke-width="11"/><ellipse cx="770" cy="712" rx="22" ry="15" fill="#ff9aa8"/></g><g class="b-top"><path d="M372 180 L372 460 L524 460 L524 180Z" fill="url(#bRed)" stroke="#2a1a2e" stroke-width="20"/><path d="M382 240 H514 V336 Q450 360 382 336Z" fill="#fff"/><path d="M382 272 Q450 296 514 272 V306 Q450 330 382 306Z" fill="#f7b21b"/><path d="M360 146 Q360 112 448 108 Q538 112 538 146 L536 214 Q500 250 448 250 Q392 248 362 214Z" fill="#453a4c" stroke="#2a1a2e" stroke-width="20"/><ellipse cx="449" cy="150" rx="80" ry="34" fill="#5a4d62"/><ellipse cx="449" cy="150" rx="44" ry="19" fill="#17101a"/></g><path d="M196 640 L182 985 Q300 1060 480 1062 Q610 1060 662 1020 L684 890 L668 630Z" fill="url(#bCream)" stroke="#2a1a2e" stroke-width="22"/><g clip-path="url(#bCabinClip)"><path d="M170 916 Q300 1000 470 996 Q610 986 700 906 V1080 H170Z" fill="url(#bRed)"/><path d="M170 916 Q300 1000 470 996 Q610 986 700 906" fill="none" stroke="#f7b21b" stroke-width="22"/></g><path d="M634 690 L654 684 Q660 770 640 838 L630 836Z" fill="#7fb9dc" stroke="#2a1a2e" stroke-width="13"/><path d="M234 692 Q400 726 574 712 L578 872 Q400 890 222 838Z" fill="url(#bGlass)" stroke="#2a1a2e" stroke-width="40"/><path d="M234 692 Q400 726 574 712 L578 872 Q400 890 222 838Z" fill="url(#bGlass)"/><g clip-path="url(#bGlassClip)"><path d="M330 690 L440 700 L360 900 L250 880Z" fill="#fff" opacity=".45"/><g class="b-eyes"><g><ellipse cx="288" cy="780" rx="42" ry="60" fill="url(#bIris)"/><circle cx="302" cy="758" r="19" fill="#fff"/><circle cx="270" cy="806" r="9" fill="#fff"/></g><g><ellipse cx="506" cy="802" rx="45" ry="62" fill="url(#bIris)"/><circle cx="521" cy="780" r="20" fill="#fff"/><circle cx="486" cy="830" r="10" fill="#fff"/></g></g><g class="b-lid"><path d="M200 660 H620 V900 H200Z" fill="#fdf1dd"/><path d="M250 796 Q290 826 328 802 M466 816 Q508 846 548 818" fill="none" stroke="#2a1a2e" stroke-width="13"/></g></g><ellipse cx="216" cy="880" rx="26" ry="20" fill="#ff9aa8" transform="rotate(38 216 880)"/><ellipse cx="582" cy="916" rx="32" ry="22" fill="#ff9aa8" transform="rotate(-14 582 916)"/><g class="b-mouth"><path d="M318 898 Q390 916 460 908 Q444 966 392 968 Q344 962 318 898Z" fill="#8d1230" stroke="#2a1a2e" stroke-width="14"/><path d="M362 950 Q388 928 416 948 Q404 962 390 962 Q374 961 362 950Z" fill="#ff8d9d"/></g><path d="M160 566 Q150 610 190 636 Q300 692 460 690 Q600 688 668 648 Q696 612 692 540Z" fill="#f7b21b" stroke="#2a1a2e" stroke-width="22"/><path d="M158 550 L212 496 L320 460 Q330 420 390 414 L520 432 Q548 446 640 474 L694 520 Q690 590 650 622 Q540 652 420 646 Q250 640 158 580Z" fill="url(#bRed)" stroke="#2a1a2e" stroke-width="22"/><path d="M212 504 Q236 552 320 570 Q460 590 580 574 Q636 552 640 480" fill="none" stroke="#2a1a2e" stroke-width="13"/><path d="M312 470 Q330 418 392 416 L510 430 Q552 442 544 468 Q526 510 480 514 Q400 514 334 494 Q312 488 312 470Z" fill="#ef4059" stroke="#2a1a2e" stroke-width="13"/><path d="M190 548 Q206 522 236 512" fill="none" stroke="#ff8a98" stroke-width="13" opacity=".8"/><g clip-path="url(#bHullClip)"><path d="M40 900 H920 V1300 H40Z" fill="url(#bRed)"/><path d="M60 1010 Q200 1140 350 1140 Q600 1144 900 1010 V1090 Q620 1212 350 1206 Q180 1200 60 1090Z" fill="#f7b21b"/><path d="M60 1050 Q200 1160 350 1162 Q620 1164 900 1040 V1064 Q620 1188 350 1184 Q180 1178 60 1074Z" fill="#fff"/><path d="M60 1000 Q200 1122 350 1124 Q600 1126 900 990 V1016 Q620 1146 350 1144 Q190 1140 60 1026Z" fill="#fff"/><path d="M870 700 L700 1290 H920 V700Z" fill="#6a0820" opacity=".35"/></g><path d="M62 932 L108 1130 Q170 1236 350 1262 Q600 1268 760 1190 L893 690" fill="none" stroke="#2a1a2e" stroke-width="24"/><path d="M134 1000 L330 1014 Q480 1046 612 1052 L604 1120 Q470 1128 372 1114 Q240 1104 154 1070Z" fill="#453a4c" stroke="#2a1a2e" stroke-width="16"/><path d="M190 1010 L202 1080 M236 1014 L244 1092 M282 1016 L288 1098 M330 1022 L334 1104 M380 1030 L382 1108 M436 1040 L434 1112 M496 1048 L490 1114 M556 1054 L548 1116" stroke="#2a1a2e" stroke-width="7"/><path d="M62 922 Q84 976 160 980 Q250 982 330 996 Q520 1038 680 1028 Q770 1016 786 978 L886 672 Q874 636 806 618 M62 922 L190 668" fill="none" stroke="#2a1a2e" stroke-width="44"/><path d="M62 922 Q84 976 160 980 Q250 982 330 996 Q520 1038 680 1028 Q770 1016 786 978 L886 672 Q874 636 806 618 M62 922 L190 668" fill="none" stroke="#f7b21b" stroke-width="20"/><path class="b-foam" d="M88 1120 Q150 1262 350 1282 Q610 1290 778 1196 L838 1000" fill="none" stroke="#fff" stroke-width="32"/></g></svg>`;
{
const $=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
const decks=new WeakMap(), pick=a=>{let d=decks.get(a);if(!d||!d.length){const last=d&&d.last;d=[...a];for(let i=d.length;i>1;){const j=Math.random()*i--|0;[d[i],d[j]]=[d[j],d[i]]}if(d.length>1&&d[d.length-1]===last)d.reverse();decks.set(a,d)}return d.last=d.pop()};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches, touch=matchMedia("(hover:none)").matches;
const live=l=>l.filter(p=>!p.hidden), plain=s=>s.toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};

/* ---------- on the page ---------- */
const BASE=300, RATIO=1310/960, slip=document.getElementById("slip");
const cv=$("canvas","fx"), boat=$("div","ship",`<div class="ship-in">${BOAT}<button class="grab" type="button" aria-label="Shipdit the tugboat. Press to poke him."></button><button class="mate" type="button" tabindex="-1" aria-label="Poke the first mate"></button></div>`);
const bub=$("button","bub"); bub.type="button"; bub.hidden=true;
const chat=$("div","chat",`<div class="chat-top"><b>Shipdit</b><span>Toy boat. Saves nothing you type.</span><button type="button" class="x" aria-label="Close chat"><svg viewBox="0 0 20 20" width="18" height="18"><path d="M3 3l14 14M17 3 3 17" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></button></div><div class="log" tabindex="0" aria-label="Chat with Shipdit"></div><div class="chips"></div><form autocomplete="off"><input maxlength="140" aria-label="Say something to Shipdit" placeholder="Say something" enterkeyhint="send"><button class="send" type="submit">Send</button></form>`);
chat.setAttribute("role","dialog"); chat.setAttribute("aria-label","Chat with Shipdit"); chat.hidden=true;
const sr=$("div","sr"); sr.setAttribute("role","status");
document.body.append(cv,chat,boat,bub,sr);
const inner=boat.firstChild, grab=boat.querySelector(".grab"), mate=boat.querySelector(".mate"), eyes=boat.querySelector(".b-eyes"), poopEl=boat.querySelector(".b-poop");
const log=chat.querySelector(".log"), chipBox=chat.querySelector(".chips"), form=chat.querySelector("form"), input=form.firstChild;

/* ---------- sound: made here, no files, and only after a touch ---------- */
let ac, out, muted=store.get("shipdit-mute")==="1";
const wakeAudio=()=>{if(muted)return null;try{if(!ac){ac=new (window.AudioContext||webkitAudioContext)();out=ac.createGain();out.gain.value=.5;out.connect(ac.destination)}if(ac.state!=="running")ac.resume();return ac}catch{return null}};
const tone=(f,t,d,{type="sine",v=.2,to=f,lp=0}={})=>{if(muted||!ac)return;const s=ac.currentTime+t,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+Math.min(.03,d/3));g.gain.setValueAtTime(v,s+d*.6);g.gain.exponentialRampToValueAtTime(.0001,s+d);let n=o;if(lp){const l=ac.createBiquadFilter();l.type="lowpass";l.frequency.value=lp;o.connect(l);n=l}n.connect(g).connect(out);o.start(s);o.stop(s+d+.02)};
const sfx={
  boop:()=>tone(420,0,.12,{v:.25,to:760}),
  bonk:()=>tone(190,0,.18,{type:"triangle",v:.4,to:70}),
  whee:()=>tone(360,0,.5,{v:.16,to:1150}),
  giggle:()=>[620,780,640,820].forEach((f,i)=>tone(f,i*.08,.07,{type:"triangle",v:.18,to:f*1.15})),
  catch:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.07,.16,{type:"triangle",v:.2})),
  babble:()=>tone(230+Math.random()*190,0,.055,{type:"triangle",v:.1}),
  splash:()=>{if(muted||!ac)return;const n=ac.sampleRate*.35|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2;const s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;l.type="bandpass";l.frequency.value=1100;l.Q.value=.6;g.gain.value=.35;s.connect(l).connect(g).connect(out);s.start()}
};
const muteBtn=document.getElementById("mute");
const showMute=()=>{muteBtn.setAttribute("aria-pressed",String(!muted));muteBtn.querySelector("span").textContent=muted?"Sound off":"Sound on"};
muteBtn.onclick=()=>{muted=!muted;store.set("shipdit-mute",muted?"1":"0");showMute();if(!muted){wakeAudio();sfx.boop()}};
showMute();

/* ---------- smoke, splashes, confetti ---------- */
const cx=cv.getContext("2d"); let bits=[], W=innerWidth, H=innerHeight;
const size=()=>{W=document.documentElement.clientWidth;H=innerHeight;const d=Math.min(2,devicePixelRatio||1);cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};
size(); addEventListener("resize",size);
const bit=o=>{if(!calm&&bits.length<220)bits.push({vx:0,vy:0,g:0,r:6,grow:0,life:1,t:0,c:"#fff",...o})};
const splash=(x,y,n=16)=>{for(let i=0;i<n;i++){const a=Math.PI*(1+Math.random());bit({x,y,vx:Math.cos(a)*(80+Math.random()*190),vy:Math.sin(a)*(120+Math.random()*230),g:720,r:3+Math.random()*6,life:.8,c:["#fff","#bfe8fc","#5fbdf0"][i%3]})}};
const puff=(n=1,big=1)=>{const s=scale*BASE;for(let i=0;i<n;i++)bit({kind:"smoke",x:x+flip*s*-.032+(Math.random()-.5)*6,y:y-s*.6-i*s*.05,vx:(Math.random()-.5)*24,vy:-50-Math.random()*50*big,r:s*.03*big,grow:s*.07*big,life:1.5})};
const party=(x,y)=>{for(let i=0;i<26;i++){const a=Math.random()*6.28,v=120+Math.random()*260;bit({kind:"bit",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,g:600,r:4+Math.random()*4,life:1.1,c:["#dc1f3c","#f7b21b","#fff","#5fbdf0"][i%4]})}};
let dirty=false;
const draw=dt=>{if(!bits.length&&!dirty)return;cx.clearRect(0,0,W,H);dirty=bits.length>0;
  bits=bits.filter(b=>(b.t+=dt)<b.life);
  for(const b of bits){b.vy+=b.g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.grow*dt;cx.globalAlpha=Math.min(1,(1-b.t/b.life)*1.8);cx.fillStyle=b.c;cx.beginPath();
    if(b.kind==="wake"){cx.strokeStyle="#fff";cx.globalAlpha*=.55;cx.lineWidth=3;cx.ellipse(b.x,b.y,b.r,b.r*.36,0,0,7);cx.stroke();continue}
    if(b.kind==="bit"){cx.fillRect(b.x,b.y,b.r*1.5,b.r);continue}
    cx.arc(b.x,b.y,b.r,0,7);cx.fill();if(b.kind==="smoke"){cx.strokeStyle="#2a1a2e";cx.lineWidth=3;cx.stroke()}}
  cx.globalAlpha=1};

/* ---------- speech bubble ---------- */
let bubT=0;
const say=(t,ms)=>{if(!chat.hidden)return;bub.textContent=t;bub.hidden=false;placeBub();clearTimeout(bubT);bubT=setTimeout(()=>bub.hidden=true,ms||1500+t.length*55);let n=0;const k=setInterval(()=>{sfx.babble();if(++n>Math.min(9,t.length/6))clearInterval(k)},85);wiggleMouth(Math.min(1800,t.length*45))};
const placeBub=()=>{if(bub.hidden)return;const s=scale*BASE,w=bub.offsetWidth,h=bub.offsetHeight,cxp=clamp(x,w/2+10,W-w/2-10);let ty=y-s*.68-h-6;const below=ty<8;if(below)ty=Math.min(H-h-8,y+s*.56);bub.classList.toggle("below",below);bub.style.transform=`translate(${cxp-w/2}px,${ty}px)`;bub.style.setProperty("--tail",clamp(x-cxp+w/2,24,w-24)+"px")};
let mouthT=0; const wiggleMouth=ms=>{boat.classList.add("talk");clearTimeout(mouthT);mouthT=setTimeout(()=>boat.classList.remove("talk"),ms)};

/* ---------- how he moves ---------- */
let x=0,y=0,vx=0,vy=0,rot=0,spin=0,flip=1,face=1,scale=1,hop=0,hopV=0,mode="home",px=-1,py=-1,overLink=false,lastMove=0,tapAt=0,lastTouch=performance.now(),asleep=false,hold=null,pokes=0,pokedAt=0,bonks=0,last=0,wakeT=0,puffT=0;
const small=()=>W<701;
const atTop=()=>slip.getBoundingClientRect().bottom>H*.3;
const homeSpot=()=>{const r=slip.getBoundingClientRect();return{x:r.left+r.width/2,y:r.bottom-wantScale()*BASE*RATIO*.5-4}};
const wantScale=()=>!chat.hidden?(small()?.33:.5):atTop()?(small()?.66:mode==="home"?.94:.74):(small()?.3:.46);
const goal=()=>{const s=scale*BASE,hw=s*.46,hh=s*.6;
  if(!chat.hidden){const r=chat.getBoundingClientRect();return{x:r.left+r.width*.74,y:Math.max(hh,r.top-s*.5)}}
  const now=performance.now(); let g;
  if(calm||now-lastMove>7000&&!(touch&&now-tapAt<5000))g=null;
  else if(px>=0){const dx=x-px,dy=y-py,d=Math.hypot(dx,dy)||1,far=s*.62+(overLink?70:0);
    if(touch)g={x:px,y:py};
    else if(d>far+14||overLink&&d<far)g={x:px+dx/d*far,y:py+dy/d*far}; else g={x,y}}
  if(!g){mode="home";if(atTop())return homeSpot();g={x:W-hw-6,y:H-hh-4}} else mode="follow";
  g.x=clamp(g.x,hw,W-hw);g.y=clamp(g.y,hh,H-hh);
  // stay off the buttons
  if(!overLink)for(const b of document.querySelectorAll(".btn,.socials a,nav a,nav button,.toys button")){const r=b.getBoundingClientRect();if(r.bottom<0||r.top>H)continue;
    if(g.x+hw*.8>r.left&&g.x-hw*.8<r.right&&g.y+hh*.8>r.top&&g.y-hh*.8<r.bottom){const up=r.top-hh*.82,dn=r.bottom+hh*.82;g.y=up>hh?up:dn<H-hh*.5?dn:g.y}}
  return g};
const step=now=>{const dt=Math.min(.034,(now-last)/1000||.016);last=now;
  scale+=(wantScale()-scale)*Math.min(1,dt*7);const s=scale*BASE,hw=s*.44,hh=s*.56;
  if(mode==="held"){const ox=x,oy=y;x+=(hold.x-x)*.5;y+=(hold.y-y)*.5;vx=vx*.6+(x-ox)/dt*.4;vy=vy*.6+(y-oy)/dt*.4}
  else if(mode==="fling"){x+=vx*dt;y+=vy*dt;const f=Math.exp(-1.25*dt);vx*=f;vy*=f;let hit=0;
    if(x<hw&&vx<0||x>W-hw&&vx>0){vx*=-.78;hit=1}if(y<hh&&vy<0||y>H-hh&&vy>0){vy*=-.78;hit=1}x=clamp(x,hw,W-hw);y=clamp(y,hh,H-hh);
    if(hit){bonks++;spin=vx*.9;sfx.bonk();sfx.splash();splash(x,y+s*.3);if(bonks===2)say(pick(TALK.bonk),1200)}
    if(Math.hypot(vx,vy)<90){mode="follow";lastMove=now;px=touch?x:px}}
  else{const g=goal();
    if(calm){x=g.x;y=g.y}else{const docked=mode==="home"||!chat.hidden,k=docked?30:16,c=docked?10:7;vx+=((g.x-x)*k-vx*c)*dt;vy+=((g.y-y)*k-vy*c)*dt;const v=Math.hypot(vx,vy),m=1500;if(v>m){vx*=m/v;vy*=m/v}x+=vx*dt;y+=vy*dt}}
  const speed=Math.hypot(vx,vy);
  if(Math.abs(vx)>70&&mode!=="held")face=vx>0?-1:1; if(!chat.hidden)face=1;
  flip+=(face-flip)*Math.min(1,dt*16);
  if(mode==="fling"&&!calm)rot+=spin*dt;else{rot=((rot+180)%360+360)%360-180;const aim=clamp(vx*.022,-20,20)+(calm?0:Math.sin(now/760)*2.6);rot+=(aim-rot)*Math.min(1,dt*7)}
  if(hop>0||hopV>0){hop+=hopV*dt;hopV-=1500*dt;if(hop<=0){hop=0;hopV=0;splash(x,y+s*.4,8)}}
  if(speed>120&&!calm&&now-wakeT>90){wakeT=now;bit({kind:"wake",x,y:y+s*.42,r:s*.2,grow:90,life:.7})}
  if(!asleep&&now-puffT>(speed>200?260:1700)){puffT=now;puff()}
  const bob=calm||mode==="held"?0:Math.sin(now/620)*s*.02;
  boat.style.transform=`translate(${x-BASE/2}px,${y-BASE*RATIO/2+bob-hop}px) rotate(${rot}deg) scale(${scale})`;
  inner.style.transform=`scaleX(${Math.abs(flip)<.5?.5*Math.sign(flip||1):flip})`;
  // eyes on the visitor
  const tx=px<0?x:px,ty=px<0?y+40:py,ex=tx-x,ey=ty-(y-s*.05),ed=Math.hypot(ex,ey)||1,k=Math.min(1,ed/120);
  eyes.style.transform=`translate(${ex/ed*20*k*Math.sign(flip||1)}px,${ey/ed*15*k}px)`;
  if(!asleep&&chat.hidden&&mode==="home"&&now-lastTouch>24000){asleep=true;boat.classList.add("shut");say(pick(TALK.sleepy),4000)}
  draw(dt);placeBub();if(!document.hidden)requestAnimationFrame(step)};
document.addEventListener("visibilitychange",()=>{if(!document.hidden){last=performance.now();requestAnimationFrame(step)}});
const stir=quiet=>{lastTouch=performance.now();if(asleep){asleep=false;boat.classList.remove("shut");if(!quiet)say(pick(TALK.wake))}};
const blink=()=>{if(!asleep){boat.classList.add("shut");setTimeout(()=>asleep||boat.classList.remove("shut"),130)}setTimeout(blink,2200+Math.random()*3600)};setTimeout(blink,2600);

/* ---------- toys ---------- */
const jump=v=>{if(!calm&&hop===0)hopV=v||430};
const poke=quiet=>{wakeAudio();sfx.boop();puff(4,1.8);jump();const n=performance.now();pokes=n-pokedAt<1400?pokes+1:1;pokedAt=n;boat.classList.add("wow");setTimeout(()=>boat.classList.remove("wow"),650);
  if(pokes===6&&!calm){spin=1080;mode="fling";vx=(Math.random()<.5?-1:1)*900;vy=-500;bonks=0;if(!quiet)say(pick(TALK.tooMuch))}else if(!quiet&&(pokes===1||pokes%3===0))say(pick(TALK.poke),1300)};
const pokeMate=()=>{wakeAudio();stir(true);sfx.giggle();poopEl.classList.remove("boing");void poopEl.getBoundingClientRect();poopEl.classList.add("boing");say(pick(TALK.poop))};
mate.onclick=pokeMate;

grab.addEventListener("pointerdown",e=>{if(e.button)return;wakeAudio();stir(true);hold={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,moved:false,ox:x-e.clientX,oy:y-e.clientY};grab.setPointerCapture(e.pointerId)});
grab.addEventListener("pointermove",e=>{if(!hold)return;if(!hold.moved&&Math.hypot(e.clientX-hold.sx,e.clientY-hold.sy)>9&&!calm&&chat.hidden){hold.moved=true;mode="held";boat.classList.add("wow");say(pick(TALK.held),1500)}hold.x=e.clientX+hold.ox;hold.y=e.clientY+hold.oy});
const drop=()=>{if(!hold)return;const h=hold;hold=null;boat.classList.remove("wow");if(h.moved){suppress=true;setTimeout(()=>suppress=false,60);const v=Math.hypot(vx,vy);if(v>420){const m=Math.min(1,2600/v);vx*=m;vy*=m;spin=vx*.5;bonks=0;mode="fling";sfx.whee();say(pick(TALK.thrown),1300)}else{mode="follow";lastMove=performance.now();if(touch){px=x;py=y;tapAt=lastMove}sfx.splash();splash(x,y+scale*BASE*.4)}}};
let suppress=false;
grab.addEventListener("pointerup",drop);grab.addEventListener("pointercancel",drop);
grab.onclick=()=>{if(suppress)return;stir(true);poke(!chat.hidden)};

addEventListener("pointermove",e=>{if(touch||e.pointerType==="touch")return;px=e.clientX;py=e.clientY;lastMove=performance.now();overLink=!!(e.target.closest&&e.target.closest("a,.btn,.toys button,nav button"));if(asleep)stir()},{passive:true});
addEventListener("click",e=>{if(e.target.closest("a,button,input,.chat,.card,p,h1,h2"))return;wakeAudio();stir(true);bit({kind:"wake",x:e.clientX,y:e.clientY,r:8,grow:130,life:.7});px=e.clientX;py=e.clientY;lastMove=tapAt=performance.now()});
if(touch)addEventListener("scroll",()=>{if(mode==="follow")lastMove=tapAt=0},{passive:true});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!chat.hidden)closeChat()});
// he has thoughts about each project
const told={}; const remark=el=>{const p=[...GAMES,...APPLICATIONS].find(q=>q.name===el.dataset.name);if(p&&p.boat&&!told[p.name]&&chat.hidden&&bub.hidden&&mode!=="held"){told[p.name]=1;say(p.boat,4600)}};
document.querySelectorAll(".card").forEach(c=>c.addEventListener("pointerenter",e=>{if(e.pointerType!=="touch")remark(c)}));
if(touch&&"IntersectionObserver"in window){const io=new IntersectionObserver(l=>l.forEach(i=>i.isIntersecting&&remark(i.target)),{threshold:.85});document.querySelectorAll(".card").forEach(c=>io.observe(c))}
document.getElementById("t-talk").onclick=()=>openChat();
bub.onclick=()=>openChat();

/* ---------- chat ---------- */
const SETS=[["Pick a game for me","Tell me a joke","Hide and seek","Do a trick"],["Give me a riddle","Pick a game for me","Tell me a story","Flip a coin"],["Rock paper scissors","Tell me a secret","Pick a game for me","Would you rather"],["Tell me a fact","Tell me my fortune","Do a trick","Pick a game for me"]];
let START=SETS[0], setAt=0, topic=null, riddle=null, lastLine="";
let busy=0, game=null, lastSay="", lastFocus=null, lost=0;
const line=(who,t)=>{const d=$("div","msg "+who);d.textContent=t;log.append(d);log.scrollTop=log.scrollHeight;return d};
const chips=list=>{chipBox.replaceChildren(...list.map(c=>{const b=typeof c==="string"?$("button"):$("a");if(typeof c==="string"){b.type="button";b.textContent=c;b.onclick=()=>hear(c)}else{b.textContent=c[0];b.href=c[1];b.className="go"}return b}))};
const speak=r=>{const id=++busy,dots=line("him dots","");dots.innerHTML="<i></i><i></i><i></i>";chips([]);puff(2);
  setTimeout(()=>{if(id!==busy){dots.remove();return}dots.classList.remove("dots");dots.textContent="";const words=r.say.split(" ");let i=0;sr.textContent=r.say;wiggleMouth(words.length*62+200);if(r.act)r.act();
    const next=()=>{if(id!==busy){dots.textContent=r.say;return}dots.textContent+=(i?" ":"")+words[i++];if(i%2)sfx.babble();log.scrollTop=log.scrollHeight;if(i<words.length)setTimeout(next,calm?0:58);else{chips(r.chips||START);log.scrollTop=log.scrollHeight}};next()},calm?80:480+Math.random()*320)};
const fresh=pick;
const playLink=p=>[[p.button,p.link],"Another one","Tell me a joke"];

const PERSONAL=[/[^\s@]+@[^\s@]+\.[a-z]{2,}/i,/(?:\+?\d[\s().-]*){7,}/,/\b\d{1,5}\s+(?:[nsew]\.?\s+)?[a-z0-9]+(?:\s+[a-z0-9]+)?\s+(?:st|street|ave|avenue|rd|road|dr|drive|ln|lane|blvd|court|ct|way)\b/i,/\bmy (?:full |real |last |first )?(?:name|address|phone|number|email|birthday|school|password|ssn|pin)(?:'s| is|:)/i,/\bi(?:'m| am) \d{1,2}\b/i,/\bi (?:live|go to school|work) (?:in|at|on|near)\b/i];
const WHO=/\b(captain|owner|creator|maker|developer|dev|streamer|he|she|they|him|her|his|their|them|your|you|shipdit|who|anyone|someone)\b/;
const PRIVATE=/\b(real name|full name|last name|first name|address|live|lives|living|located|location|city|town|state|country|from|phone|number|email|e mail|age|old|birthday|born|job|work|works|employer|married|wife|husband|girlfriend|boyfriend|dating|single|kids|family|parents|brother|sister|school|religion|money|income|rich|face|look like|dox|ip)\b/;
const think=raw=>{const t=" "+plain(raw)+" ", w=t.trim().split(" ");
  if(/\b(kill myself|killing myself|suicide|suicidal|kms|end my life|end it all|want to die|wanna die|don t want to (?:live|be alive)|hurt myself|hurting myself|cut myself|cutting myself|self harm|hurting me|abusing me)\b/.test(t))return{say:TALK.hardTimes,chips:[]};
  if(/\bpassword|passcode\b/.test(t))return{say:TALK.password};
  if(PERSONAL.some(r=>r.test(raw)))return{say:TALK.theirInfo,hide:true};
  const quit=/\b(give up|stop|quit|never mind|nevermind|cancel)\b/.test(t);
  if(game==="riddle"){const ans=riddle[1].split(" ");if(ans.some(a=>w.some(k=>near(k,a)))){game=null;return{say:pick(TALK.riddleRight),act:()=>{sfx.catch();party(x,y);jump(560)},chips:["Another riddle","Tell me a joke","Pick a game for me"]}}
    if(quit||/\b(what is it|tell me (?:the|what) .*|answer|idk|dunno|no idea|don t know)\b/.test(t)){game=null;return{say:`It was: ${ans[0]}! Don't feel bad. I read the answers first.`,chips:["Another riddle","Tell me a joke","Do a trick"]}}
    if(w.length<4&&!/\b(joke|game|trick|riddle|fact|story|hi|hello|bye)s?\b/.test(t))return{say:pick(TALK.riddleWrong),chips:["Give up","Another riddle"]};game=null}
  if(game==="rps"){const me=["rock","paper","scissors"],u=me.findIndex(m=>w.some(k=>near(k,m)||m==="scissors"&&k==="scissor"));if(u>=0&&w.length<4){const b=Math.random()*3|0,o=(u-b+3)%3;return{say:`I pick ${me[b]}! ${o===0?"A tie! Great minds.":o===1?"You win! I demand a rematch.":"I win! I have no hands and I still win."}`,act:o===1?()=>{sfx.catch();party(x,y)}:null,chips:["Rock","Paper","Scissors","Stop"]}}if(quit){game=null;return{say:"Good game! My flippers are tired."}}game=null}
  if(game==="rather"){game=null;if(!/^(no|stop|another|next|give|tell|what|why|who|how|pick|do|can)\b/.test(t.trim()))return{say:pick(TALK.wouldYouBack),chips:["Would you rather","Tell me a joke","Pick a game for me"]}}
  if(game==="seek"){const n=w.map(Number).find(n=>n>=1&&n<=20);if(n)return seek(n);if(quit){game=null;return{say:"The treasure stays hidden! For now."}}if(!/number|seek|guess/.test(t))game=null}
  if(game==="mood"){game=null;const g=live(GAMES),q=/break|smash|blow|chaos|shoot/.test(t)?"BREAKPOINT":/plan|think|football|dice/.test(t)?"Gridiron Tactics":/robot|mech|build|upgrade/.test(t)?"SYNERGON":"",p=g.find(p=>p.name===q);if(p)return about(p)}
  if(/\bwho (made|built|owns|runs|is behind|created)\b/.test(t))return{say:"Shipdit did! That's the streamer and builder behind all of this. That's all you'll get out of me, but the socials will tell you more.",chips:link("Twitch").concat(START.slice(0,2))};
  if(/\bwho are you|your name|what are you\b/.test(t))return{say:"I'm Shipdit! Tugboat, greeter, professional floater."};
  if(/\bhow old are you\b/.test(t))return{say:"Old enough to float. Young enough to splash about it."};
  if(PRIVATE.test(t)&&WHO.test(t)&&!/\b(how|does|do) (it|this|that) works?\b|\b(go|goes|going|get|are|is) (you |he |she |they )?live( now| today| tonight)? $|\bwhen\b.*\blive\b/.test(t))return{say:fresh(TALK.privateInfo)};
  const all=[...live(GAMES),...live(APPLICATIONS)], hit=all.find(p=>{const n=plain(p.name).replace(/^the /,"");return t.includes(n)||n.split(" ").some(k=>k.length>5&&t.includes(" "+k+" "))}); if(hit)return about(hit);
  const m=raw.replace(/,/g,"").match(/(-?\d+(?:\.\d+)?)\s*(\+|-|\*|x|×|\/|÷|plus|minus|times|divided by)\s*(-?\d+(?:\.\d+)?)/i);
  if(m){const a=+m[1],b=+m[3],o=m[2].toLowerCase(),v=/\+|plus/.test(o)?a+b:/-|minus/.test(o)?a-b:/\/|÷|div/.test(o)?a/b:a*b;return{say:Number.isFinite(v)?`${+v.toFixed(4)}! I counted on my rivets.`:"Dividing by zero is how you get whirlpools. No thank you."}}
  if(/\b(rock paper|rps|paper scissors)\b/.test(t)){game="rps";return{say:"Rock, paper, scissors! Ready? Pick yours.",chips:["Rock","Paper","Scissors"]}}
  if(/\briddles?\b/.test(t)){game="riddle";riddle=pick(TALK.riddles);return{say:riddle[0],chips:["Give up","Another riddle"]}}
  if(/\bwould you rather\b/.test(t)){game="rather";const q=pick(TALK.wouldYou);return{say:q,chips:["The first one","The second one"]}}
  if(/\b(coin|heads or tails)\b/.test(t))return{say:`${pick(["Up it goes...","Flipping!","And... splash!"])} ${Math.random()<.5?"Heads!":"Tails!"}`,chips:["Flip a coin again","Roll a die","Pick a game for me"]};
  if(/\b(roll|dice|die)\b/.test(t)&&/\b(roll|dice)\b/.test(t))return{say:`You rolled a ${1+Math.random()*6|0}! The harbor gasps.`,chips:["Roll again","Flip a coin","Rock paper scissors"]};
  if(/\b(fortune|predict|future|8 ?ball|will i|should i)\b/.test(t))return{say:pick(TALK.fortune),chips:["Tell me my fortune","Flip a coin","Tell me a joke"]};
  if(/\b(story|stories|tale)\b/.test(t))return{say:pick(TALK.story),chips:["Another story","Tell me a joke","Pick a game for me"]};
  if(/\b(poem|poems|poetry|rhyme|rap)\b/.test(t))return{say:pick(TALK.poem),chips:["Another poem","Tell me a story","Do a trick"]};
  if(/\b(compliment|flatter|say something nice)\b/.test(t))return{say:pick(TALK.compliment)};
  if(/\b(roast|insult)\b/.test(t))return{say:pick(TALK.roast),chips:["Compliment me","Tell me a joke"]};
  if(w.length<5&&/^(why|how come|really|tell me more|more|go on|and|explain|what do you mean|how so|for real)\b/.test(t.trim())&&(topic||w.length<3||/more|mean/.test(t))){const a=topic;topic=null;return{say:pick(a&&a.more||TALK.more)}}
  if(w.length<4&&/^(yes|yeah|yep|yup|ya|sure|ok|okay|please)\b/.test(t.trim())&&/\b(want|games\?) .*joke|jokes\?|joke to make up/i.test(lastLine))return{say:pick(TALK.jokes),chips:["Another joke","Tell me a fact","Pick a game for me"]};
  if(w.length<4&&/^(yes|yeah|yep|yup|ya|sure|aye|y|of course|absolutely|totally|no|nope|nah|n)\b/.test(t.trim())){const y=/^(yes|yeah|yep|yup|ya|sure|aye|y|of|abs|tot)/.test(t.trim()),a=topic&&(y?topic.yes:topic.no);topic=null;return{say:pick(a||(y?TALK.yes:TALK.no))}}
  if(w.length<3&&/^(ok|okay|k|kk|alright|cool ok|got it|fine)\b/.test(t.trim()))return{say:pick(TALK.ok)};
  if(/\b(another|something else|different)\b/.test(t)&&!/\b(jokes?|facts?|secrets?|tricks?)\b/.test(t))return about(pick(all.filter(p=>p.name!==lastSay)));
  if(/\b(pick|recommend|suggest|which|choose|bored|surprise)\b/.test(t)){game="mood";return{say:"Ooh, a match to make! What are you in the mood for?",chips:["Smash everything","Build a mech","Plan a football play"]}}
  if(/\b(games?|play|playing)\b/.test(t)&&!/\b(make|making|made|build|create|code)\b/.test(t))return{say:`There are ${live(GAMES).length} games in the harbor: ${live(GAMES).map(p=>p.name).join(", ")}. Which one?`,chips:live(GAMES).map(p=>p.name)};
  if(/\b(apps?|applications?|tools?)\b/.test(t))return live(APPLICATIONS).length?about(live(APPLICATIONS)[0]):{say:"No applications docked right now."};
  if(/\b(seek|hide|guess|treasure)\b/.test(t)){game="seek";treasure=1+Math.random()*20|0;tries=0;return{say:"I hid a treasure under one of 20 waves. Guess a number from 1 to 20 and I'll say warmer or colder.",chips:["5","10","15"]}}
  if(/\b(trick|spin|flip|dance|jump)\b/.test(t))return{say:pick(TALK.trick),act:()=>{sfx.whee();jump(620);boat.classList.remove("roll");void boat.offsetWidth;boat.classList.add("roll");party(x,y)},chips:["Again! Trick!","Tell me a secret","Pick a game for me"]};
  if(/\b(jokes?|laugh)\b|\bsomething funny\b/.test(t))return{say:fresh(TALK.jokes),chips:["Another joke","Tell me a fact","Pick a game for me"]};
  if(/\b(facts?|learn|teach)\b/.test(t))return{say:fresh(TALK.facts),chips:["Another fact","Tell me a joke","Hide and seek"]};
  if(/\bsecrets?\b/.test(t))return{say:fresh(TALK.secret)};
  if(/\b(help|can you do|what do you do)\b/.test(t))return{say:"I pick games, tell jokes, stories and riddles, flip coins, hide treasure, do tricks and chat about nearly anything. Mostly I float."};
  let best=null,top=.6;for(const a of TALK.answers){let n=0;for(const p of a.phrases||[])if(t.includes(" "+p+" "))n=Math.max(n,2+p.split(" ").length*.5);
    if(a.words){a.list=a.list||a.words.split(" ");for(const k of w){let b=0;for(const v of a.list)b=Math.max(b,v===k?1:near(k,v)?.7:0);n+=b}}
    if(n>=top){top=n;best=a}}
  if(best){lost=0;topic=best;return{say:pick(best.say),chips:best.go?link(best.go).concat(START.slice(0,2)):best.chips||START,keep:true}}
  const f=w[0]||"",kind=/^why/.test(f)?"Why":/^(what|whats|which)$/.test(f)?"What":/^(who|whos|whose)$/.test(f)?"Who":f==="when"?"When":f==="where"?"Where":f==="how"?"How":/^(can|could|will|would)$/.test(f)?"Can":/^(is|are|do|does|did|was|were|am)$/.test(f)?"Is":"";
  if(kind&&lost++%3<2)return{say:pick(TALK["lost"+kind])};
  return{say:pick(w.length<2&&f.length<4?TALK.short:TALK.lost)}};
// forgiving about typos and endings: "seagul", "streming", "jokes"
const root=k=>k.length>4?k.replace(/(?:ing|ies|es|ed|s|y)$/,""):k;
const near=(a,b)=>{if(a===b)return true;if(a.length<4||b.length<4||a[0]!==b[0])return false;if(root(a)===root(b))return true;const la=a.length,lb=b.length;if(Math.min(la,lb)<5||Math.abs(la-lb)>1)return false;
  let i=0;while(i<la&&a[i]===b[i])i++;return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)};
const link=n=>live(SOCIALS).filter(s=>s.name===n).map(s=>["Open "+s.name,s.link]);
const about=p=>{lastSay=p.name;topic=null;return{say:p.boat||p.text,chips:playLink(p)}};
let treasure=0,tries=0,before=99;
const seek=n=>{tries++;const d=Math.abs(n-treasure),b=before;before=d;if(!d){game=null;before=99;return{say:`You found it in ${tries} ${tries===1?"guess! Are you a wizard":tries<5?"guesses! Sharp eyes":"guesses! Persistence pays"}. The treasure was friendship. And confetti.`,act:()=>{sfx.catch();party(x,y);jump(560)},chips:["Hide and seek again","Pick a game for me","Do a trick"]}}
  const near=[n-3,n-1,n+2,n+4].filter(v=>v>0&&v<21);return{say:tries===1?(d<3?"Ooh, hot already!":d<7?"Warm-ish. Keep paddling.":"Brrr. Icebergs over there."):d<b?(d<3?"Boiling! So close!":"Warmer!"):d===b?"Same distance as before. Tricky.":"Colder!",chips:near.slice(0,4).map(String)}};
const hear=raw=>{raw=raw.trim();if(!raw)return;wakeAudio();stir(true);START=SETS[++setAt%SETS.length];const r=think(raw);if(!r.keep)topic=null;lastLine=r.say;line("you",r.hide?"• • • (covered up)":raw);speak(r)};
form.onsubmit=e=>{e.preventDefault();const v=input.value;input.value="";hear(v)};
const openChat=()=>{if(!chat.hidden)return;wakeAudio();stir(true);sfx.boop();lastFocus=document.activeElement;bub.hidden=true;if(mode==="held"||mode==="fling")mode="follow";chat.hidden=false;fit();if(!log.children.length)speak({say:"Ahoy! Ask me about the games, or let's play. I don't share private info, and you shouldn't either!"});if(!touch)input.focus({preventScroll:true});else chat.querySelector(".log").focus({preventScroll:true})};
const closeChat=()=>{busy++;chat.hidden=true;lastMove=0;if(lastFocus&&lastFocus.isConnected&&!lastFocus.hidden)lastFocus.focus({preventScroll:true})};
chat.querySelector(".x").onclick=closeChat;
const vv=window.visualViewport, fit=()=>{if(vv)chat.style.setProperty("--kb",Math.max(0,innerHeight-vv.height-vv.offsetTop)+"px")};
if(vv){vv.addEventListener("resize",fit);vv.addEventListener("scroll",fit)}

/* ---------- cast off ---------- */
scale=wantScale();const h0=homeSpot();x=calm?h0.x:W+160;y=h0.y;boat.classList.add("ready");requestAnimationFrame(t=>{last=t;step(t)});
const seen=store.get("shipdit-met");store.set("shipdit-met","1");
setTimeout(()=>{const t=pick(seen?TALK.back:TALK.welcome);sr.textContent=t;say(t,7500)},calm?300:1300);
}
