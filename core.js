// ---------- dados base ----------
const RAW=[
[1,"08:30","09:30","SO","M.J.S.","12 (Lab. FC)"],[1,"09:30","10:30","SO","M.J.S.","12 (Lab. FC)"],[1,"10:45","11:45","PORT","I.M.S.","S01"],[1,"11:45","12:45","PORT","I.M.S.","S01"],[1,"14:00","15:00","ING","C.I.O.","S07"],[1,"15:00","16:00","MAT","S.P.B.","S04"],[1,"16:10","17:10","MAT","S.P.B.","S04"],
[2,"08:30","09:30","FQ","L.F.F.","12 (Lab. FC)"],[2,"09:30","10:30","FQ","L.F.F.","12 (Lab. FC)"],[2,"10:45","11:45","AC","M.J.S.","12 (Lab. FC)"],[2,"11:45","12:45","AC","M.J.S.","12 (Lab. FC)"],[2,"14:00","15:00","FQ","L.F.F.","S07"],[2,"15:00","16:00","PORT","I.M.S.","S01"],[2,"16:10","17:10","PSI","H.R.N.","09 (Lab. Inf)"],
[3,"08:30","09:30","AI","M.A.C.","0 (Lab. Inf)"],[3,"09:30","10:30","AI","M.A.C.","0 (Lab. Inf)"],[3,"10:45","11:45","SO","M.J.S.","12 (Lab. FC)"],[3,"11:45","12:45","FRA","I.M.S.","S01"],[3,"14:00","15:00","RC","M.J.S.","12 (Lab. FC)"],[3,"15:00","16:00","RC","M.J.S.","12 (Lab. FC)"],[3,"16:10","17:10","RC","M.J.S.","12 (Lab. FC)"],
[4,"08:30","09:30","SO","M.J.S.","12 (Lab. FC)"],[4,"09:30","10:30","PSI","A.A.R.","12 (Lab. FC)"],[4,"10:45","11:45","PSI","A.A.R.","18 (Lab. Inf)"],[4,"11:45","12:45","FRA","I.M.S.","S04"],[4,"14:00","15:00","PSI","M.J.S.","12 (Lab. FC)"],[4,"15:00","16:00","EM","A.N.T.","19 (Lab. Inf)"],
[5,"08:30","09:30","MAT","S.P.B.","12 (Lab. FC)"],[5,"09:30","10:30","EM","A.N.T.","S07"],[5,"10:45","11:45","EM","A.N.T.","S01"],[5,"11:45","12:45","EF","A.F.S.","PAV"],[5,"12:45","13:45","EF","A.F.S.","PAV"]
];
const SUBJ={AC:'Arquitetura de Computadores',AI:'Área de Integração',EF:'Educação Física',EM:'Educação e o Mundo',FQ:'Física e Química',FRA:'Francês',ING:'Inglês',MAT:'Matemática',PORT:'Português',PSI:'Programação e Sistemas de Informação',RC:'Redes de Comunicação',SO:'Sistemas Operativos'};
const TEACH={
  'M.J.S.':'Marcelo José M. Simão','M.A.C.':'Miguel Antunes Corrula','A.F.S.':'André Filipe B. Silva',
  'A.N.T.':'André Neto N. S. Teixeira','L.F.F.':'Luís Filipe M. Fernandes','I.M.S.':'Inês Maria R. Sousa',
  'C.I.O.':'Carla Isabel A. Ourêlo','S.P.B.':'Sandra Paula P. Bernardes','H.R.N.':'Helena Rute F. Nunes',
  'A.A.R.':'André Alexandre M. Rolo'
};
const DEF={
  blocks:RAW.map((r,i)=>({id:'b'+String(i+1).padStart(2,'0'),wd:r[0],s:r[1],e:r[2],c:r[3],t:r[4],r:r[5]})),
  events:[],
  st:{tol:10,from:'2027-01-04',resume:'2027-01-04'},
  hol:[['2026-12-15','2027-01-03','Férias de Natal']],
  fer:[['2026-12-08','Imaculada Conceição'],['2026-12-25','Natal'],['2027-01-01','Ano Novo'],['2027-03-26','Sexta-feira Santa'],['2027-05-27','Corpo de Deus'],['2027-06-10','Dia de Portugal'],['2027-10-05','Implantação da República'],['2027-11-01','Todos os Santos'],['2027-12-01','Restauração da Independência'],['2027-12-08','Imaculada Conceição'],['2027-12-25','Natal']]
};
const DAYS=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const DAYF=['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
const MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const MESF=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const LBL={presente:'Presente',ftarde:'Falta · marcou tarde',falta:'Falta · não marcou',aberta:'A decorrer',agendada:'Por começar',fora:'Antes da contagem',cancel:'Cancelada'};

// ---------- helpers de data ----------
const $=s=>document.querySelector(s);
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const P=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(s,n)=>{const d=P(s);d.setDate(d.getDate()+n);return ymd(d)};
const TODAY=()=>ymd(new Date());
const atT=(s,hm)=>{const [h,m]=hm.split(':').map(Number);const d=P(s);d.setHours(h,m,0,0);return d};
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const fmt=s=>{const d=P(s);return d.getDate()+' '+MES[d.getMonth()]};
const ym=s=>s.slice(0,7);
const clone=o=>JSON.parse(JSON.stringify(o));
// aceita 14:30, 1430, 14h30, 2:30 pm... devolve "HH:MM", '' se vazio, null se inválido
function parseHM(v){
  if(!v)return '';
  const s=String(v).trim().toLowerCase().replace(/\s+/g,'');
  const m=s.match(/^(\d{1,2})[:h.]?(\d{2})?(am|pm|a\.m\.|p\.m\.)?$/);
  if(!m)return null;
  let h=+m[1];const mi=m[2]?+m[2]:0,ap=m[3]&&m[3][0];
  if(ap){if(h<1||h>12)return null;if(ap==='p'&&h<12)h+=12;if(ap==='a'&&h===12)h=0}
  if(h>23||mi>59)return null;
  return pad(h)+':'+pad(mi);
}
const diff=(a,b)=>Math.round((P(a)-P(b))/864e5);
const hm=iso=>{const d=new Date(iso);return pad(d.getHours())+':'+pad(d.getMinutes())};
const mondayOf=s=>{const d=P(s);d.setDate(d.getDate()-((d.getDay()+6)%7));return ymd(d)};
const monthsBetween=(a,b)=>{const out=[];let [y,m]=a.split('-').map(Number);const [y2,m2]=b.split('-').map(Number);while(y*12+m<=y2*12+m2){out.push(y+'-'+pad(m));if(++m>12){m=1;y++}}return out};
const shiftM=(m,n)=>{let [y,mo]=m.split('-').map(Number);mo+=n;while(mo>12){mo-=12;y++}while(mo<1){mo+=12;y--}return y+'-'+pad(mo)};

// ---------- estado ----------
let CFG=clone(DEF), MON={}, MONOK={}, CFGOK=true, MODE='local', DB=null, UID=null;
let view='hoje', wk=mondayOf(TODAY()), mcur=ym(TODAY()), sel=TODAY();
let SAVEQ=Promise.resolve();

// ---------- armazenamento (db por utilizador, com fallback local) ----------
const withTO=(p,ms=10000)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(new Error('timeout')),ms))]);
async function initStore(){
  try{
    const c=window.claude;
    const db=c&&c.use?await withTO(c.use('db')):null;
    const u=db?await withTO(c.use('user')):null;
    const id=u?await withTO(u.id()):null;
    if(db&&id){DB=db;UID=id;MODE='db'}
  }catch(e){}
}
async function loadCfg(){
  if(MODE==='db'){
    try{
      const s=await withTO(DB.doc(`data/users/${UID}/config`).get());
      if(s.exists){CFG=clone(s.data());CFGOK=true}
      else if(s.metadata?.fromCache){CFGOK=false}
      else{CFG=clone(DEF);CFGOK=true}
    }catch(e){CFGOK=false;CFG=clone(DEF)}
  }else{try{const r=localStorage.getItem('hp-cfg');if(r)CFG=JSON.parse(r)}catch(e){}}
  CFG.events??=[];
  CFG.xp??=0;
  CFG.cosm={...DEFCOSM,...(CFG.cosm||{})};
  CFG.stats={...DEFSTATS,...(CFG.stats||{})};
}
async function loadMonth(m){
  if(MON[m])return MON[m];
  let doc={ov:{},att:{},log:[]},ok=true;
  if(MODE==='db'){
    try{
      const s=await withTO(DB.doc(`data/users/${UID}/m-${m}`).get());
      if(s.exists)doc=clone(s.data());
      else if(s.metadata?.fromCache)ok=false;
    }catch(e){ok=false}
  }else{try{const r=localStorage.getItem('hp-m-'+m);if(r)doc=JSON.parse(r)}catch(e){}}
  doc.ov??={};doc.att??={};doc.log??=[];
  MON[m]=doc;MONOK[m]=ok;return doc;
}
function queue(fn){SAVEQ=SAVEQ.then(fn).catch(()=>toast('Erro ao gravar 😬'));return SAVEQ}
function saveMonth(m){
  if(!MONOK[m])return toast('Sem ligação à base de dados: não gravei.');
  return queue(async()=>{
    if(MODE==='db')await withTO(DB.doc(`data/users/${UID}/m-${m}`).set(clone(MON[m])));
    else localStorage.setItem('hp-m-'+m,JSON.stringify(MON[m]));
  });
}
function saveCfg(){
  if(MODE==='db'&&!CFGOK)return toast('Sem ligação à base de dados: não gravei.');
  return queue(async()=>{
    if(MODE==='db')await withTO(DB.doc(`data/users/${UID}/config`).set(clone(CFG)));
    else localStorage.setItem('hp-cfg',JSON.stringify(CFG));
  });
}
function logIt(d,t){const m=ym(d);if(MON[m])MON[m].log.push({ts:new Date().toISOString(),t})}
function dayOv(d){return MON[ym(d)].ov[d]??={cancel:[],mod:{},extra:[]}}
