// ---------- vistas ----------
function pill(s){return `<span class="pill s-${s}">${LBL[s]}</span>`}
function rowHTML(d,it,i){
  const dl=`animation-delay:${i*50}ms`;
  if(it.src==='ev')return `<div class="card" style="--c:${esc(it.color||'#5b5cf0')};${dl}"><div class="row"><div class="bar"></div><div class="time">${it.s?it.s+'–'+it.e:'Dia inteiro'}</div><div style="flex:1"><b>${esc(it.title)}</b>${it.notes?`<div class="mut">${esc(it.notes)}</div>`:''}</div><button class="ghost" data-act="edv" data-k="${esc(it.id)}">Editar</button></div></div>`;
  const s=it.canc?'cancel':status(d,it);
  const ci=s==='aberta'?`<button class="btn" data-act="ci" data-d="${d}" data-k="${esc(it.key)}">${ic('check',18)}Marcar presença</button>`:'';
  const btn=it.canc
    ?`<button class="ghost" data-act="restore" data-d="${d}" data-k="${esc(it.key)}">${ic('restore',18)}Repor aula</button>`
    :`<button class="ghost" data-act="edc" data-d="${d}" data-k="${esc(it.key)}">${ic('pencil',18)}Editar</button>`;
  return `<div class="card ${s==='aberta'?'now':''} ${it.canc?'dim':''}" style="${dl}"><div class="row"><div class="time">${it.s}–${it.e}</div><div style="flex:1"><b>${esc(it.c)} · ${esc(SUBJ[it.c]||'')}</b><div class="mut">${esc(TEACH[it.t]||it.t)} · Sala ${esc(it.r)}</div></div>${pill(s)}</div><div class="row gap" style="margin-top:8px">${ci}${btn}</div></div>`;
}
function itemHTML(x,i,d){
  if(x.src==='ev')return `<div class="it" style="--c:${esc(x.color||'#5b5cf0')};animation-delay:${i*40}ms" data-act="edv" data-k="${esc(x.id)}"><b>${esc(x.title)}</b><span class="mut">${x.s?x.s+'–'+x.e:'Dia inteiro'}</span></div>`;
  return `<div class="it ${x.canc?'canc':''}" style="animation-delay:${i*40}ms" data-act="edc" data-d="${d}" data-k="${esc(x.key)}"><b>${esc(x.c)}</b><span class="mut">${x.s}–${x.e} · ${esc(x.r)}</span></div>`;
}
async function renderHoje(){
  const t=TODAY();await loadMonth(ym(t));
  const r=reason(t),list=[...occ(t,true),...evs(t)].sort((a,b)=>a.s<b.s?-1:1);
  const classes=list.filter(x=>x.src!=='ev'&&!x.canc);
  const next=classes.find(x=>['aberta','agendada'].includes(status(t,x)));
  const pres=classes.filter(x=>status(t,x)==='presente').length;
  let title,sub;
  if(r){title=r;sub=r.includes('Férias')?`Faltam ${diff(CFG.st.resume,t)} dias para o regresso às aulas`:'Dia sem aulas, aproveita'}
  else if(!classes.length){title='Sem aulas hoje';sub='Fim de semana ou dia livre'}
  else{title=`${classes.length} aulas hoje`;sub=next?`Próxima: ${next.c} às ${next.s}${status(t,next)==='aberta'?' · a decorrer agora!':''}`:`${pres}/${classes.length} a tempo · bónus +${XP_BONUS} XP`}
  $('#v-hoje').innerHTML=rankChip()+`<div class="card hero-card" data-hero="${CFG.cosm.hero}"><div class="kicker">${DAYF[P(t).getDay()]} · ${fmt(t)}</div><h2>${esc(title)}</h2><p class="mut">${esc(sub)}</p></div>`
    +(list.length?list.map((x,i)=>rowHTML(t,x,i)).join(''):'<p class="mut">Nada marcado. Usa o + para criar algo.</p>');
}
async function renderSemana(){
  await loadMonth(ym(wk));await loadMonth(ym(addD(wk,6)));
  const days=[0,1,2,3,4].map(i=>addD(wk,i));
  const items=[];
  days.forEach((d,ci)=>[...occ(d,true),...evs(d)].forEach(x=>items.push({...x,d,ci})));
  const allDay=items.filter(x=>!x.s);
  const timed=items.filter(x=>x.s);
  const times=[...new Set(timed.map(x=>x.s))].sort();
  const groups={};
  timed.forEach(x=>{const k=(times.indexOf(x.s)+2)+'_'+(x.ci+2);(groups[k]??=[]).push(x)});
  let g=`<div class="wk" style="grid-template-columns:56px repeat(5,minmax(140px,1fr));grid-template-rows:auto ${times.map(()=>'minmax(64px,auto)').join(' ')}">`;
  g+='<div></div>'+days.map((d,i)=>`<div class="h"><b>${DAYS[(i+1)%7]}</b><br>${fmt(d)}${d===TODAY()?' · hoje':''}</div>`).join('');
  times.forEach((t,ri)=>{g+=`<div class="tm" style="grid-row:${ri+2};grid-column:1">${t}</div>`});
  for(const k in groups){const [r,c]=k.split('_');g+=`<div class="cell" style="grid-row:${r};grid-column:${c}">${groups[k].map((x,i)=>itemHTML(x,i,x.d)).join('')}</div>`}
  g+='</div>';
  const wend=[5,6].flatMap(i=>{const d=addD(wk,i);return [...occ(d,true),...evs(d)].map(x=>({...x,d}))});
  const nav=`<div class="nav"><button class="ghost icon-btn" data-act="wk" data-n="-7" aria-label="Semana anterior">${ic('left')}</button><b>${fmt(wk)} – ${fmt(addD(wk,6))} ${wk.slice(0,4)}</b><div class="row gap"><button class="ghost" data-act="wk" data-n="0">Hoje</button><button class="ghost icon-btn" data-act="wk" data-n="7" aria-label="Semana seguinte">${ic('right')}</button></div></div>`;
  const allCard=allDay.length?`<div class="card"><div class="kicker">Dia inteiro</div>${allDay.map((x,i)=>itemHTML(x,i,x.d)).join('')}</div>`:'';
  $('#v-semana').innerHTML=nav+allCard+`<div class="wkwrap">${g}</div>`
    +(wend.length?`<div class="card"><div class="kicker">Fim de semana</div>${wend.map((x,i)=>itemHTML(x,i,x.d)).join('')}</div>`:'');
}
function dayPanel(d){
  const list=[...occ(d,true),...evs(d)].sort((a,b)=>a.s<b.s?-1:1);
  const r=reason(d);
  return `<div class="card"><div class="row" style="justify-content:space-between"><div><div class="kicker">${DAYF[P(d).getDay()]}</div><h3>${fmt(d)}${r?' · '+esc(r):''}</h3></div><button class="btn" data-act="add" data-d="${d}">${ic('plus',18)}Adicionar</button></div>${list.length?list.map((x,i)=>rowHTML(d,x,i)).join(''):'<p class="mut">Nada marcado para este dia.</p>'}</div>`;
}
async function renderMes(){
  await loadMonth(mcur);await loadMonth(ym(sel));
  const [y,m]=mcur.split('-').map(Number);
  const n=new Date(y,m,0).getDate(),off=(new Date(y,m-1,1).getDay()+6)%7,t=TODAY();
  let h=`<div class="nav"><button class="ghost icon-btn" data-act="mo" data-n="-1" aria-label="Mês anterior">${ic('left')}</button><b>${MESF[m-1]} ${y}</b><button class="ghost icon-btn" data-act="mo" data-n="1" aria-label="Mês seguinte">${ic('right')}</button></div><div class="mg">`;
  h+=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].map(x=>`<div class="wd">${x}</div>`).join('');
  for(let i=0;i<off;i++)h+='<div></div>';
  for(let dd=1;dd<=n;dd++){
    const d=`${y}-${pad(m)}-${pad(dd)}`,list=occ(d),sts=list.map(o=>status(d,o)),dots=[];
    if(sts.some(s=>s==='falta'||s==='ftarde'))dots.push('var(--bad)');
    if(sts.some(s=>s==='presente'))dots.push('var(--ok)');
    if(sts.some(s=>s==='aberta'))dots.push('var(--acc)');
    if(!dots.length&&list.length)dots.push('var(--mut)');
    const en=evs(d).length,r=reason(d);
    h+=`<div class="md ${d===t?'today':''} ${d===sel?'sel':''} ${r?'hol':''}" data-act="day" data-d="${d}" title="${esc(r)}"><b>${dd}</b>${r?`<div class="mut" style="font-size:10px">${esc(r.split(' · ')[0])}</div>`:''}<div class="mut" style="font-size:11px">${list.length?list.length+' aulas':''}${en?(list.length?' · ':'')+en+' ev.':''}</div><div class="dots">${dots.map(c=>`<span class="dot" style="background:${c}"></span>`).join('')}</div></div>`;
  }
  $('#v-mes').innerHTML=h+'</div>'+`<div id="dayp">${dayPanel(sel)}</div>`;
}
async function renderHist(){
  const t=TODAY(),from=CFG.st.from,ms=monthsBetween(ym(from),ym(t));
  for(const m of ms)await loadMonth(m);
  const S=stats(),pc=S.T?Math.round(S.P*100/S.T):0;
  let tree='';
  for(const m of ms){
    const [y,mo]=m.split('-').map(Number),last=ymd(new Date(y,mo,0));
    let d=from>m+'-01'?from:m+'-01';const end=last<t?last:t;
    let days='',mc=0,mp=0;
    while(d<=end){
      const lst=occ(d,true),logs=MON[m].log.filter(l=>ymd(new Date(l.ts))===d);
      if(lst.length||logs.length){
        let cnt=0,pres=0;
        const li=lst.map(o=>{const s=o.canc?'cancel':status(d,o),rec=MON[m].att[d+'|'+o.key];if(!o.canc){cnt++;if(s==='presente')pres++}return `<li>${o.s} ${esc(o.c)} — ${LBL[s]}${rec?` <span class="mut">às ${hm(rec.at)}</span>`:''}</li>`}).join('');
        const lg=logs.map(l=>`<li class="mut">↳ ${hm(l.ts)} ${esc(l.t)}</li>`).join('');
        mc+=cnt;mp+=pres;
        days+=`<details ${d===t?'open':''}><summary>${DAYS[P(d).getDay()]} ${fmt(d)} · ${pres}/${cnt} presenças</summary><ul class="lf">${li}${lg}</ul></details>`;
      }
      d=addD(d,1);
    }
    tree+=`<details open><summary><b>${MESF[mo-1]} ${y}</b> <span class="mut">${mp}/${mc}</span></summary>${days||'<p class="mut">Sem registos.</p>'}</details>`;
  }
  const bars=Object.keys(S.res).sort().map(c=>{const v=S.res[c],w=v.t?Math.round(v.p*100/v.t):0;return `<div><div class="row" style="justify-content:space-between"><span><b>${c}</b> <span class="mut">${esc(SUBJ[c]||'')}</span></span><span class="mut">${v.p}/${v.t} · ${w}%</span></div><div class="bt"><i style="--w:${w}%"></i></div></div>`}).join('');
  $('#v-hist').innerHTML=`<div class="card"><div class="kicker">Contagem desde ${fmt(from)}</div><h2>${S.P} de ${S.T} aulas</h2><p class="mut">${pc}% de presença</p></div>`
    +`<div class="card"><h3>Trajeto</h3><div class="mut">Clica nos ramos para abrir</div><details open><summary><b>Ano letivo 2026/27</b></summary>${tree||'<p class="mut">Ainda sem registos.</p>'}</details></div>`
    +`<div class="card"><h3>Por disciplina</h3><div class="bars">${bars||'<p class="mut">Sem dados ainda.</p>'}</div></div>`;
}
