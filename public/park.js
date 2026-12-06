// Hit areas use pixels from the original 1672 × 941 illustration.
const parkZones=[
 ['Central','Mapa',343,1,114,53],
 ['Trilhas','Trilhas',466,1,126,53],
 ['Arcade','Arcade',602,1,116,53],
 ['Conhecimentos','Conhecimentos',728,1,179,53],
 ['Focus Million','Focus Million',914,1,156,53],
 ['Cassino','Cassino',1080,1,119,53],
 ['Progresso','Progresso',1208,1,140,53],
 ['Ranking','Ranking',1355,1,133,53],
 ['Abrir Rádio Fliperama','Áudio',1495,1,58,53],
 ['Ver experiência','Progresso',1554,1,70,53],
 ['Perfil de jogador','Ranking',1625,1,47,53],
 ['Seu progresso','Progresso',22,78,296,83],
 ['Ranking do parque','Ranking',22,165,296,38],
 ['Distrito de Conhecimentos','Conhecimentos',335,183,269,180],
 ['Distrito Focus Million','Focus Million',976,183,269,180],
 ['Distrito de Aventura','Aventura',1372,82,231,271],
 ['Distrito de Tecnologia','Trilhas',101,346,313,193],
 ['Prédio da Central','Painel Central',685,236,268,304],
 ['Distrito de Progresso e Ranking','Placares',1362,371,221,202],
 ['Distrito Arcade','Arcade',465,550,273,210],
 ['Distrito Cassino','Cassino',932,553,362,207],
 ['Missão em destaque','Missões',20,820,367,83],
 ['Explorar distritos','Explorar',1154,848,159,52],
 ['Missões','Missões',1320,848,162,52],
 ['Conquistas','Conquistas',1490,848,172,52]
];
const parkDirectory=[
 ['Central de jogos','Painel Central'],['Tecnologia e trilhas','Trilhas'],['Arcade','Arcade'],
 ['Conhecimentos','Conhecimentos'],['Focus Million','Focus Million'],['Cassino','Cassino'],
 ['Aventura','Aventura'],['Meu progresso','Progresso'],['Ranking','Ranking'],['Missões','Missões'],['Conquistas','Conquistas']
];
function parkAction(target){
 if(target==='Missões'||target==='Conquistas'){openMissions(target==='Conquistas'?'badges':'missions');return}
 if(target==='Áudio'){openAudio();return}
 if(target==='Explorar'||target==='Placares'){parkOpenDirectory(target);return}
 page(target);
 const heading=main.querySelector('h1,h2');
 if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
}
function parkLinks(links){
 return links.map(([label,target])=>'<button type="button" data-park-target="'+target+'">'+label+'</button>').join('')
}
function parkWire(container){
 container.querySelectorAll('[data-park-target]').forEach(link=>{
  link.onclick=()=>{
   const dialog=link.closest('dialog');
   if(dialog?.open)dialog.close();
   parkAction(link.dataset.parkTarget)
  }
 });
}
function parkPage(){
 const map=parkZones.map(([label,target,x,y,w,h],i)=>'<button type="button" class="parkHotspot" data-park-target="'+target+'" aria-label="'+label+'" style="--park-x:'+x/1672*100+'%;--park-y:'+y/941*100+'%;--park-w:'+w/1672*100+'%;--park-h:'+h/941*100+'%"'+(i>=13&&i<=20?' data-district':'')+'></button>').join('');
 main.innerHTML='<section class="parkWelcome" aria-labelledby="parkTitle"><h1 class="parkVisuallyHidden" id="parkTitle">Mapa do Focus Games</h1><div class="parkFrame"><img src="mapa-focus.webp" alt="Parque tropical Focus Games, com sete distritos ao redor da praça central." width="1672" height="941" fetchpriority="high" draggable="false">'+map+'</div><details class="parkCompact"><summary>Explorar distritos</summary><div class="parkDestinations">'+parkLinks(parkDirectory)+'</div></details></section>';
 parkWire(main)
}
function parkOpenDirectory(kind){
 const dialog=document.getElementById('parkDirectory'),links=kind==='Placares'?parkDirectory.filter(([_,target])=>target==='Progresso'||target==='Ranking'):parkDirectory;
 dialog.querySelector('h2').textContent=kind==='Placares'?'Progresso e ranking':'Explorar o parque';
 dialog.querySelector('.parkDirectoryIntro').textContent=kind==='Placares'?'Sua experiência atual: '+points().toLocaleString('pt-BR')+' XP.':'Escolha um distrito para ver seus jogos.';
 dialog.querySelector('.parkDestinations').innerHTML=parkLinks(links);
 parkWire(dialog);dialog.showModal()
}
function parkAdventure(){
 main.innerHTML=heading('Distrito de Aventura','<button class="small" onclick="page(\'Mapa\')">Voltar ao mapa</button>')+'<p>Explore o bosque, atravesse o cânion ou pilote uma nave.</p>'+cabinetGallery([3,0,2]);
}
