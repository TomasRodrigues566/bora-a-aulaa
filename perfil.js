// ---------- Perfil: árvore de ranks, conquistas, personalização e guia ----------
const GUIDE_EN=[
 ['home','Today','See today\'s classes. The Check in button only shows during class time.'],
 ['check','Check-in','Check in within the first 10 min to count as present (+20 XP). After that it counts as absent, but you still get +12 XP. No check-in = absent, no XP.'],
 ['trophy','Daily bonus','Check in on time to every class of the day and get +30 XP, once per day.'],
 ['pencil','Edit','Tap a class to change room, times or teacher. Choose this day only or every week. You can also cancel for one day and restore it later.'],
 ['plus','Add','The + button creates classes, weekly classes or events. Events can be all-day and repeat weekly.'],
 ['grid','Week and Month','Overview. In Month, tap a day to see its classes and events.'],
 ['tree','History','A tree with every day, the time of each check-in and the edits you made.'],
 ['trophy','Profile','XP, ranks, streak, achievements and customization (colors, frames, backgrounds, name and title).'],
 ['sliders','Settings','Tolerance, holidays, backup and reset to the original timetable.']
];
// árvore com todos os ranks: prestige → rank → division
function rankTree(lvl){
  const cur=rankOf(lvl),curT=Math.floor((lvl-1)/4),maxT=Math.floor((MAX_LVL-1)/4);
  let out='';
  for(let pr=0;pr*RANKS.length<=maxT;pr++){
    let ranks='';
    for(let j=0;j<RANKS.length;j++){
      const t=pr*RANKS.length+j;
      if(t>maxT)break;
      const r=RANKS[j];
      let lis='';
      for(let d=0;d<4;d++){
        const lv=t*4+d+1,on=lv<=lvl;
        lis+=`<li class="lv ${on?'on':''} ${lv===lvl?'now':''}">${on?'●':'○'} Level ${lv} · ${esc(r.n)} ${DIVS[d]}</li>`;
      }
      const done=t<curT?4:t===curT?((lvl-1)%4)+1:0;
      ranks+=`<details ${t===curT?'open':''}><summary class="rt">${emblem({g:r.g,icon:r.i},24)}<span class="rn" style="--g1:${r.g[0]};--g2:${r.g[1]}">${esc(r.n)}</span><span class="mut">${done}/4</span></summary><ul class="lf">${lis}</ul></details>`;
    }
    out+=`<details ${pr===cur.pr?'open':''}><summary><b>Prestige ${pr+1}</b></summary>${ranks}</details>`;
  }
  return out;
}

async function renderPerfil(){
  const L=levelOf(CFG.xp),R=rankOf(L.lvl),c=CFG.cosm,S=CFG.stats,pct=L.need?Math.round(L.into*100/L.need):100;
  const nr=nextRankLvl(L.lvl);
  const next=nr<=MAX_LVL?`Next rank: ${esc(rankOf(nr).label)} (level ${nr})`:'Top rank reached';
  const badges=BADGES.map(b=>{const ok=b.ok(S,L.lvl);return `<div class="tile badge ${ok?'on':'locked'}">${ic(b.i,24)}<b>${esc(b.n)}</b><span class="mut">${ok?'Unlocked':'Locked'}</span></div>`}).join('');
  const acc=ACCENTS.map(a=>tile(L.lvl>=a.lvl,a.n,a.lvl,c.accent===a.id,`<span class="sw" style="background:${a.c}"></span>`,`data-act="equip" data-key="accent" data-val="${a.id}"`)).join('');
  const frm=FRAMES.map(f=>tile(L.lvl>=f.lvl,f.n,f.lvl,c.frame===f.id,`<span class="avatar mini fr-${f.id}">${emblem(R,22)}</span>`,`data-act="equip" data-key="frame" data-val="${f.id}"`)).join('');
  const hero=HEROES.map(x=>tile(L.lvl>=x.lvl,x.n,x.lvl,c.hero===x.id,`<span class="hero-mini" data-hero="${x.id}"></span>`,`data-act="equip" data-key="hero" data-val="${x.id}"`)).join('');
  const hasT=L.lvl>=TITLE_LVL;

  $('#v-perfil').innerHTML=`
  <div class="card hero-card" data-hero="${c.hero}" style="--g1:${R.g[0]};--g2:${R.g[1]}">
    <div class="row" style="gap:14px;align-items:center">
      <div class="avatar fr-${c.frame}">${emblem(R,52)}</div>
      <div style="flex:1;min-width:0">
        <div class="kicker">Level ${L.lvl}${L.lvl>=MAX_LVL?' · max':''}</div>
        <h2 class="rank-name">${esc(R.label)}</h2>
        <div class="mut">${esc(c.nick||'No player name')}${c.title?' · '+esc(c.title):''}</div>
      </div>
    </div>
    <div class="xpbar"><i style="--w:${pct}%"></i></div>
    <div class="row" style="justify-content:space-between"><span class="mut">${L.need?`${L.need-L.into} XP to level ${L.lvl+1}`:'Max level'}</span><span class="mut">${CFG.xp} XP</span></div>
    <div class="row gap" style="margin-top:10px">${streakHTML()}<span class="pill s-aberta">${S.ontime} on time</span><span class="pill s-agendada">${S.late} late</span></div>
    <div class="mut" style="margin-top:8px">${next}</div>
  </div>

  <h3>Rank tree</h3>
  <div class="card tree">${rankTree(L.lvl)}</div>

  <h3>Achievements</h3>
  <div class="tiles">${badges}</div>

  <h3>Customization</h3>
  <div class="card"><div class="kicker">Accent color</div><div class="tiles">${acc}</div></div>
  <div class="card"><div class="kicker">Avatar frame</div><div class="tiles">${frm}</div></div>
  <div class="card"><div class="kicker">Top card background</div><div class="tiles">${hero}</div></div>
  <div class="card">
    <label>Player name<input id="p-nick" maxlength="20" value="${esc(c.nick)}" placeholder="ex: Lab King"></label>
    <button class="ghost" data-act="save-nick" style="margin-top:8px">Save name</button>
    <label style="margin-top:14px">Title · level ${TITLE_LVL}<input id="p-title" maxlength="24" value="${esc(c.title)}" ${hasT?'':'disabled'} placeholder="ex: Lab Master"></label>
    <button class="ghost" data-act="save-title" style="margin-top:8px" ${hasT?'':'disabled'}>Save title</button>
  </div>

  <h3>How to use</h3>
  <details class="card"><summary><b>Open the guide</b></summary>
    <ul class="guide">${GUIDE_EN.map(([i,t,d])=>`<li><span class="gi">${ic(i,20)}</span><div><b>${esc(t)}</b><span class="mut">${esc(d)}</span></div></li>`).join('')}</ul>
  </details>`;
}
