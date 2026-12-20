// ---------- modais ----------
function modal(html){$('#sheet').innerHTML=html;$('#modal').classList.remove('hidden')}
function closeM(){$('#modal').classList.add('hidden')}
const subsList=()=>`<datalist id="subs">${Object.keys(SUBJ).map(c=>`<option value="${c}">`).join('')}</datalist>`;
function openClass(d,k){
  const o=occ(d,true).find(x=>x.key===k);if(!o)return;
  const extra=o.src==='extra';
  modal(`<div class="kicker">${DAYF[P(d).getDay()]} · ${fmt(d)}</div><h3>Editar aula</h3>
  <div class="grid2">
   <label>Disciplina<input id="f-c" list="subs" value="${esc(o.c)}"></label>
   <label>Professor<input id="f-t" value="${esc(TEACH[o.t]||o.t)}"></label>
   <label>Sala<input id="f-r" value="${esc(o.r)}"></label>
   <label>Início (24h)<input id="f-s" class="timeIn" type="text" inputmode="numeric" placeholder="HH:MM" value="${o.s}"></label>
   <label>Fim (24h)<input id="f-e" class="timeIn" type="text" inputmode="numeric" placeholder="HH:MM" value="${o.e}"></label>
   ${extra?'':`<label>Aplicar a<select id="f-scope"><option value="day">Só este dia</option><option value="all">Todas as semanas</option></select></label>`}
  </div>${subsList()}
  <div class="row gap" style="margin-top:12px">
   <button class="btn" data-act="save-class" data-d="${d}" data-k="${esc(k)}">Guardar</button>
   ${extra?`<button class="danger" data-act="del-extra" data-d="${d}" data-k="${esc(k)}">Apagar</button>`
     :`<button class="ghost" data-act="cancel-day" data-d="${d}" data-k="${esc(k)}">Cancelar só neste dia</button>
       <button class="ghost" data-act="restore" data-d="${d}" data-k="${esc(k)}">Repor este dia</button>
       <button class="danger" data-act="del-base" data-k="${esc(k)}">Apagar do horário</button>`}
   <button class="ghost" data-act="close">Fechar</button>
  </div>`);
}
function openEv(id){
  const e=CFG.events.find(x=>x.id===id);if(!e)return;
  modal(`<div class="kicker">Evento</div><h3>Editar</h3>
  <div class="grid2">
   <label>Título<input id="v-t" value="${esc(e.title)}"></label>
   <label>Data<input id="v-d" type="date" value="${e.date}"></label>
   <label>Início (24h)<input id="v-s" class="timeIn" type="text" inputmode="numeric" placeholder="HH:MM" value="${e.s||''}"></label>
   <label>Fim (24h)<input id="v-e" class="timeIn" type="text" inputmode="numeric" placeholder="HH:MM" value="${e.e||''}"></label>
   <label>Cor<input id="v-col" type="color" value="${e.color||'#5b5cf0'}"></label>
   <label>Repetir<select id="v-rep"><option value="none" ${e.repeat!=='weekly'?'selected':''}>Não</option><option value="weekly" ${e.repeat==='weekly'?'selected':''}>Semanal</option></select></label>
  </div>
  <label>Notas<textarea id="v-n" rows="2">${esc(e.notes||'')}</textarea></label>
  <div class="row gap" style="margin-top:12px"><button class="btn" data-act="save-ev" data-k="${esc(id)}">Guardar</button><button class="danger" data-act="del-ev" data-k="${esc(id)}">Apagar</button><button class="ghost" data-act="close">Fechar</button></div>`);
}
function openAdd(d){
  modal(`<h3>Novo</h3>
  <label>Tipo<select id="n-tp"><option value="x">Aula neste dia</option><option value="w">Aula em todas as semanas</option><option value="ev">Evento / atividade</option></select></label>
  <div class="grid2">
   <label><span id="n-lbl">Disciplina</span><input id="n-c" list="subs" placeholder="ex: MAT ou Dentista"></label>
   <label>Data<input id="n-d" type="date" value="${d}"></label>
   <label class="tfield">Início (24h)<input id="n-s" class="timeIn" type="text" inputmode="numeric" placeholder="HH:MM" value="09:00"></label>
   <label class="tfield">Fim (24h)<input id="n-e" class="timeIn" type="text" inputmode="numeric" placeholder="HH:MM" value="10:00"></label>
   <label class="cls">Professor<input id="n-t"></label>
   <label class="cls">Sala<input id="n-r"></label>
   <label class="ev hidden">Cor<input id="n-col" type="color" value="#5b5cf0"></label>
   <label class="ev hidden">Repetir<select id="n-rep"><option value="none">Não</option><option value="weekly">Semanal</option></select></label>
  </div>
  <div class="ev hidden" style="margin-top:8px"><label class="check"><input id="n-allday" type="checkbox"> Dia inteiro</label></div>
  <label class="ev hidden">Notas<textarea id="n-notes" rows="2"></textarea></label>${subsList()}
  <div class="row gap" style="margin-top:12px"><button class="btn" data-act="save-new">Criar</button><button class="ghost" data-act="close">Cancelar</button></div>`);
}
function openSet(){
  modal(`<h3>Definições</h3>
  <div class="grid2">
   <label>Tolerância para presença (min)<input id="g-tol" type="number" min="0" max="60" value="${CFG.st.tol}"></label>
   <label>Contar faltas desde<input id="g-from" type="date" value="${CFG.st.from}"></label>
   <label>Regresso às aulas<input id="g-res" type="date" value="${CFG.st.resume}"></label>
  </div>
  <label>Férias / interrupções (uma por linha: início;fim;nome)<textarea id="g-hol" rows="3">${CFG.hol.map(h=>h.join(';')).join('\n')}</textarea></label>
  <label>Feriados sem aulas (data;nome)<textarea id="g-fer" rows="4">${CFG.fer.map(h=>h.join(';')).join('\n')}</textarea></label>
  <p class="mut">Presença conta até X min depois do início. Depois disso fica falta.</p>
  <div class="card" style="margin-top:12px"><b>Créditos</b><p class="mut" style="margin:6px 0 0">Feito com ❤️ pelo Claude (Anthropic), para ti.</p></div>
  <div class="row gap" style="margin-top:12px"><button class="btn" data-act="save-set">Guardar</button><button class="ghost" data-act="export">Backup</button><button class="danger" data-act="reset-base">Repor horário original</button><button class="ghost" data-act="close">Fechar</button></div>`);
}

// ---------- tema, aviso, toast ----------
function setTheme(t){
  document.documentElement.dataset.theme=t;
  try{localStorage.setItem('hp-theme',t)}catch(e){}
  const b=$('#themeBtn');if(b)b.innerHTML=ic(t==='dark'?'sun':'moon',20);
}
function paintIcons(){
  document.querySelectorAll('.ti[data-i]').forEach(s=>s.innerHTML=ic(s.dataset.i,22));
  const set=document.querySelector('[data-act="set"]');if(set)set.innerHTML=ic('sliders',20);
  const fab=$('#fabBtn');if(fab)fab.innerHTML=ic('plus',26);
  const gb=$('#guideBtn');if(gb)gb.innerHTML=ic('help',20);
}
function banner(){
  const m=[];
  if(MODE!=='db')m.push('Sem sessão: os dados ficam só neste browser. Inicia sessão para os teres sempre.');
  if(MODE==='db'&&!CFGOK)m.push('Não consegui ler os teus dados. Não gravo nada para não perder nada.');
  $('#banner').innerHTML=m.map(x=>`<div class="banner">${x}</div>`).join('');
}
let TT;
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(TT);TT=setTimeout(()=>el.classList.remove('on'),2600)}

// ---------- render e navegação ----------
async function render(){
  banner();
  if(view==='hoje')await renderHoje();
  else if(view==='semana')await renderSemana();
  else if(view==='mes')await renderMes();
  else if(view==='perfil')await renderPerfil();
  else await renderHist();
}
function go(v){
  view=v;
  document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
  document.querySelectorAll('.view').forEach(s=>s.classList.toggle('hidden',s.id!=='v-'+v));
  render();
}
document.addEventListener('click',e=>{
  if(e.target.id==='modal'){closeM();return}
  const b=e.target.closest('[data-act]');if(!b)return;
  const a=b.dataset.act,d=b.dataset.d,k=b.dataset.k;
  switch(a){
    case 'go':return go(b.dataset.v);
    case 'guide':return openGuide();
    case 'export':return openExport();
    case 'copy-export':return copyExport();
    case 'equip':return setCosm(b.dataset.key,b.dataset.val);
    case 'save-title':return saveTitle();
    case 'save-nick':return saveNick();
    case 'squish':return setSquish(document.documentElement.dataset.squish!=='on');
    case 'theme':return setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
    case 'set':return openSet();
    case 'save-set':return saveSet();
    case 'reset-base':CFG.blocks=clone(DEF.blocks);saveCfg();closeM();return render();
    case 'close':return closeM();
    case 'add':return openAdd(d||sel);
    case 'save-new':return saveNew();
    case 'ci':return checkIn(d,k);
    case 'edc':return openClass(d,k);
    case 'save-class':return saveClass(d,k);
    case 'del-extra':return delExtra(d,k);
    case 'del-base':return delBase(k);
    case 'cancel-day':return cancelDay(d,k);
    case 'restore':return restore(d,k);
    case 'edv':return openEv(k);
    case 'save-ev':return saveEv(k);
    case 'del-ev':return delEv(k);
    case 'day':sel=d;return render();
    case 'wk':wk=+b.dataset.n===0?mondayOf(TODAY()):addD(wk,+b.dataset.n);return render();
    case 'mo':mcur=shiftM(mcur,+b.dataset.n);return render();
  }
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='n-tp'){
    const ev=t.value==='ev',allday=ev&&$('#n-allday')?.checked;
    document.querySelectorAll('.ev').forEach(x=>x.classList.toggle('hidden',!ev));
    document.querySelectorAll('.cls').forEach(x=>x.classList.toggle('hidden',ev));
    document.querySelectorAll('.tfield').forEach(x=>x.classList.toggle('hidden',!!allday));
    $('#n-lbl').textContent=ev?'Título':'Disciplina';
  }
  if(t.id==='n-allday')document.querySelectorAll('.tfield').forEach(x=>x.classList.toggle('hidden',t.checked));
  if(t.classList.contains('timeIn')){const p=parseHM(t.value);if(p)t.value=p}
  if(t.id==='n-s'){
    const en=$('#n-e'),sv=parseHM(t.value),ev2=parseHM(en?.value);
    if(en&&sv&&(!ev2||ev2<=sv)){const [h,m]=sv.split(':').map(Number);en.value=pad(Math.min(h+1,23))+':'+pad(m)}
  }
});
function setSquish(on){
  document.documentElement.dataset.squish=on?'on':'off';
  try{localStorage.setItem('hp-squish',on?'on':'off')}catch(e){}
  const b=$('#squishBtn');
  if(b){b.innerHTML=ic('squish',20);b.setAttribute('aria-pressed',String(!!on))}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});

// ---------- arranque ----------
(async()=>{
  let t='light';try{t=localStorage.getItem('hp-theme')||'light'}catch(e){}
  paintIcons();
  setTheme(t);
  let sq=false;try{sq=localStorage.getItem('hp-squish')==='on'}catch(e){}
  setSquish(sq);
  await initStore();
  await loadCfg();
  applyCosm();
  go('hoje');
})();
