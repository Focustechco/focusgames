// One mission unlocks one badge and one skill. Advancing a category requires its earlier missions.
const missionTracks=[
 {id:'tech',name:'Tecnologia',icon:'⌘',color:'#76dfff',destination:'Trilhas',steps:[
  ['Primeiro sprint','Acerte 4 perguntas ou mais em 2 quizzes de trilhas diferentes.','Fundamentos digitais','Iniciante',100,'techQuiz',2],
  ['Entrega em equipe','Conclua os desafios de sequência de 3 trilhas diferentes.','Planejamento e execução','Pleno',200,'techChallenge',3],
  ['Domínio de trilha','Acerte todas as 6 perguntas do quiz e conclua o desafio em 5 trilhas diferentes.','Resolução de problemas técnicos','Sênior',350,'techBoth',5]
 ]},
 {id:'geo',name:'Geografia',icon:'◉',color:'#78e2b4',destination:'Geografia',steps:[
  ['Primeiro carimbo','Conclua partidas com 60% de acertos em 2 temas do Atlas de Geografia Mundial, com pelo menos 3 acertos em cada.','Leitura do mundo','Explorador',100,'geoTopics',2],
  ['Rotas do mundo','Alcance 60% de acertos em 3 fases da campanha de Geografia Mundial.','Orientação e cartografia','Cartógrafo',200,'geoPhases',3],
  ['Atlas completo','Conclua as 18 fases da campanha de Geografia Mundial com pelo menos 60% de acertos.','Curadoria geográfica','Mestre da Geografia',350,'geoPhases',18]
 ]},
 {id:'knowledge',name:'Conhecimentos',icon:'✦',color:'#c8a4ff',destination:'Conhecimentos',steps:[
  ['Curiosidade em ação','Supere a meta em 2 jogos de História, Filosofia, Empreendedorismo ou Observatório Espacial: 200 pontos ou, na Feira de Bairro, 65 fichas.','Interpretação de pistas','Curioso',100,'knowCount',2],
  ['Pensamento lógico','Resolva ao menos 4 puzzles em cada uma de 2 oficinas de Robótica e lógica.','Pensamento algorítmico','Investigador',200,'robotMid',2],
  ['Oficina completa','Resolva os 8 puzzles de cada uma das 4 oficinas de Robótica e lógica.','Modelagem e depuração','Especialista',350,'robotFull',4]
 ]},
 {id:'arcade',name:'Arcade',icon:'✷',color:'#fb99e4',destination:'Arcade',steps:[
  ['Primeira ficha','Pontue em 3 jogos diferentes do Arcade.','Coordenação e atenção','Recruta Arcade',100,'arcadeGames',3],
  ['Domínio dos controles','Capture os 6 pulsos no Pulso orbital, memorize as 3 sequências no Eco de neon e resolva os 3 padrões na Rota binária.','Reflexo, memória e padrões','Piloto Arcade',200,'miniComplete',3],
  ['Colecionador de recordes','Pontue em 12 jogos diferentes do Arcade.','Adaptação a novos controles','Lenda Arcade',350,'arcadeGames',12]
 ]},
 {id:'adventure',name:'Aventura',icon:'▲',color:'#ffc47f',destination:'Aventura',steps:[
  ['Portão aberto','Marque pontos em 1 jogo da Aventura.','Leitura de terreno','Desbravador',100,'adventureGames',1],
  ['Três caminhos','Marque pontos nos 3 jogos da Aventura: Rastro de Cobre, Lume no Bosque e Esquadrão Aurora.','Controle em movimento','Aventureiro',200,'adventureGames',3],
  ['Volta ao parque','Faça 300 pontos no Rastro de Cobre, 300 no Lume no Bosque e 200 no Esquadrão Aurora.','Precisão sob pressão','Guardião do Parque',350,'adventureGoals',3]
 ]},
 {id:'million',name:'Focus Million',icon:'♛',color:'#ffdc79',destination:'Focus Million',steps:[
  ['Lugar no palco','Saia do Focus Million com 10.000 pontos ou mais em um tema.','Decisão sob pressão','Competidor',100,'millionStart',1],
  ['Palco completo','Saia com 100.000 pontos ou mais em um tema de Conhecimentos gerais e em outro de Tecnologia.','Repertório multidisciplinar','Finalista',200,'millionBoth',2],
  ['Pergunta do milhão','Chegue a 1.000.000 de pontos em qualquer tema.','Raciocínio rápido','Campeão do Milhão',350,'millionWin',1]
 ]},
 {id:'casino',name:'Cassino',icon:'♣',color:'#ffae8e',destination:'Cassino',steps:[
  ['Conheça a mesa','Conclua uma rodada em qualquer uma das mesas com fichas de jogo.','Leitura de regras','Visitante da Mesa',100,'casinoCount',1],
  ['Cada mesa, uma regra','Conclua uma rodada em 3 jogos diferentes do Cassino.','Leitura de resultados','Estrategista',200,'casinoCount',3],
  ['Circuito das mesas','Conclua uma rodada em cada um dos 5 jogos, com qualquer resultado.','Comparação de regras e probabilidades','Mestre das Mesas',350,'casinoCount',5]
 ]}
];
const missionKey=id=>'focus-missions-1-'+(id||'visitante');
const missionProfile=()=>typeof rankProfile!=='undefined'?rankProfile?.id:undefined;
let missionView='missions',missionFilter='all',missionNoticeTimer;
const missionSyncing=new Map();
function missionRead(id=missionProfile()){
 try{return JSON.parse(localStorage.getItem(missionKey(id)))||{}}catch{return {}}
}
function missionWrite(id,data){
 try{localStorage.setItem(missionKey(id),JSON.stringify(data))}catch{}
}
function missionModel(id=missionProfile()){
 const saved=missionRead(id),scores={...saved.scores},best=(key,n)=>{if((scores[key]||0)<n)scores[key]=n};
 try{
  if(!id){
   for(const key of Object.keys(state.wins)){if(/^a[0-2]$/.test(key))best('mini-'+key[1],key==='a0'?6:3);else if(key.endsWith('-1'))best('challenge-'+key.split('-')[0],3);else if(key.endsWith('-0'))best('quiz-'+key.split('-')[0],4)}
   machines.forEach((_,i)=>best('cabinet-'+i,Number(localStorage.getItem('fg-machine-'+i))||0));
  }
  if(id===missionProfile())robotWorlds.forEach((_,i)=>best('robot-'+i,robotSolved(i).length*100))
 }catch{}
 const geoTopics=new Set(saved.geoTopics||[]),geoPhases=new Set(saved.geoPhases||[]);
 try{for(const r of readWorld(id).runs||[]){
  if(r.mode==='review'||r.hits/r.total<.6)continue;
  if(r.hits>=3)geoTopics.add(r.cat);
  if(r.mode==='campaign'&&Number.isInteger(r.stage))geoPhases.add(r.stage);
 }}catch{}
 const at=(key,n=1)=>(scores[key]||0)>=n;
 const indices=(n,fn)=>Array.from({length:n},(_,i)=>i).filter(fn).length;
 const adventure=[0,2,3];
 const metrics={
  techQuiz:indices(11,i=>at('quiz-'+i,4)),
  techChallenge:indices(11,i=>at('challenge-'+i,3)),
  techBoth:indices(11,i=>at('quiz-'+i,6)&&at('challenge-'+i,3)),
  geoTopics:geoTopics.size,geoPhases:geoPhases.size,
  knowCount:indices(6,i=>at('discover-'+i,200)||(i===5&&at('discover-5',65)))+Number(at('atlas-3',200)),
  robotMid:indices(4,i=>at('robot-'+i,400)),robotFull:indices(4,i=>at('robot-'+i,800)),
  arcadeGames:Object.keys(scores).filter(k=>/^(cabinet|mini|lab)-/.test(k)&&at(k)).length+Number(Object.keys(scores).some(k=>/^packet-/.test(k)&&at(k))),
  miniComplete:[6,3,3].filter((n,i)=>at('mini-'+i,n)).length,
  adventureGames:adventure.filter(i=>at('cabinet-'+i)).length,
  adventureGoals:[300,200,300].filter((n,i)=>at('cabinet-'+adventure[i],n)).length,
  millionStart:Number(indices(6,i=>at('million-'+i,10000))>0),
  millionBoth:Number(indices(3,i=>at('million-'+i,100000))>0)+Number(indices(3,i=>at('million-'+(i+3),100000))>0),
  millionWin:Number(indices(6,i=>at('million-'+i,1000000))>0),
  casinoCount:new Set(saved.casino||[]).size
 };
 let xp=0,earned=[];
 const categories=missionTracks.map(cat=>{
  let open=true,rank='Sem patente';
  const steps=cat.steps.map(([name,description,skill,title,reward,metric,target],index)=>{
   const current=Math.min(target,metrics[metric]),unlocked=open,complete=unlocked&&current>=target;
   if(complete){rank=title;xp+=reward;earned.push({id:cat.id+'-'+index,name,skill,title,reward})}
   open=complete;
   return {name,description,skill,title,reward,target,current,unlocked,complete}
  });
  return {...cat,steps,rank}
 });
 return {categories,earned,xp}
}
function missionXP(){return missionModel().xp}
function missionUpdate(before,id){
 if(id!==missionProfile())return;
 const after=missionModel(id),existing=new Set(before.map(m=>m.id)),unlocked=after.earned.filter(m=>!existing.has(m.id));
 if(!unlocked.length)return;
 const toast=document.getElementById('missionToast');
 const dialog=[...document.querySelectorAll('dialog[open]')].at(-1);
 (dialog||document.body).append(toast);
 toast.textContent=unlocked.length===1?'Conquista desbloqueada · '+unlocked[0].name+' · +'+unlocked[0].reward+' XP':unlocked.length+' conquistas desbloqueadas · +'+unlocked.reduce((sum,m)=>sum+m.reward,0)+' XP';
 toast.hidden=false;clearTimeout(missionNoticeTimer);missionNoticeTimer=setTimeout(()=>{toast.hidden=true},5500);sync();
}
function missionRecord(game,score,id=missionProfile()){
 if(!Number.isFinite(score)||score<=0)return;
 const data=missionRead(id);data.scores??={};
 if((data.scores[game]||0)>=score)return;
 const before=missionModel(id).earned;data.scores[game]=score;missionWrite(id,data);missionUpdate(before,id)
}
function missionCasinoRound(table){
 const id=missionProfile(),data=missionRead(id);data.casino??=[];
 if(data.casino.includes(table))return;
 const before=missionModel(id).earned;data.casino.push(table);
 if(id){data.pendingCasino??=[];data.pendingCasino.push(table)}
 missionWrite(id,data);missionUpdate(before,id);missionFlush(id)
}
function missionFlush(id){
 if(!id)return Promise.resolve();
 if(missionSyncing.has(id))return missionSyncing.get(id);
 const p=(async()=>{
  for(let table;(table=missionRead(id).pendingCasino?.[0])!==undefined;){
   await rankAPI('missions/casino',{table,player:id});
   const latest=missionRead(id);latest.pendingCasino=(latest.pendingCasino||[]).filter(t=>t!==table);missionWrite(id,latest)
  }
 })().catch(()=>{}).finally(()=>missionSyncing.delete(id));
 missionSyncing.set(id,p);return p
}
async function missionRefresh(id){
 if(!id)return;
 try{
  const {records,casino,geoTopics,geoPhases}=await rankAPI('missions');
  const data=missionRead(id);data.scores??={};
  for(const {game,score} of records)data.scores[game]=Math.max(data.scores[game]||0,score);
  data.casino=[...new Set([...(data.casino||[]),...casino])];
  data.geoTopics=[...new Set([...(data.geoTopics||[]),...geoTopics])];
  data.geoPhases=[...new Set([...(data.geoPhases||[]),...geoPhases])];missionWrite(id,data);
  if(id===missionProfile()){sync();if(screen==='Missões')missionsPage()}
 }catch{}
}
window.addEventListener('online',()=>{const id=missionProfile();missionFlush(id);missionRefresh(id)});
function missionGo(destination){
 if(destination==='Geografia'){page('Conhecimentos');openGeo();return}
 page(destination)
}
function missionsPage(){
 const m=missionModel(),count=missionTracks.length*3;
 const cats=m.categories.filter(c=>missionFilter==='all'||missionFilter===c.id);
 main.innerHTML='<section class="missionHero"><p>DIÁRIO DO JOGADOR</p><h1>Missões e Conquistas</h1><p>Complete objetivos em cada categoria para liberar habilidades, emblemas e patentes.</p><div class="missionOverview"><strong>'+m.earned.length+' de '+count+' conquistas</strong><strong>'+m.xp.toLocaleString('pt-BR')+' XP de missões</strong></div></section><section class="missionTools" aria-label="Filtrar missões"><div class="missionTabs"><button data-mission-view="missions" aria-pressed="'+(missionView==='missions')+'">Missões</button><button data-mission-view="badges" aria-pressed="'+(missionView==='badges')+'">Conquistas e skills</button></div><label>Categoria <select class="missionFilter"><option value="all">Todas</option>'+missionTracks.map(t=>'<option value="'+t.id+'">'+t.name+'</option>').join('')+'</select></label></section><div class="missionList"></div>';
 const list=main.querySelector('.missionList');
 list.innerHTML=cats.map(c=>'<section class="missionTrack" style="--mission-color:'+c.color+'"><header><div><h2><span aria-hidden="true">'+c.icon+'</span> '+c.name+'</h2><p>Patente atual · <b>'+c.rank+'</b></p></div><button class="small" data-mission-game="'+c.destination+'">Abrir jogos</button></header><div class="missionGrid">'+c.steps.map((s,i)=>missionView==='missions'?'<article class="missionCard" data-stage="'+(s.complete?'complete':s.unlocked?'active':'locked')+'"><small>'+(s.complete?'Concluída':s.unlocked?'Disponível':'🔒 Etapa anterior necessária')+'</small><h3>'+s.name+'</h3><p>'+s.description+'</p><progress aria-label="Progresso em '+s.name+'" max="'+s.target+'" value="'+s.current+'"></progress><span>'+s.current+' / '+s.target+' · +'+s.reward+' XP</span><p class="missionSkill">Habilidade · '+s.skill+'<br>Patente · '+s.title+'</p>'+(s.unlocked&&!s.complete?'<button data-mission-game="'+c.destination+'" class="small">Jogar para avançar</button>':'')+'</article>':'<article class="missionCard" data-stage="'+(s.complete?'complete':'locked')+'"><div class="missionMedal" aria-hidden="true">'+(s.complete?c.icon:'◇')+'</div><h3>'+s.name+'</h3><p>'+s.skill+'</p><small>'+s.title+' · '+(s.complete?'Desbloqueada':'Bloqueada')+'</small></article>').join('')+'</div></section>').join('');
 for(const b of main.querySelectorAll('[data-mission-game]'))b.onclick=()=>missionGo(b.dataset.missionGame);
 for(const b of main.querySelectorAll('[data-mission-view]'))b.onclick=()=>{missionView=b.dataset.missionView;missionsPage();main.querySelector('[aria-pressed=true]').focus()};
 const select=main.querySelector('.missionFilter');select.value=missionFilter;select.onchange=()=>{missionFilter=select.value;missionsPage();main.querySelector('.missionFilter').focus()};
}
function openMissions(view='missions'){missionView=view;page('Missões');const id=missionProfile();missionFlush(id);missionRefresh(id)}
