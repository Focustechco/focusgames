const academyThemes=[
 ['geo','Geografia','◎'],['space','Espaço','✦'],['robot','Robótica','⚙'],
 ['logic','Lógica','◇'],['history','História','⌛'],['philosophy','Filosofia','✧'],['business','Empreendedorismo','↗']
];
const academyStorage='focus-academy-trails-v2';
let academyTheme='geo',academySection='trail',academyGameFilter='all',academyProgress={},academyLegacy={};

try{
 const saved=JSON.parse(localStorage.getItem(academyStorage));
 const old=saved?null:JSON.parse(localStorage.getItem('focus-academy-trails-v1'));
 if(academyThemes.some(([key])=>key===(saved??old)?.theme))academyTheme=(saved??old).theme;
 academySection=saved?.section==='games'?'games':'trail';
 for(const [key] of academyThemes){
  academyProgress[key]=Array.from({length:5},(_,i)=>{
   const count=saved?.progress?.[key]?.[i];
   return Number.isInteger(count)&&count>=0&&count<=10?count:0
  });
  const previous=saved?.legacy?.[key]??old?.progress?.[key];
  if(Number.isInteger(previous)&&previous>0)academyLegacy[key]=Math.min(previous,4);
 }
}catch{}
for(const [key] of academyThemes)academyProgress[key]??=[0,0,0,0,0];

function academySave(){
 try{localStorage.setItem(academyStorage,JSON.stringify({theme:academyTheme,section:academySection,progress:academyProgress,legacy:academyLegacy}))}catch{}
}

function academyCases(scenario,lines){
 const entries=lines.trim().split('\n').map(row=>row.split('|'));
 const answers=[...new Set(entries.map(([,answer])=>answer))];
 return entries.map(([prompt,answer,reason])=>{
  const pool=answers.filter(value=>value!==answer);
  if(academyTheme==='geo'&&scenario.startsWith('No atlas')){
   const group=answers.slice(prompt.includes('oceano')?6:0,prompt.includes('oceano')?10:6);
   pool.splice(0,pool.length,...group.filter(value=>value!==answer))
  }
  const [a,b,c]=shuffle(pool).slice(0,3);
  return [scenario,prompt,answer,a,b,reason||answer+'.',c]
 });
}

function academyPage(){
 main.innerHTML='<section class="district districtInterior district--conhecimentos academy"><div class="interiorScenery" aria-hidden="true"></div><div class="districtContent interiorHall"><div class="interiorIntro"><h1>Conhecimentos</h1><p>Avance pela trilha ou escolha um jogo.</p></div><section class="academyPanel"><div class="academySections" aria-label="Seções de Conhecimentos"><button type="button" data-section="trail">Trilha</button><button type="button" data-section="games">Jogos</button></div><div class="academyControls"><div><h2 class="academyTrailTitle"></h2><p class="academyProgress" role="status"></p></div><label for="academyTheme"><span></span><select id="academyTheme"></select></label></div><div class="academyContent"></div></section></div></section>';
 const title=main.querySelector('.academyTrailTitle'),progress=main.querySelector('.academyProgress');
 const select=main.querySelector('#academyTheme'),content=main.querySelector('.academyContent');
 const sections=main.querySelector('.academySections');
 const choices=districtCatalog('Conhecimentos');
 let openUnit=null;

 for(const button of sections.children)button.onclick=()=>{
  if(button.dataset.section===academySection)return;
  academySection=button.dataset.section;academySave();draw()
 };
 select.onchange=()=>{
  if(academySection==='trail'){academyTheme=select.value;openUnit=null}
  else academyGameFilter=select.value;
  academySave();draw()
 };

 function draw(){
  for(const button of sections.children)button.setAttribute('aria-pressed',String(button.dataset.section===academySection));
  const trail=academySection==='trail';
  main.querySelector('.academyControls label span').textContent=trail?'Tema da trilha':'Filtrar jogos';
  select.replaceChildren();
  if(trail){
   for(const [key,name] of academyThemes)select.add(new Option(name,key));
   select.value=academyTheme;drawTrail()
  }else{
   select.add(new Option('Todos','all'));
   for(const genre of new Set(choices.map(game=>game.genre)))select.add(new Option(genre,genre));
   select.add(new Option('Favoritos','favorites'));
   select.value=academyGameFilter;drawGames()
  }
 }

 function drawTrail(focusHouse=false){
  const [key,name,icon]=academyThemes.find(([theme])=>theme===academyTheme);
  const units=academyQuestions[key],counts=academyProgress[key];
  const current=counts.findIndex((count,i)=>count<10&&i>=(academyLegacy[key]??0));
  title.textContent=name;
  progress.textContent=counts.filter(count=>count===10).length+' / 5 unidades · '+counts.reduce((a,b)=>a+b,0)+' / 50 casas';
  content.replaceChildren();
  for(const [index,[unit,scenario,lines]] of units.entries()){
   const available=index<=(academyLegacy[key]??0)||counts[index-1]===10;
   const details=document.createElement('details');details.className='academyUnitGroup';
   details.open=index===(openUnit??(current===-1?4:current));
   const summary=document.createElement('summary');
   summary.innerHTML='<span></span><small></small>';
   summary.firstElementChild.textContent='Unidade '+(index+1)+' · '+unit;
   summary.lastElementChild.textContent=available?counts[index]+' / 10':'Bloqueada';
   details.append(summary);
   details.addEventListener('toggle',()=>{if(details.open&&details.isConnected)openUnit=index});
   const path=document.createElement('ol');path.className='academyPath';path.setAttribute('aria-label','Casas da unidade '+(index+1));
   const questions=academyCases(scenario,lines);
   for(const [house,question] of questions.entries()){
    const stop=document.createElement('li');
    const completed=house<counts[index],ready=available&&house===counts[index];
    stop.dataset.state=completed?'done':ready?'open':'locked';
    stop.innerHTML='<button type="button" class="academyUnit"><span class="academyNode" aria-hidden="true"><span class="academyMarker"></span></span><span class="academyCopy"><strong>Casa '+(house+1)+'</strong><span class="academyStatus"></span></span></button>';
    const button=stop.firstElementChild;
    button.disabled=!completed&&!ready;
    stop.querySelector('.academyMarker').textContent=completed?'✓':ready?icon:'';
    stop.querySelector('.academyStatus').textContent=completed?'Concluída':ready?'Quiz de cenários':'Bloqueada';
    if(ready){
     button.setAttribute('aria-current','step');
     const fox=document.createElement('img');fox.src='neon/lume-trilha.webp';fox.className='academyFox';fox.alt='';fox.width=360;fox.height=360;fox.loading='lazy';button.append(fox)
    }
    button.onclick=()=>quizAcademy({label:name+' · Unidade '+(index+1)+' · Casa '+(house+1),question,complete:()=>{
     if(counts[index]===house){counts[index]++;academySave()}
     openUnit=counts[index]===10&&index<units.length-1?index+1:index;
     if(content.isConnected&&academySection==='trail'&&academyTheme===key)drawTrail(true);
    }});
    path.append(stop)
   }
   details.append(path);content.append(details)
  }
  if(focusHouse)(content.querySelector('details[open] [aria-current="step"]')||content.querySelector('details[open] summary'))?.focus();
 }

 function drawGames(){
  const favorites=academyGameFilter==='favorites';
  const games=choices.filter(game=>academyGameFilter==='all'||game.genre===academyGameFilter||favorites&&districtFavorites.has(game.id));
  title.textContent='Jogos de conhecimento';progress.textContent=games.length+(games.length===1?' jogo':' jogos');
  content.replaceChildren();
  const list=document.createElement('div');list.className='academyStandalone';
  if(!games.length)list.textContent='Marque a estrela de um jogo para aparecer aqui.';
  for(const game of games){
   const entry=document.createElement('div'),open=Object.assign(document.createElement('button'),{type:'button',textContent:game.title,onclick:game.launch});
   const star=Object.assign(document.createElement('button'),{type:'button',className:'academyStar'});
   function updateStar(){const saved=districtFavorites.has(game.id);star.textContent=saved?'★':'☆';star.setAttribute('aria-pressed',String(saved));star.setAttribute('aria-label',(saved?'Remover dos favoritos: ':'Favoritar: ')+game.title)}
   star.onclick=()=>{
    if(districtFavorites.has(game.id))districtFavorites.delete(game.id);else districtFavorites.add(game.id);
    try{localStorage.setItem(districtFavoritesKey,JSON.stringify([...districtFavorites]))}catch{}
    if(favorites){drawGames();(content.querySelector('.academyStar')||select).focus()}else updateStar()
   };
   updateStar();entry.append(open,star);list.append(entry)
  }
  content.append(list)
 }
 draw()
}
