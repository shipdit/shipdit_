/* Fills in a How to play page from projects.js and extras.js */
{
const name=document.body.dataset.game, p=GAMES.find(g=>g.name===name), g=GUIDES[name];
if(!p||p.hidden||!g)location.replace("./");
else{
  const phone=matchMedia("(hover:none) and (pointer:coarse)").matches, list=a=>`<ul class="facts">${a.map(t=>`<li>${t}</li>`).join("")}</ul>`;
  document.getElementById("top").innerHTML=`<a class="back" href="./">Back to all games</a><h1>${p.name}</h1><p class="lead">${p.text}</p>
    <ul class="works" aria-label="Works on">${p.works.map(w=>`<li>${w}</li>`).join("")}</ul>${p.mature?'<p class="mature"><b>Content warning:</b> For mature audiences.</p>':""}
    <p class="status">${p.status}</p><div class="acts">${phone&&p.computerOnly?"":`<a class="btn" href="${p.link}">${p.button}</a>`}</div>`;
  const news=NEWS.filter(n=>n.on===name).slice(0,3);
  document.getElementById("guide").innerHTML=`<section style="padding-top:34px"><h2>Screenshots</h2><ul class="shots">${g.shots.map(s=>`<li><a href="${s[0]}"><img src="${s[0]}" alt="${s[1]}" width="1280" height="640" loading="lazy"></a></li>`).join("")}</ul></section>
    <section><h2>How to play</h2><div class="two"><div class="panel"><h3>The basics</h3>${list(g.how)}</div><div class="panel"><h3>Controls</h3><dl class="keys">${g.keys.map(k=>`<dt>${k[0]}</dt><dd>${k[1]}</dd>`).join("")}</dl>${g.note?`<p style="margin-top:14px">${g.note}</p>`:""}</div></div></section>
    <section><h2>Tips</h2><div class="panel" style="padding:12px 24px">${list(g.tips)}</div></section>
    ${news.length?`<section><h2>Recent updates</h2><div class="panel"><ul class="news">${news.map(n=>`<li><time datetime="${n.date}">${new Date(n.date+"T12:00").toLocaleDateString("en-US",{month:"short",day:"numeric"})}</time><span style="grid-column:2/-1">${n.text}</span></li>`).join("")}</ul></div></section>`:""}`;
}
}
