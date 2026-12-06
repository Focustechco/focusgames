// Hit areas use pixels from the original 1672 × 941 illustration.
const parkZones=[
 ['Explorar o parque','Explorar',41,36,346,172],
 ['Perfil de jogador','Ranking',1341,31,108,48],
 ['Ver experiência','Progresso',1450,31,133,48],
 ['Abrir missões','Missões',1584,31,61,48],
 ['Distrito de Aventura','Aventura',482,61,211,170],
 ['Distrito de Conhecimentos','Conhecimentos',722,178,331,222],
 ['Distrito de Tecnologia','Trilhas',1096,264,257,196],
 ['Distrito Focus Million','Focus Million',445,271,250,201],
 ['Distrito Arcade','Arcade',145,336,300,208],
 ['Distrito Cassino','Cassino',1358,398,292,251],
 ['Praça da Central','Painel Central',724,400,274,174],
 ['Central','Mapa',51,821,181,89],
 ['Arcade','Arcade',240,824,177,82],
 ['Conhecimentos','Conhecimentos',427,824,205,82],
 ['Tecnologia','Trilhas',642,824,218,82],
 ['Cassino','Cassino',868,824,178,82],
 ['Aventura','Aventura',1054,824,190,82],
 ['Progresso','Progresso',1253,824,188,82],
 ['Ranking','Ranking',1449,824,169,82]
];
const parkDirectory=[
 ['Central de jogos','Painel Central'],['Tecnologia e trilhas','Trilhas'],['Arcade','Arcade'],
 ['Conhecimentos','Conhecimentos'],['Focus Million','Focus Million'],['Cassino','Cassino'],
 ['Aventura','Aventura'],['Meu progresso','Progresso'],['Ranking','Ranking'],['Missões','Missões'],['Conquistas','Conquistas'],['Rádio Fliperama','Áudio']
];
function parkAction(target){
 if(target==='Missões'||target==='Conquistas'){openMissions(target==='Conquistas'?'badges':'missions');return}
 if(target==='Áudio'){openAudio();return}
 if(target==='Explorar'){parkOpenDirectory();return}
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
 const map=parkZones.map(([label,target,x,y,w,h])=>'<button type="button" class="parkHotspot" data-park-target="'+target+'" aria-label="'+label+'" style="--park-x:'+x/1672*100+'%;--park-y:'+y/941*100+'%;--park-w:'+w/1672*100+'%;--park-h:'+h/941*100+'%"></button>').join('');
 main.innerHTML='<section class="parkWelcome" aria-labelledby="parkTitle"><h1 class="parkVisuallyHidden" id="parkTitle">Mapa do Focus Games</h1><div class="parkFrame"><img src="mapa-focus.webp" alt="Vista do parque Focus Games ao pôr do sol, com a praça central e os distritos de jogos." width="1672" height="941" fetchpriority="high" draggable="false">'+map+'</div><details class="parkCompact"><summary>Explorar distritos</summary><div class="parkDestinations">'+parkLinks(parkDirectory)+'</div></details></section>';
 parkWire(main)
}
function parkOpenDirectory(){
 const dialog=document.getElementById('parkDirectory');
 dialog.querySelector('h2').textContent='Explorar o parque';
 dialog.querySelector('.parkDirectoryIntro').textContent='Escolha um distrito para ver seus jogos.';
 dialog.querySelector('.parkDestinations').innerHTML=parkLinks(parkDirectory);
 parkWire(dialog);dialog.showModal()
}
function parkAdventure(){
 main.innerHTML=heading('Distrito de Aventura','<button class="small" onclick="page(\'Mapa\')">Voltar ao mapa</button>')+'<p>Explore o bosque, atravesse o cânion ou pilote uma nave.</p>'+cabinetGallery([3,0,2]);
}
