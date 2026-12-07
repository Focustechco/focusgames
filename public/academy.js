// Each unit targets a specific activity. The full versions remain available below the trail.
const academyThemes=[
 ['geo','Geografia','◎',[
  ['Bandeiras','Identifique países pelas cores e pelos símbolos.','geo',0],
  ['Capitais','Encontre a capital de cada destino.','geo',1],
  ['Localização','Procure os países no mapa-múndi.','geo',2],
  ['Continentes','Reconheça as grandes divisões do planeta.','geo',4],
  ['Geografia física','Investigue paisagens e processos naturais.','geo',16]
 ]],
 ['space','Espaço','✦',[
  ['Planetas rochosos','Explore os mundos mais próximos do Sol.','space',[0,1,2]],
  ['Gigantes do Sistema Solar','Passe por Júpiter, Saturno, Urano e Netuno.','space',[3,4,5,6]],
  ['Luas e eclipses','Acompanhe fases, sombras e luas distantes.','space',[9,10,11,12]],
  ['Asteroides e cometas','Siga a trilha dos pequenos corpos celestes.','space',[7,8]],
  ['Missão de revisão','Reúna as pistas sobre o Sol e o Sistema Solar.','space',[13,0,4,11]]
 ]],
 ['robot','Robótica','⚙',[
  ['Primeiros comandos','Monte sua primeira sequência para alcançar a bateria.','robot',0,0],
  ['Percursos com curvas','Planeje uma rota com mudanças de direção.','robot',0,4],
  ['Comandos duplos','Percorra duas casas com uma instrução.','robot',1,0],
  ['Sensores','Leia as placas e ajuste a direção do robô.','robot',2,0],
  ['Oficina de consertos','Encontre uma instrução errada e corrija a fita.','robot',3,0]
 ]],
 ['logic','Lógica','◇',[
  ['Sequências','Descubra a regra que liga os primeiros termos.','logic',0],
  ['Condições','Preveja o que acontece quando uma regra é atendida.','logic',1],
  ['Repetições','Conte quantas vezes uma instrução será executada.','logic',2],
  ['Operadores lógicos','Combine condições com E, OU e NÃO.','logic',3],
  ['Depuração','Compare o resultado esperado com o que aconteceu.','logic',4]
 ]],
 ['history','História','⌛',[
  ['Brasil no tempo','Ordene acontecimentos da história brasileira.','discovery',0,[0,2]],
  ['Mudanças no mundo','Organize acontecimentos políticos em ordem cronológica.','discovery',0,[3,5]],
  ['Pistas materiais','Compare vestígios, fotos e registros de época.','discovery',1,[0,2,3]],
  ['Vozes e testemunhos','Distinga perspectivas e verifique o que cada fonte sustenta.','discovery',1,[1,4,5]],
  ['Séculos de descobertas','Monte sequências sobre esporte e exploração espacial.','discovery',0,[1,4]]
 ]],
 ['philosophy','Filosofia','✧',[
  ['Razões e conclusões','Identifique a ideia que as razões sustentam.','discovery',2,[1,4]],
  ['Contraexemplos','Teste uma regra geral usando casos concretos.','discovery',2,[0,5]],
  ['Diálogo socrático','Faça perguntas que ajudam a examinar uma definição.','discovery',2,[2,1]],
  ['Critérios de justiça','Compare formas de tratar situações diferentes.','discovery',2,[3,2]],
  ['Evidência e revisão','Avalie as evidências e revise suas conclusões.','discovery',2,[5,0,4]]
 ]],
 ['business','Empreendedorismo','↗',[
  ['Descoberta de clientes','Investigue necessidades e defina uma proposta de valor.','discovery',3,[0,2]],
  ['Teste antes de investir','Planeje um piloto e compare a resposta do público.','discovery',3,[1,3,5]],
  ['Bancada de custos','Monte um kit com três itens dentro do orçamento.','discovery',4],
  ['Receita e resultado','Calcule quanto sobra depois que os custos são pagos.','discovery',3,[4]],
  ['Feira de Bairro','Planeje preço e estoque ao longo de três dias.','discovery',5]
 ]]
];

const academyLogic=[
 [
  ['Qual número vem depois de 3, 6, 9 e 12?','15','14','18','A regra soma 3 a cada passo.'],
  ['Qual símbolo completa a sequência ○ △ △ ○ △ ?','△','○','□','O grupo ○ △ △ se repete.']
 ],
 [
  ['A porta abre se o código for igual a 42. Você digitou 24. O que ocorre?','A porta continua fechada.','A porta abre.','O código é alterado para 42.','A igualdade é falsa. A ação de abrir só acontece quando a condição é verdadeira.'],
  ['Se a bateria estiver abaixo de 20%, pare. Ela está em 20%. O robô deve parar?','Não, a condição exige menos de 20%.','Sim, 20% é menor que 20%.','A regra manda desligar o sensor.','O valor 20 é igual ao limite, não está abaixo dele.']
 ],
 [
  ['Um robô avança 2 casas por repetição. Quantas casas percorre em 4 repetições?','8','6','12','Cada bloco de duas casas roda quatro vezes.'],
  ['Uma luz acende e apaga três vezes. Quantas vezes a ação de acender é executada?','3','6','1','O ciclo tem duas ações, mas acender aparece uma vez por ciclo.']
 ],
 [
  ['A tarefa precisa de luz E bateria. Há luz, porém falta bateria. Pode começar?','Não, as duas condições precisam ser verdadeiras.','Sim, uma condição basta.','Sim, a luz substitui a bateria.','Com E, todas as condições precisam ser verdadeiras.'],
  ['A sala abre com cartão OU senha. Você tem apenas a senha. O que deve acontecer?','A sala abre.','A sala não abre.','O sistema apaga a senha.','Com OU, pelo menos uma condição verdadeira basta.']
 ],
 [
  ['Era para somar 2, mas o resultado diminuiu 2 em todos os testes. Qual instrução revisar primeiro?','O operador que altera o valor.','A cor da tela.','O nome de quem fez o teste.','O resultado ajuda a localizar a operação suspeita.'],
  ['Depois de corrigir um erro, o que você deve fazer?','Repetir o teste que revelou o erro.','Apagar o resultado esperado.','Declarar que todos os casos estão corretos.','Reexecutar o mesmo teste confirma se a correção resolveu o caso original.']
 ]
];

const academyStorage='focus-academy-trails-v1';
let academyTheme='geo',academyProgress={};
try{
 const saved=JSON.parse(localStorage.getItem(academyStorage));
 if(saved?.theme==='favorites'||academyThemes.some(theme=>theme[0]===saved?.theme))academyTheme=saved.theme;
 for(const [key] of academyThemes){
  const n=saved?.progress?.[key];
  if(Number.isInteger(n)&&n>=0&&n<=5)academyProgress[key]=n;
 }
}catch{}
function academySave(){
 try{localStorage.setItem(academyStorage,JSON.stringify({theme:academyTheme,progress:academyProgress}))}catch{}
}

function academyLaunch(unit,onComplete){
 const [, ,engine,target,detail]=unit;
 if(engine==='geo')return openGeo(undefined,{category:target,onComplete});
 if(engine==='space')return openExpedition(3,{indices:target,onComplete});
 if(engine==='robot')return openRobot(target,{puzzle:detail,onComplete});
 if(engine==='discovery')return openDiscovery(target,{indices:detail,onComplete});
 academyLogicGame(unit[0],academyLogic[target],onComplete);
}

function academyLogicGame(title,questions,onComplete){
 const dlg=document.getElementById('atlasDialog'),area=dlg.querySelector('.atlasBody');
 dlg.querySelector('h2').textContent=title;dlg.querySelector('small').textContent='Lógica';
 dlg.style.setProperty('--tint','#f8cb7f');dlg.showModal();
 let index=0,hits=0;
 function button(label,fn,cls=''){
  return Object.assign(document.createElement('button'),{type:'button',textContent:label,onclick:fn,className:cls});
 }
 function draw(){
  area.replaceChildren();
  const [prompt,right,...rest]=questions[index],explanation=rest.pop();
  const heading=Object.assign(document.createElement('h3'),{textContent:prompt,tabIndex:-1});
  const caption=Object.assign(document.createElement('p'),{textContent:'Questão '+(index+1)+' de '+questions.length});
  const options=Object.assign(document.createElement('div'),{className:'atlasOptions'});
  const feedback=Object.assign(document.createElement('div'),{className:'atlasFeedback'});
  feedback.setAttribute('role','status');
  for(const answer of atlasShuffle([right,...rest])){
   const b=button(answer,()=>{
    const correct=answer===right;
    if(correct)hits++;
    jingle(correct);
    for(const option of options.children){option.disabled=true;if(option.textContent===right)option.classList.add('atlasCorrect')}
    if(!correct)b.classList.add('atlasMiss');
    const note=Object.assign(document.createElement('p'),{textContent:(correct?'Acertou! ':'Resposta correta: '+right+' ')+explanation});
    const next=button(index+1===questions.length?'Ver resultado':'Próxima questão',()=>{if(++index===questions.length)finish();else draw()},'primary');
    feedback.append(note,next);next.focus();
   });
   options.append(b);
  }
  area.append(caption,heading,options,feedback);heading.focus();
 }
 function finish(){
  onComplete();
  const heading=Object.assign(document.createElement('h3'),{textContent:'Unidade concluída',tabIndex:-1});
  const result=Object.assign(document.createElement('p'),{textContent:hits+' de '+questions.length+' acertos.'});
  area.replaceChildren(heading,result,button('Voltar à trilha',()=>dlg.close(),'primary'));heading.focus();
 }
 draw();
}

function academyPage(){
 main.innerHTML='<section class="district districtInterior district--conhecimentos academy"><div class="interiorScenery" aria-hidden="true"></div><div class="districtContent interiorHall"><div class="interiorIntro"><h1>Conhecimentos</h1><p>Escolha um tema e avance de casa em casa.</p></div><section class="academyPanel"><div class="academyControls"><div><h2 class="academyTrailTitle"></h2><p class="academyProgress" role="status"></p></div><label for="academyTheme">Tema da trilha<select id="academyTheme"></select></label></div><ol class="academyPath" aria-label="Unidades da trilha"></ol><div class="academyExplore"></div></section></div></section>';
 const title=main.querySelector('.academyTrailTitle');
 const select=main.querySelector('#academyTheme'),path=main.querySelector('.academyPath'),progress=main.querySelector('.academyProgress'),explore=main.querySelector('.academyExplore');
 for(const [key,name] of academyThemes)select.add(new Option(name,key));
 select.add(new Option('Favoritos','favorites'));
 select.value=academyTheme;
 select.onchange=()=>{academyTheme=select.value;academySave();draw()};
 function draw(){
  const favorites=academyTheme==='favorites',games=districtCatalog('Conhecimentos');
  path.replaceChildren();explore.replaceChildren();path.hidden=favorites;
  if(favorites){
   const saved=games.filter(game=>districtFavorites.has(game.id));
   title.textContent='Favoritos';
   progress.textContent=saved.length===1?'1 jogo favorito':saved.length+' jogos favoritos';
   if(saved.length)explore.append(gameList(saved,draw));
   else explore.append(Object.assign(document.createElement('p'),{textContent:'Use a estrela junto aos jogos de um tema para encontrá-los aqui.'}));
   return;
  }
  const [key,name,icon,units]=academyThemes.find(theme=>theme[0]===academyTheme);
  title.textContent=name;
  path.setAttribute('aria-label','Unidades de '+name);
  function update(){
   const completed=academyProgress[key]??0;
   progress.textContent=completed+' / '+units.length+' unidades concluídas';
   for(const [index,stop] of Array.from(path.children).entries()){
    const button=stop.querySelector('button'),marker=stop.querySelector('.academyMarker'),status=stop.querySelector('.academyStatus');
    const stage=index<completed?'done':index===completed?'open':'locked';
    stop.dataset.state=stage;button.disabled=stage==='locked';
    marker.textContent=stage==='done'?'✓':stage==='locked'?'':index===units.length-1?'★':icon;
    stop.querySelector('.academyFox').hidden=stage!=='open'&&!(completed===units.length&&index===units.length-1);
    status.textContent=stage==='done'?'Concluída':stage==='open'?'Disponível':'Conclua a anterior';
    if(stage==='open')stop.setAttribute('aria-current','step');else stop.removeAttribute('aria-current');
   }
  }
  for(const [index,unit] of units.entries()){
   const stop=document.createElement('li');
   stop.innerHTML='<button type="button" class="academyUnit"><span class="academyNode" aria-hidden="true"><span class="academyMarker"></span></span><span class="academyCopy"><small></small><strong></strong><span class="academyDescription"></span><span class="academyStatus"></span></span><img class="academyFox" src="neon/lume-trilha.webp" alt="" width="360" height="360" hidden></button>';
   stop.querySelector('small').textContent='Unidade '+(index+1);
   stop.querySelector('strong').textContent=unit[0];stop.querySelector('.academyDescription').textContent=unit[1];
   stop.firstElementChild.onclick=()=>academyLaunch(unit,()=>{
    if(index!==(academyProgress[key]??0))return;
    academyProgress[key]=index+1;academySave();if(academyTheme===key&&path.isConnected)update();
   });
   path.append(stop);
  }
  const group=key==='robot'||key==='logic'?'Robótica e lógica':name;
  const available=games.filter(game=>game.genre===group);
  if(available.length){
   const details=document.createElement('details'),summary=document.createElement('summary');
   summary.textContent='Explorar jogos de '+name;
   details.append(summary,gameList(available));explore.append(details);
  }
  update();
 }
 function gameList(games,onChange){
  const list=document.createElement('div');list.className='academyStandalone';
  for(const game of games){
   const entry=document.createElement('div'),open=Object.assign(document.createElement('button'),{type:'button',textContent:game.title,onclick:game.launch});
   const star=Object.assign(document.createElement('button'),{type:'button',className:'academyStar'});
   function updateStar(){const saved=districtFavorites.has(game.id);star.textContent=saved?'★':'☆';star.setAttribute('aria-pressed',String(saved));star.setAttribute('aria-label',(saved?'Remover dos favoritos: ':'Favoritar: ')+game.title)}
   star.onclick=()=>{
    if(districtFavorites.has(game.id))districtFavorites.delete(game.id);else districtFavorites.add(game.id);
    try{localStorage.setItem(districtFavoritesKey,JSON.stringify([...districtFavorites]))}catch{}
    updateStar();if(onChange){onChange();select.focus({preventScroll:true})}
   };
   updateStar();entry.append(open,star);list.append(entry);
  }
  return list;
 }
 draw();
}
