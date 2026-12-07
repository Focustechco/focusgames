const districtFavoritesKey='focus-district-favorites';
const districtFilters=new Map();
let districtFavorites=new Set();
try{districtFavorites=new Set(JSON.parse(localStorage.getItem(districtFavoritesKey)||'[]'))}catch{}
const districtCovers={geral:['atlas/cover1.png','discover/art0.png','atlas/cover3.png'],tech:['neon/track0.webp','lab/art6.png','lab/art3.png']};
const districtTrackGenres=['Desenvolvimento','Design','Negócios','Desenvolvimento','Produto','Negócios','Desenvolvimento','Desenvolvimento','Produto','Segurança','Dados'];
const districtMachineGenres=['Ação','Clássicos','Ação','Plataforma'];
const districtLabGenres=['Estratégia','Puzzle','Puzzle','Estratégia','Estratégia','Estratégia','Puzzle','Ação','Retrô'];
const districtArt={
 'Arcade':['arcade','neon/stick.png','Fliperamas, desafios de reflexo e puzzles. Escolha um jogo.'],
 'Conhecimentos':['conhecimentos',null,'Explore geografia, espaço, robótica, história, filosofia e empreendedorismo.'],
 'Trilhas':['trilhas',null,'Pratique tecnologia, produto e negócios com quizzes e desafios.'],
 'Aventura':['aventura',null,'Atravesse o cânion, explore o bosque ou pilote uma nave.'],
 'Focus Million':['million','neon/cup.png','Nove perguntas contra o relógio. Acerte todas para chegar a 1 milhão de pontos.'],
 'Cassino':['cassino','neon/cup.png','Escolha sua mesa. As fichas são gratuitas e sem valor monetário.']
};
const districtInteriors={
 'Aventura':['Castelo da Aventura','Escolha sua aventura'],
 'Trilhas':['Tecnologia e Trilhas','Escolha sua trilha']
};
function districtGame(id,title,genre,description,image,launch,detail=''){
 return {id,title,genre,description,image,launch,detail};
}
function districtCatalog(pageName){
 const cabinets=indices=>indices.map(i=>{
  const m=machines[i];
  return districtGame('cabinet-'+i,m.title,m.genre||districtMachineGenres[i],m.goal,'cabinet/cover'+i+'.png',()=>openCabinet(i),m.type)
 });
 if(pageName==='Aventura')return cabinets([3,0,2]);
 if(pageName==='Arcade'){
  const miniGenres=['Ação','Puzzle','Puzzle'];
  const ids=machines.map((_,i)=>i);
  return [...cabinets([...ids.filter(i=>machines[i].create),...ids.filter(i=>!machines[i].create)]),districtGame('arcade-chess','Xadrez de Cobre','Estratégia','Enfrente o computador ou jogue em dupla com peças de âmbar e cobre.',null,openChess,'ESTRATÉGIA'),districtGame(fusionGameId,fusionTitleText,'Puzzle','Combine blocos iguais, faça combos e acenda o núcleo 2048.',null,openFusion,'PUZZLE'),...cartridges.map(([title,type,,desc],i)=>districtGame('lab-'+i,title,districtLabGenres[i],desc,'lab/art'+i+'.png',()=>openLab(i),type)),...arcade.map(([title,type,desc],i)=>districtGame('mini-'+i,title,miniGenres[i],desc,'neon/mini'+i+'.png',()=>lobby(i),state.wins['a'+i]?'Concluído':type))];
 }
 if(pageName==='Trilhas')return tracks.map(([title,label],i)=>districtGame('track-'+i,title,districtTrackGenres[i],'Jogue um quiz de cenários ou resolva o desafio da trilha.','neon/track'+i+'.webp',()=>sector(i),label+' · '+count(i)+'/2 missões'));
 if(pageName==='Conhecimentos')return [
  districtGame('geo-world','Geografia Mundial','Geografia','Viaje pelo atlas em 18 categorias e uma campanha de seis níveis.','atlas/cover1.png',()=>openGeo()),
  ...expeditions.map(([title,topic,desc],i)=>districtGame('atlas-'+i,title,i===3?'Espaço':'Geografia',desc,'atlas/cover'+i+'.png',()=>openExpedition(i),topic)),
  ...robotWorlds.map(([title,skill,desc],i)=>districtGame('robot-'+i,title,'Robótica e lógica',desc,'robot'+i+'.png',()=>openRobot(i),skill+' · '+robotSolved(i).length+'/8 puzzles')),
  ...discoveryGames.map(([title,topic,desc],i)=>districtGame('discover-'+i,title,topic,desc,'discover/art'+i+'.png',()=>openDiscovery(i)))
 ];
 if(pageName==='Focus Million'){
  const indexes={geral:0,tech:0};
  return millionTopics.map(([title,type],i)=>districtGame('million-'+i,title,type==='geral'?'Conhecimentos gerais':'Tecnologia','Dispute nove perguntas com ajudas e prêmios progressivos.',districtCovers[type][indexes[type]++],()=>millionStart(i)))
 }
 const filters=['Cartas','Roleta','Cartas','Cartas','Dados'];
 const ornaments=['♠','◎','♦','♣','⚄'];
 return casinoGames.map(([title,,desc],i)=>districtGame('casino-'+i,title,filters[i],desc,null,()=>casinoOpen(i),ornaments[i]))
}
function districtPage(pageName){
 if(pageName==='Conhecimentos'){academyPage();return}
 const [theme,icon,subtitle]=districtArt[pageName],games=districtCatalog(pageName);
 const interior=districtInteriors[pageName];
 const isMillion=pageName==='Focus Million',isCasino=pageName==='Cassino';
 const catalog='<div class="districtTools"><div class="districtFilters" aria-label="Filtrar jogos"></div><div class="districtExtra"></div></div><div class="districtGrid"></div><p class="districtEmpty" role="status" hidden></p>';
 if(isCasino){
  main.innerHTML='<section class="district district--casino"><div class="casinoLobby"><div class="casinoFelt"><div class="casinoMarquee"><h1>Cassino</h1><p>Escolha um jogo na mesa</p></div>'+catalog+'<p class="casinoPractice">Fichas gratuitas, sem valor monetário.</p></div></div></section>';
 }else if(interior){
  const [heading,prompt]=interior;
  main.innerHTML='<section class="district district--'+theme+' districtInterior"><div class="interiorScenery" aria-hidden="true"></div><div class="districtContent interiorHall"><div class="interiorIntro"><h1>'+heading+'</h1><p>'+subtitle+'</p></div><div class="interiorCatalog"><h2>'+prompt+'</h2>'+catalog+'</div></div></section>';
 }else{
  const hero=isMillion?millionEntrance(subtitle):
   '<div class="districtHero"><div class="districtHeroInner"><span class="districtEmblem"><img src="'+icon+'" alt=""></span><div><h1>'+pageName+'</h1><p>'+subtitle+'</p></div></div></div>';
  main.innerHTML='<section class="district district--'+theme+'">'+hero+'<div class="districtContent">'+(isMillion?'<h2 class="millionCategories" id="millionThemesHeading" tabindex="-1">Escolha o tema</h2>':'')+catalog+'</div></section>';
 }
 if(isMillion)main.querySelector('.millionEnter').onclick=()=>{
  const themes=main.querySelector('#millionThemesHeading');
  themes.focus({preventScroll:true});
  themes.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 };
 const tabs=main.querySelector('.districtFilters'),toolbar=main.querySelector('.districtExtra'),grid=main.querySelector('.districtGrid'),empty=main.querySelector('.districtEmpty');
 const genres=['Todos',...new Set(games.map(g=>g.genre)),'Favoritos'];
 let selected=districtFilters.get(pageName)||'Todos';
 function draw(){
  for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.genre===selected));
  const visible=games.filter(g=>selected==='Todos'||selected===g.genre||selected==='Favoritos'&&districtFavorites.has(g.id));
  grid.replaceChildren();
  empty.hidden=Boolean(visible.length);empty.textContent=visible.length?'':'Marque a estrela de um jogo para encontrá-lo aqui.';
  for(const game of visible){
   const item=document.createElement('article');item.className='districtCard';item.dataset.game=game.id;
   item.innerHTML='<div class="districtCover"><button type="button" class="districtFavorite"></button></div><div class="districtCopy"><h2></h2><p></p><div class="districtCardFoot"><span></span><button type="button" class="districtPlay"><span aria-hidden="true">▶</span> Jogar</button></div></div>';
   const cover=item.querySelector('.districtCover');
   const hasCover=pageName==='Arcade'&&arcadeCoverCard(item,game);
   if(isCasino){
    const ornament=document.createElement('div');ornament.className='casinoCardOrnament';ornament.setAttribute('aria-hidden','true');ornament.textContent=game.detail;
    item.querySelector('h2').after(ornament);
   }else if(!hasCover&&game.id==='arcade-chess'){
    const art=document.createElement('div');art.className='chessCoverArt';art.setAttribute('aria-hidden','true');
    art.innerHTML='<span>♞</span><span>♚</span><span>♜</span>';
    cover.prepend(art);
   }else if(!hasCover&&game.id===fusionGameId){
    const art=document.createElement('div');art.className='fusionCoverArt';art.setAttribute('aria-hidden','true');
    art.innerHTML='<span>64</span><span>128</span><span>256</span><span>512</span><span>1024</span><strong>2048</strong>';
    cover.prepend(art);
   }else if(pageName!=='Aventura'&&!hasCover&&game.image){const img=document.createElement('img');img.src=game.image;img.alt='';img.loading='lazy';cover.prepend(img)}
   else if(pageName!=='Aventura'&&!hasCover){const symbol=document.createElement('span');symbol.className='districtCardSymbol';symbol.setAttribute('aria-hidden','true');symbol.textContent=game.detail;cover.prepend(symbol)}
   const favorite=item.querySelector('.districtFavorite');
   function favoriteLabel(){
    const saved=districtFavorites.has(game.id);
    favorite.textContent=saved?'★':'☆';favorite.setAttribute('aria-pressed',String(saved));
    favorite.setAttribute('aria-label',(saved?'Remover dos favoritos: ':'Favoritar: ')+game.title)
   }
   favoriteLabel();
   favorite.onclick=()=>{
    if(districtFavorites.has(game.id))districtFavorites.delete(game.id);else districtFavorites.add(game.id);
    try{localStorage.setItem(districtFavoritesKey,JSON.stringify([...districtFavorites]))}catch{}
    if(selected==='Favoritos'&&!districtFavorites.has(game.id)){draw();(grid.querySelector('.districtFavorite')||tabs.querySelector('[aria-pressed=true]')).focus()}
    else favoriteLabel()
   };
   if(!hasCover)item.querySelector('h2').textContent=game.title;
   item.querySelector('p').textContent=game.description;
   item.querySelector('.districtCardFoot>span').textContent=(hasCover||game.image)&&game.detail?game.detail:game.genre;
   const play=item.querySelector('.districtPlay');play.setAttribute('aria-label','Jogar '+game.title);play.onclick=game.launch;
   grid.append(item)
  }
 }
 for(const genre of genres){
  const b=document.createElement('button');b.type='button';b.dataset.genre=genre;
  b.textContent=genre==='Favoritos'?'☆ Favoritos':genre;
  b.onclick=()=>{selected=genre;districtFilters.set(pageName,genre);draw()};
  tabs.append(b)
 }
 if(isCasino){
  toolbar.innerHTML='<strong data-casino-balance></strong><button class="small" data-casino-refill>Repor 1.000 fichas</button>';
  const b=toolbar.querySelector('[data-casino-refill]');b.hidden=casinoChips>=10;b.onclick=()=>{casinoSave(1000);b.hidden=true};casinoSave(casinoChips)
 }
 if(pageName==='Focus Million'){
  const notes=document.createElement('details');notes.innerHTML='<summary>Como jogar</summary><p>Escolha uma alternativa e confirme antes de o tempo acabar. A terceira e a sexta perguntas garantem 10.000 e 100.000 pontos. Se errar ou o tempo acabar, você leva o último prêmio garantido. Ao encerrar voluntariamente, leva o valor atual.</p><p>Use 50/50, dica ou 15 segundos extras. Cada ajuda está disponível uma vez por partida.</p>';
  main.querySelector('.districtContent').append(notes)
 }
 draw()
}
