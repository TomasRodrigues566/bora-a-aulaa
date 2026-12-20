// ---------- XP, níveis, ranks e personalização (Update 1.0 – Game Update) ----------
const MAX_LVL=250;
const XP_ON_TIME=20, XP_LATE=12, XP_BONUS=30;
const DIVS=['IV','III','II','I'];
const RANKS=[
 {n:'Bronze',g:['#b87333','#f0a868'],i:'shield'},
 {n:'Silver',g:['#8e99a8','#e8edf5'],i:'star'},
 {n:'Gold',g:['#d4a017','#ffe27a'],i:'crown'},
 {n:'Platinum',g:['#14a396','#9ff7e8'],i:'hex'},
 {n:'Emerald',g:['#0f9d58','#86ffb8'],i:'gem'},
 {n:'Diamond',g:['#2f7cf6','#a9dcff'],i:'diamond'},
 {n:'Opal',g:['#8b5cf6','#ead5ff'],i:'moon'},
 {n:'Ruby',g:['#dc2626','#ff8a9b'],i:'flame'},
 {n:'Sapphire',g:['#1d4ed8','#7dd3fc'],i:'bolt'},
 {n:'Master',g:['#db2777','#fbcfe8'],i:'ring'},
 {n:'Grandmaster',g:['#ea580c','#fde047'],i:'tri'},
 {n:'Challenger',g:['#0d9488','#7c3aed'],i:'sword'},
 {n:'Legend',g:['#f59e0b','#ef4444'],i:'wave'},
 {n:'Mythic',g:['#06b6d4','#a855f7'],i:'inf'},
 {n:'Divine',g:['#facc15','#fff7d1'],i:'sun'},
 {n:'Eternal',g:['#22d3ee','#c084fc'],i:'eye'}
];
const EP={
 shield:'<path d="M12 2.5l7.5 3v6c0 4.8-3.2 8.3-7.5 10-4.3-1.7-7.5-5.2-7.5-10v-6z"/>',
 star:'<path d="M12 2.5l2.8 6.1 6.6.7-5 4.5 1.5 6.6L12 17.2l-5.9 3.2 1.5-6.6-5-4.5 6.6-.7z"/>',
 crown:'<path d="M3 8.5 7.5 12 12 5.5l4.5 6.5L21 8.5 19.5 18h-15z"/>',
 hex:'<path d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5z"/>',
 gem:'<path d="M7.5 3.5h9l4 5.5-8.5 12L3.5 9z"/>',
 diamond:'<path d="M12 2.5l9.5 9.5-9.5 9.5-9.5-9.5z"/>',
 moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
 flame:'<path d="M12 2.5c1 3.8 5.8 5.6 5.8 11a5.8 5.8 0 0 1-11.6 0c0-2.6 1.4-4.1 2.5-5.1.3 2 1.2 3 2.4 3.5-.6-3.4.5-6.2.9-9.4z"/>',
 bolt:'<path d="M13.5 2.5 4.5 13.5h6.5l-1 8 9-11h-6.5z"/>',
 ring:'<path fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zm0 4.5a5 5 0 1 1 0 10 5 5 0 0 1 0-10z"/>',
 tri:'<path fill-rule="evenodd" d="M12 3 21.5 20h-19zm0 6.5L7.5 17h9z"/>',
 sword:'<path d="M15 3.5l5.5 5.5-10.5 11-4.5 1 1-4.5z"/>',
 wave:'<path d="M2.5 12c2.6-4.2 5.2-4.2 7.8 0s5.2 4.2 7.8 0 3.4-3.5 4.4-2v3c-1-1.5-2.4-1.5-4.4 2-2.6 4.2-5.2 4.2-7.8 0s-5.2-4.2-7.8 0c-1 1.5-2.4 1.5-3.4 0V10c1 .3 2 1 3.4 2z"/>',
 inf:'<path fill="none" stroke-width="2.6" d="M12 12c-2.2-3.2-4.2-4.8-6.4-4.8a4.8 4.8 0 0 0 0 9.6c2.2 0 4.2-1.6 6.4-4.8zm0 0c2.2 3.2 4.2 4.8 6.4 4.8a4.8 4.8 0 0 0 0-9.6c-2.2 0-4.2 1.6-6.4 4.8z"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path fill="none" stroke-width="2" d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
 eye:'<path fill-rule="evenodd" d="M12 5.5c5.2 0 8.8 4.2 10 6.5-1.2 2.3-4.8 6.5-10 6.5S3.2 14.3 2 12c1.2-2.3 4.8-6.5 10-6.5zm0 3.2a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6z"/>'
};
const ACCENTS=[
 {id:'blue',n:'Blue',lvl:1,c:'#5b5cf0'},
 {id:'purple',n:'Purple',lvl:10,c:'#9333ea'},
 {id:'green',n:'Green',lvl:20,c:'#16a34a'},
 {id:'orange',n:'Orange',lvl:35,c:'#ea580c'},
 {id:'pink',n:'Pink',lvl:50,c:'#db2777'},
 {id:'gold',n:'Gold',lvl:80,c:'#ca8a04'},
 {id:'cyan',n:'Cyan',lvl:120,c:'#0891b2'}
];
const FRAMES=[
 {id:'none',n:'None',lvl:1},
 {id:'simple',n:'Simple',lvl:5},
 {id:'double',n:'Double',lvl:15},
 {id:'neon',n:'Neon',lvl:60},
 {id:'crown',n:'Crown',lvl:120},
 {id:'cosmos',n:'Cosmos',lvl:200}
];
const HEROES=[
 {id:'plain',n:'Plain',lvl:1},
 {id:'aurora',n:'Aurora',lvl:25},
 {id:'sunset',n:'Sunset',lvl:90},
 {id:'void',n:'Void',lvl:180}
];
const BADGES=[
 {n:'First Check-in',i:'check',ok:(S)=>S.ontime+S.late>=1},
 {n:'10 On Time',i:'clock',ok:(S)=>S.ontime>=10},
 {n:'7-Day Streak',i:'flame',ok:(S)=>S.best>=7},
 {n:'Level 25',i:'trophy',ok:(S,L)=>L>=25},
 {n:'Level 100',i:'bars',ok:(S,L)=>L>=100},
 {n:'Level 250',i:'sun',ok:(S,L)=>L>=250}
];
const TITLE_LVL=25;
const DEFCOSM={accent:'blue',frame:'none',hero:'plain',title:'',nick:''};
const DEFSTATS={ontime:0,late:0,streak:0,best:0,last:'',bonusDay:''};

// XP necessário para subir de nível l → l+1
const need=l=>8+Math.floor(l/2);
function levelOf(xp){
  let l=1,left=xp||0;
  while(l<MAX_LVL&&left>=need(l)){left-=need(l);l++}
  return {lvl:l,into:left,need:l>=MAX_LVL?0:need(l)};
}
// 4 níveis por rank (IV→I); 16 nomes em ciclo; depois do ciclo sobe o prestígio
function rankOf(l){
  const i=l-1,t=Math.floor(i/4),r=RANKS[t%RANKS.length],pr=Math.floor(t/RANKS.length);
  const div=DIVS[i%4];
  return {name:r.n,div,g:r.g,icon:r.i,pr,label:`${r.n} ${div}`+(pr?` · P${pr+1}`:'')};
}
const nextRankLvl=l=>l+(4-((l-1)%4));
function emblem(r,size=40){
  const id='g'+Math.random().toString(36).slice(2,8);
  return `<svg class="emb" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${r.g[0]}"/><stop offset="1" stop-color="${r.g[1]}"/></linearGradient></defs><g fill="url(#${id})" stroke="url(#${id})" stroke-width=".5" stroke-linejoin="round" stroke-linecap="round">${EP[r.icon]}</g></svg>`;
}
const hexA=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`};
function applyCosm(){
  const a=ACCENTS.find(x=>x.id===CFG.cosm.accent)||ACCENTS[0];
  const s=document.documentElement.style;
  s.setProperty('--acc',a.c);
  s.setProperty('--acc-soft',hexA(a.c,.13));
}
function setCosm(key,val){CFG.cosm[key]=val;saveCfg();applyCosm();render()}
function saveTitle(){setCosm('title',($('#p-title').value||'').trim().slice(0,24));toast('Title saved')}
function saveNick(){setCosm('nick',($('#p-nick').value||'').trim().slice(0,20));toast('Name saved')}

function streakHTML(){
  const n=CFG.stats.streak;
  return `<span class="streak ${n?'hot':''}">${ic('flame',16)}${n} ${n===1?'day':'days'}</span>`;
}
function rankChip(){
  const L=levelOf(CFG.xp),R=rankOf(L.lvl),pct=L.need?Math.round(L.into*100/L.need):100;
  return `<div class="chip-rank" style="--g1:${R.g[0]};--g2:${R.g[1]}">${emblem(R,36)}<div style="flex:1;min-width:0"><b class="rank-name">${esc(R.label)}</b><div class="row gap mut"><span>Level ${L.lvl} · ${CFG.xp} XP</span>${streakHTML()}</div><div class="xpbar"><i style="--w:${pct}%"></i></div></div></div>`;
}
function tile(ok,name,lvl,on,preview,attrs){
  return `<button class="tile ${on?'on':''} ${ok?'':'locked'}" ${ok?attrs:'disabled'}>${preview}<b>${esc(name)}</b><span class="mut">${on?'Equipped':ok?'Tap to equip':'Lvl '+lvl}</span></button>`;
}
function celebrate(lvl){
  toast(`Level ${lvl}! You're now ${rankOf(lvl).label}`);
  const box=document.createElement('div');box.className='confetti';
  for(let k=0;k<44;k++){
    const p=document.createElement('i');
    p.style.left=(Math.random()*100)+'%';
    p.style.background=`hsl(${Math.round(Math.random()*360)} 90% 60%)`;
    p.style.animationDelay=(Math.random()*.4)+'s';
    p.style.animationDuration=(1.6+Math.random()*1.2)+'s';
    box.appendChild(p);
  }
  document.body.appendChild(box);
  setTimeout(()=>box.remove(),3400);
}
