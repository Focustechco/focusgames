const expeditions = [
 ['Bandeiras do Mundo','GEOGRAFIA','Observe as cores, os símbolos e a ordem das faixas para identificar o país.','#6ae2dd'],
 ['Radar do Atlas','GEOGRAFIA','Localize o país no mapa e escolha o sinal que marca seu território.','#8bd89b'],
 ['Rota das Capitais','GEOGRAFIA','Leia o bilhete de viagem e escolha a capital do próximo destino.','#ffb65c'],
 ['Observatório Espacial','ASTRONOMIA','Investigue pistas sobre planetas, luas e fenômenos do Sistema Solar.','#c8a7ff']
];
// Nome, capital, longitude e latitude de um ponto no território.
const destinations = [
 ['França','Paris',2,47],['Itália','Roma',12.4,43],['Irlanda','Dublin',-8,53],['Bélgica','Bruxelas',4.5,50.7],
 ['Alemanha','Berlim',10,51],['Países Baixos','Amsterdã',5.5,52],['Hungria','Budapeste',19,47],['Áustria','Viena',14,47.5],
 ['Estônia','Tallinn',25.5,58.5],['Ucrânia','Kyiv',31,49],['Polônia','Varsóvia',19,52],['Indonésia','Jacarta',114,-1],
 ['Japão','Tóquio',138,36],['Bangladesh','Daca',90,24],['Brasil','Brasília',-52,-11],['Argentina','Buenos Aires',-65,-36],
 ['Canadá','Ottawa',-105,58],['México','Cidade do México',-102,24],['Peru','Lima',-75,-10],['Egito','Cairo',30,27],
 ['Quênia','Nairóbi',38,0],['Austrália','Camberra',134,-25],['Índia','Nova Délhi',79,23],['Mongólia','Ulan Bator',103,47],
 ['Chile','Santiago',-70,-27],['Madagascar','Antananarivo',47,-19],['Noruega','Oslo',10,63],['Marrocos','Rabat',-7,31]
];
const flagsAtlas = [
 ['fr','Faixas verticais em azul, branco e vermelho.'],['it','Faixas verticais em verde, branco e vermelho.'],
 ['ie','Faixas verticais em verde, branco e laranja.'],['be','Faixas verticais em preto, amarelo e vermelho.'],
 ['de','Faixas horizontais em preto, vermelho e dourado.'],['nl','Faixas horizontais em vermelho, branco e azul.'],
 ['hu','Faixas horizontais em vermelho, branco e verde.'],['at','Faixa branca entre duas faixas vermelhas.'],
 ['ee','Faixas horizontais em azul, preto e branco.'],['ua','Uma faixa azul acima de uma amarela.'],
 ['pl','Uma faixa branca acima de uma vermelha.'],['id','Uma faixa vermelha acima de uma branca.'],
 ['jp','Disco vermelho centralizado sobre fundo branco.'],['bd','Disco vermelho deslocado em direção à haste sobre fundo verde.']
];
const spaceLog = [
 ['A sonda visita o planeta mais próximo do Sol. O ano ali dura cerca de 88 dias terrestres. Onde ela está?','Mercúrio','Marte','Vênus','Terra','Mercúrio completa a menor órbita entre os oito planetas.'],
 ['Um módulo pousa no planeta mais quente do Sistema Solar. Qual é o destino?','Vênus','Mercúrio','Júpiter','Marte','A espessa atmosfera de Vênus retém calor por um intenso efeito estufa.'],
 ['O solo avermelhado da amostra contém óxidos de ferro. O módulo avista Fobos no céu. Qual planeta está explorando?','Marte','Vênus','Saturno','Terra','Fobos e Deimos são as duas luas de Marte.'],
 ['O telescópio encontra a Grande Mancha Vermelha, uma tempestade gigantesca. Em qual planeta ela fica?','Júpiter','Netuno','Saturno','Urano','A Grande Mancha Vermelha gira na atmosfera de Júpiter.'],
 ['A missão precisa observar de perto os anéis principais mais visíveis da Terra. Para qual planeta a nave deve partir?','Saturno','Urano','Netuno','Júpiter','Os anéis brilhantes de Saturno são compostos principalmente de partículas de gelo.'],
 ['Um gigante gelado parece girar de lado enquanto orbita o Sol. Qual é ele?','Urano','Júpiter','Marte','Saturno','O eixo de rotação de Urano tem uma inclinação de aproximadamente 98 graus.'],
 ['A sonda passa por Urano e chega ao planeta mais distante do Sol. Qual é o destino?','Netuno','Plutão','Saturno','Júpiter','Netuno é o oitavo planeta. Plutão é classificado como planeta anão.'],
 ['A equipe quer observar o cinturão principal de asteroides. Entre quais órbitas deve procurar?','Marte e Júpiter','Terra e Marte','Saturno e Urano','Vênus e Terra','O cinturão principal fica entre as órbitas de Marte e Júpiter.'],
 ['Um corpo rico em gelo se aproxima do Sol e desenvolve uma cabeleira e uma cauda. O que a câmera registrou?','Cometa','Planeta anão','Lua','Estrela','O aquecimento libera gás e poeira que formam a cabeleira e as caudas.'],
 ['A Lua passa pela sombra da Terra. Que fenômeno a turma está observando?','Eclipse lunar','Eclipse solar','Lua nova','Solstício','Em um eclipse lunar, a Terra fica entre o Sol e a Lua.'],
 ['Vista de uma pequena região da Terra, a Lua encobre o disco do Sol. Que evento ocorre?','Eclipse solar','Eclipse lunar','Equinócio','Aurora','A Lua passa entre a Terra e o Sol e projeta sua sombra na Terra.'],
 ['Da Terra, vemos diferentes porções da metade iluminada da Lua ao longo do mês. O que isso explica?','Fases da Lua','Estações do ano','Rotação do Sol','Marés de vento','Enquanto a Lua orbita a Terra, muda o ângulo de onde vemos sua face iluminada.'],
 ['Uma equipe encontra lagos de metano e etano em uma lua de Saturno. Qual lua é essa?','Titã','Europa','Fobos','Io','Titã tem atmosfera densa e lagos de hidrocarbonetos na superfície.'],
 ['Qual estrela fornece a maior parte da energia que chega à superfície terrestre vinda do espaço?','Sol','Sirius','Vega','Polaris','O Sol é a estrela mais próxima da Terra.']
];
function atlasShuffle(items) {
 const copy=[...items];
 for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy;
}
function atlasShelf(){
 return '<div class="atlasShelf">'+expeditions.map(([name,topic,help,color],i)=>'<button class="atlasCard" style="--tint:'+color+'" onclick="openExpedition('+i+')"><img src="atlas/cover'+i+'.png" alt=""><span><small>'+topic+'</small><strong>'+name+'</strong><span>'+help+'</span></span></button>').join('')+'</div>';
}
function atlasQuestion(mode,index){
 if(mode===3){
  const [prompt,right,b,c,d,explain]=spaceLog[index];
  return {prompt,right,options:atlasShuffle([right,b,c,d]),explain,visual:'<img class="atlasSky" src="atlas/cover3.png" alt="">',label:'Diário de bordo'};
 }
 const [country,capital]=destinations[index];
 if(mode===1){
  // Keep signals far enough apart on small displays to select without overlap.
  const pins=[destinations[index]];
  for(const place of atlasShuffle(destinations)){
   if(pins.every(p=>Math.hypot(p[2]-place[2],p[3]-place[3])>38))pins.push(place);
   if(pins.length===4)break;
  }
  const ordered=atlasShuffle(pins), letters='ABCD',correct=ordered.indexOf(destinations[index]);
  const markers=ordered.map((p,k)=>'<button class="atlasPin" aria-label="Selecionar sinal '+letters[k]+'" data-pick="Sinal '+letters[k]+'" style="left:'+((p[2]+180)/360*100)+'%;top:'+((85-p[3])/150*100)+'%">'+letters[k]+'</button>').join('');
  const coords=ordered.map((p,k)=>letters[k]+' · '+Math.abs(Math.round(p[3]))+'°'+(p[3]<0?'S':'N')+' '+Math.abs(Math.round(p[2]))+'°'+(p[2]<0?'O':'L')).join('　');
  return {label:'Mapa de sinais',prompt:'Qual sinal está no território deste país? '+country,right:'Sinal '+letters[correct],options:ordered.map((_,k)=>'Sinal '+letters[k]),visual:'<div class="atlasMap" role="group" aria-label="Mapa-múndi com quatro sinais">'+markers+'</div><p class="atlasCoords">'+coords+'</p>',explain:'O sinal '+letters[correct]+' fica em '+country+'. Os outros indicam '+ordered.filter(p=>p!==destinations[index]).map(p=>p[0]).join(', ')+'.'};
 }
 const flag=mode===0,right=flag?country:capital;
 const pool=(flag?destinations.slice(0,flagsAtlas.length):destinations.filter((_,i)=>i!==11)).map(p=>p[flag?0:1]).filter(v=>v!==right);
 const visual=flag?'<div class="flagFrame"><img src="atlas/'+flagsAtlas[index][0]+'.png" alt="'+flagsAtlas[index][1]+'"></div>':'<div class="atlasTicket"><small>DESTINO DA VIAGEM</small><b>'+country+'</b></div>';
 return {label:flag?'Arquivo de bandeiras':'Bilhete de viagem',prompt:flag?'A qual país pertence esta bandeira?':'Em qual capital termina esta viagem?',right,options:atlasShuffle([right,...atlasShuffle(pool).slice(0,3)]),visual,explain:flag?country+' — '+flagsAtlas[index][1]:capital+' é a capital do país '+country+'.'};
}
function openExpedition(mode,trail){
 if(mode<3)return openGeo(mode);
 const dialog=document.getElementById('atlasDialog'),area=dialog.querySelector('.atlasBody');
 const [title,topic,help,color]=expeditions[mode];dialog.style.setProperty('--tint',color);
 dialog.querySelector('h2').textContent=title;dialog.querySelector('small').textContent=topic;
 dialog.showModal();let deck,turn,score;
 function start(){
  const source=mode===3?spaceLog:mode===0?flagsAtlas:destinations;
  deck=atlasShuffle(trail?.indices??source.map((_,i)=>i).filter(i=>mode!==2||i!==11)).slice(0,6);turn=score=0;round();
 }
 function round(){
  const q=atlasQuestion(mode,deck[turn]);
  area.innerHTML='<div class="atlasHud"><span>Rodada '+(turn+1)+' de '+deck.length+'</span><progress max="'+deck.length+'" value="'+turn+'"></progress><b>'+score+' pts</b></div><div class="atlasStage">'+q.visual+'</div><h3 tabindex="-1">'+q.prompt+'</h3><div class="atlasOptions">'+q.options.map((v,k)=>'<button data-pick="'+v+'">'+(mode===1?'':'<small>'+('ABCD'[k])+'</small>')+v+'</button>').join('')+'</div><div class="atlasFeedback" aria-live="polite"></div>';
  area.querySelector('h3').focus();const controls=area.querySelectorAll('[data-pick]');
  for(const b of controls)b.onclick=()=>{
   const ok=b.dataset.pick===q.right;if(ok)score+=100;jingle(ok);
   for(const control of controls){control.disabled=true;if(control.dataset.pick===q.right)control.classList.add('atlasCorrect');else if(control.dataset.pick===b.dataset.pick)control.classList.add('atlasMiss')}
   area.querySelector('.atlasHud b').textContent=score+' pts';area.querySelector('progress').value=turn+1;
   const fb=area.querySelector('.atlasFeedback');fb.innerHTML='<p><b>'+(ok?'Acertou!':'Resposta correta · '+q.right)+'</b> '+q.explain+'</p><button class="primary">'+(turn===deck.length-1?'Ver resultado':'Próxima rodada')+'</button>';
   const next=fb.querySelector('button');next.focus();next.onclick=()=>{if(++turn<deck.length)round();else finish()};
  };
 }
 function finish(){
  if(trail){trail.onComplete()}else recordGame('atlas-'+mode,score);
  area.innerHTML='<img class="atlasSky" src="atlas/cover'+mode+'.png" alt=""><h3 tabindex="-1">Expedição concluída</h3><p>Você acertou '+score/100+' de '+deck.length+' e marcou <b>'+score+' pontos</b>.</p><div class="atlasEnd"><button class="primary">Jogar novamente</button><button class="small">Voltar a Conhecimentos</button></div>';
  area.querySelector('h3').focus();area.querySelector('.primary').onclick=start;area.querySelector('.small').onclick=()=>{dialog.close();page('Conhecimentos')};
 }
 area.innerHTML='<img class="atlasSky" src="atlas/cover'+mode+'.png" alt=""><p>'+help+'</p><p>Rodadas: '+(trail?.indices.length??6)+'. Cada acerto vale 100 pontos.</p><button class="primary">Iniciar expedição</button>';
 area.querySelector('button').onclick=start;
}
