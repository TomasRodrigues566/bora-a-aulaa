// ---------- Guia, backup e extras ----------
const GUIDE=[
 ['home','Hoje','Vês as aulas de hoje. O botão Marcar presença só aparece durante a aula.'],
 ['check','Presença','Marca nos primeiros 10 min para contar como presença (+20 XP). Depois disso fica falta, mas ainda dá +12 XP. Se não marcares, é falta e não ganhas XP.'],
 ['trophy','Bónus diário','Marca todas as aulas do dia a tempo e ganhas +30 XP extra, uma vez por dia.'],
 ['pencil','Editar','Toca numa aula para mudar sala, horas ou professor. Escolhe se é só neste dia ou em todas as semanas. Também podes cancelar só neste dia e repor depois.'],
 ['plus','Criar','O + cria aulas, aulas semanais ou eventos. Eventos podem ser de dia inteiro e repetir-se por semana.'],
 ['grid','Semana e Mês','Vista geral. No Mês, toca num dia para ver as aulas e os eventos.'],
 ['tree','Histórico','Árvore com cada dia, a hora de cada presença e as edições que fizeste.'],
 ['trophy','Perfil','XP, ranks, streak, conquistas e personalização (cores, molduras, fundos, nome e título).'],
 ['sliders','Definições','Tolerância, férias, feriados, backup e reposição do horário original.']
];
function openGuide(){
  try{localStorage.setItem('hp-guide-seen','1')}catch(e){}
  modal(`<div class="row" style="justify-content:space-between"><h3 style="margin:0">Como usar</h3><button class="ghost icon-btn" data-act="close" aria-label="Fechar">${ic('x')}</button></div>
  <p class="mut">Tudo o que precisas para tirar o máximo da app.</p>
  <ul class="guide">${GUIDE.map(([i,t,d])=>`<li><span class="gi">${ic(i,20)}</span><div><b>${esc(t)}</b><span class="mut">${esc(d)}</span></div></li>`).join('')}</ul>
  <div class="row" style="margin-top:12px"><button class="btn" data-act="close">Bora lá</button></div>`);
}
function openExport(){
  const data=JSON.stringify({exportedAt:new Date().toISOString(),config:CFG,months:MON},null,1);
  modal(`<div class="row" style="justify-content:space-between"><h3 style="margin:0">Backup</h3><button class="ghost icon-btn" data-act="close" aria-label="Fechar">${ic('x')}</button></div>
  <p class="mut">Copia este texto e guarda-o num sítio seguro (notas, email…). Tem horário, presenças, XP e personalização.</p>
  <textarea id="exp" rows="8" readonly style="font:12px ui-monospace,monospace">${esc(data)}</textarea>
  <div class="row gap" style="margin-top:10px"><button class="btn" data-act="copy-export">${ic('copy',18)}Copiar</button><button class="ghost" data-act="close">Fechar</button></div>`);
}
async function copyExport(){
  const t=$('#exp').value;
  try{await navigator.clipboard.writeText(t);toast('Copiado')}
  catch(e){$('#exp').select();toast('Seleciona e copia manualmente')}
}
