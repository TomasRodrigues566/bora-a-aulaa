// ---------- regras do horário ----------
function reason(d){
  const h=CFG.hol.find(([a,b])=>d>=a&&d<=b);
  if(h)return h[2]+' · volta a '+fmt(CFG.st.resume);
  const f=CFG.fer.find(x=>x[0]===d);
  return f?f[1]:'';
}
function occ(d,withC){
  if(reason(d))return [];
  const wd=P(d).getDay();
  const ov=MON[ym(d)]?.ov[d]||{cancel:[],mod:{},extra:[]};
  const out=[];
  for(const b of CFG.blocks){
    if(b.wd!==wd)continue;
    const gone=ov.cancel.includes(b.id);
    if(gone&&!withC)continue;
    out.push({...b,...(ov.mod[b.id]||{}),src:'base',key:b.id,canc:gone});
  }
  for(const x of ov.extra)out.push({...x,src:'extra',key:x.id,canc:false});
  return out.sort((a,b)=>a.s<b.s?-1:a.s>b.s?1:0);
}
function evs(d){
  const wd=P(d).getDay();
  return CFG.events
    .filter(e=>e.repeat==='weekly'?(d>=e.date&&P(e.date).getDay()===wd):e.date===d)
    .map(e=>({...e,key:e.id,src:'ev'}))
    .sort((a,b)=>a.s<b.s?-1:1);
}
function status(d,o){
  const r=MON[ym(d)]?.att[d+'|'+o.key];
  if(r)return r.status;
  if(d<CFG.st.from)return 'fora';
  const t=TODAY();
  if(d>t)return 'agendada';
  if(d<t)return 'falta';
  const now=new Date();
  if(now<atT(d,o.s))return 'agendada';
  if(now<=atT(d,o.e))return 'aberta';
  return 'falta';
}
function checkIn(d,k){
  const o=occ(d).find(x=>x.key===k);
  if(!o)return;
  const now=new Date(),s=atT(d,o.s),e=atT(d,o.e);
  if(d!==TODAY()||now<s)return toast('Ainda não começou. Volta na hora da aula 👀');
  if(now>e)return toast('A aula já acabou, ficou falta 💀');
  const late=now-s>CFG.st.tol*60000;
  const m=ym(d),gain=late?XP_LATE:XP_ON_TIME;
  if(!MON[m].att)MON[m].att={};
  const before=levelOf(CFG.xp).lvl;
  CFG.xp+=gain;
  const S=CFG.stats,hoje=TODAY();
  if(late)S.late++;
  else{
    S.ontime++;
    if(S.last!==hoje)S.streak=S.last===addD(hoje,-1)?S.streak+1:1;
    S.last=hoje;S.best=Math.max(S.best,S.streak);
  }
  MON[m].att[d+'|'+k]={status:late?'ftarde':'presente',at:now.toISOString(),xp:gain};
  MON[m].log.push({ts:now.toISOString(),t:`${o.c} · ${late?'marcou tarde → falta':'presença marcada'} · +${gain} XP`});
  saveMonth(m);saveCfg();
  let bonus=0;
  const hojeCls=occ(hoje);
  if(hojeCls.length&&hojeCls.every(x=>status(hoje,x)==='presente')&&S.bonusDay!==hoje){
    S.bonusDay=hoje;bonus=XP_BONUS;CFG.xp+=bonus;
  }
  if(bonus)saveCfg();
  const after=levelOf(CFG.xp).lvl;
  if(after>before)celebrate(after);
  else toast(late?`Marcaste tarde · +${gain} XP`:`Presença marcada · +${gain} XP`+(bonus?` · bónus +${bonus} XP!`:''));
  render();
}
function stats(){
  const t=TODAY(),res={};let P_=0,T=0;
  let d=CFG.st.from;
  while(d<=t){
    for(const o of occ(d)){
      const s=status(d,o);
      if(s==='aberta'||s==='agendada'||s==='fora')continue;
      const r=(res[o.c]??={p:0,t:0});
      r.t++;T++;
      if(s==='presente'){r.p++;P_++}
    }
    d=addD(d,1);
  }
  return {res,P:P_,T};
}
// ---------- edições ----------
function restore(d,k){
  const ov=dayOv(d);
  ov.cancel=ov.cancel.filter(x=>x!==k);
  delete ov.mod[k];
  logIt(d,'aula reposta neste dia');
  saveMonth(ym(d));closeM();render();
}
function cancelDay(d,k){
  const o=occ(d).find(x=>x.key===k);
  const ov=dayOv(d);
  if(!ov.cancel.includes(k))ov.cancel.push(k);
  logIt(d,`${o?o.c:'aula'} cancelada só neste dia`);
  saveMonth(ym(d));closeM();render();
}
function saveClass(d,k){
  const s=parseHM($('#f-s').value),e=parseHM($('#f-e').value);
  if(!s||!e)return toast('Hora inválida. Usa 24h, ex. 14:30');
  const v={c:$('#f-c').value.trim().toUpperCase(),t:$('#f-t').value.trim(),r:$('#f-r').value.trim(),s,e};
  if(!v.c)return toast('Falta a disciplina');
  if(e<=s)return toast('A hora de fim tem de ser depois do início');
  const ov=dayOv(d),scope=$('#f-scope')?.value;
  if(k[0]==='x'){Object.assign(ov.extra.find(x=>x.id===k),v);logIt(d,`${v.c} editada neste dia`)}
  else if(scope==='all'){
    Object.assign(CFG.blocks.find(b=>b.id===k),v);delete ov.mod[k];
    logIt(d,`horário base: ${v.c} ${v.s} editado`);saveCfg();
  }else{ov.mod[k]=v;logIt(d,`${v.c} ${v.s} alterada só neste dia`)}
  saveMonth(ym(d));closeM();render();toast('Guardado ✨');
}
function delExtra(d,k){dayOv(d).extra=dayOv(d).extra.filter(x=>x.id!==k);saveMonth(ym(d));closeM();render()}
function delBase(k){CFG.blocks=CFG.blocks.filter(b=>b.id!==k);saveCfg();closeM();render();toast('Apagada do horário base')}
function saveEv(id){
  const e=CFG.events.find(x=>x.id===id);if(!e)return;
  const s0=parseHM($('#v-s').value),e0=parseHM($('#v-e').value);
  if(($('#v-s').value.trim()&&!s0)||($('#v-e').value.trim()&&!e0))return toast('Hora inválida. Usa 24h, ex. 14:30');
  if(s0&&e0&&e0<=s0)return toast('A hora de fim tem de ser depois do início');
  Object.assign(e,{title:$('#v-t').value.trim()||'Sem título',date:$('#v-d').value,s:s0||'',e:e0||'',color:$('#v-col').value,repeat:$('#v-rep').value,notes:$('#v-n').value.trim()});
  saveCfg();closeM();render();
}
function delEv(id){CFG.events=CFG.events.filter(x=>x.id!==id);saveCfg();closeM();render()}
async function saveNew(){
  const tp=$('#n-tp').value,c=$('#n-c').value.trim(),d=$('#n-d').value;
  let s=parseHM($('#n-s').value),e=parseHM($('#n-e').value);
  const allday=tp==='ev'&&$('#n-allday').checked;
  if(!c)return toast(tp==='ev'?'Falta o título do evento':'Falta a disciplina');
  if(!d)return toast('Falta a data');
  if(allday){s='';e=''}
  else if(!s||!e)return toast('Falta a hora de início ou de fim');
  else if(e<=s)return toast('A hora de fim tem de ser depois do início');
  const id=(tp==='ev'?'e':tp==='w'?'b':'x')+Date.now().toString(36);
  if(tp==='ev'){
    CFG.events.push({id,title:c,date:d,s,e,color:$('#n-col').value,notes:$('#n-notes').value.trim(),repeat:$('#n-rep').value});
    saveCfg();
  }else{
    await loadMonth(ym(d));
    const v={c:c.toUpperCase(),t:$('#n-t').value.trim(),r:$('#n-r').value.trim(),s,e};
    if(tp==='w'){
      CFG.blocks.push({id,wd:P(d).getDay(),...v});
      logIt(d,`aula semanal ${v.c} criada`);saveCfg();
    }else{
      dayOv(d).extra.push({id,...v});
      logIt(d,`aula ${v.c} criada neste dia`);
    }
    saveMonth(ym(d));
  }
  closeM();render();toast('Criado ✨');
}
function saveSet(){
  CFG.st.tol=+$('#g-tol').value||0;
  CFG.st.from=$('#g-from').value;
  CFG.st.resume=$('#g-res').value;
  CFG.hol=$('#g-hol').value.split('\n').map(l=>l.split(';').map(x=>x.trim())).filter(a=>a[0]&&a[1]).map(a=>[a[0],a[1],a[2]||'Interrupção']);
  CFG.fer=$('#g-fer').value.split('\n').map(l=>l.split(';').map(x=>x.trim())).filter(a=>a[0]).map(a=>[a[0],a[1]||'Feriado']);
  saveCfg();closeM();render();toast('Definições guardadas');
}
