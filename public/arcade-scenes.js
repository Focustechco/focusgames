// A scene owns its artwork, short musical phrase and continuation until it closes.
const reelThemes=[
 ['copper','#ffc783',['Motores ligados','Robô avariado'],[48,55,60,64,67],[64,60,55,51,43],'square'],
 ['ions','#83f5e3',['Abrindo a quadra','Defesa rompida'],[62,74,65,77,69],[74,67,70,62,50],'sine'],
 ['aurora','#a3e6ff',['Ignição orbital','Nave abatida'],[48,55,62,67,74,79],[79,74,68,61,54,42],'sawtooth'],
 ['forest','#ffd181',['O bosque desperta','A trilha se apagou'],[64,67,71,74,76],[76,71,67,64,59],'triangle'],
 ['orb','#f9b56a',['Buscando o pulso','Sinal perdido'],[55,67,62,74],[74,62,55,43],'sine'],
 ['echo','#cfabff',['Acendendo o painel','Eco interrompido'],[60,64,67,72],[72,67,63,55],'triangle'],
 ['bits','#9df1b2',['Conectando a rota','Rota interrompida'],[52,64,55,67,71],[71,66,62,54],'square'],
 ['workshop','#ffb052',['Energizando a oficina','Elevador sem energia'],[48,55,60,67,72],[67,62,57,50],'triangle'],
 ['tide','#88f0e6',['Acendendo o farol','Maré alta'],[53,58,65,69,77],[72,65,58,53,46],'sine'],
 ['speedway','#ff963c',['Motores na pista','Bandeira final'],[43,50,55,58,67,74],[67,64,55,52,43],'sawtooth'],
 ['thunder','#ffdc69',['Faísca na largada','Circuito encerrado'],[55,62,67,74,79,86],[81,74,69,62,50],'square'],
 ['fusionReel','#ffc46d',['Energizando os blocos','Núcleo sem espaço'],[57,64,69,76,81],[76,69,64,57,52],'triangle']
];
const reelParts=[
 '<img class="actor" alt="" src="cabinet/rover.png"><i class="dust"></i>',
 '<i class="bat one"></i><i class="orbBall"></i><i class="bat two"></i>',
 '<img class="actor" alt="" src="cabinet/ship.png"><i class="jet"></i>',
 '<img class="actor" alt="" src="cabinet/vix.png"><i class="leaf"></i>',
 '<i class="orbitRing"></i><i class="satellite"></i>',
 '<i class="keyLight"></i><i class="keyLight"></i><i class="keyLight"></i><i class="keyLight"></i>',
 '<i class="bitstream">0101</i><i class="bitstream">1010</i>',
 '<i class="classicReelSignal"></i><i class="classicReelActor"></i>',
 '<i class="classicReelSignal"></i><i class="classicReelActor"></i>',
 '<i class="classicReelSignal"></i><i class="classicReelActor"></i>',
 '<i class="classicReelSignal"></i><i class="classicReelActor"></i>'
,
 '<i class="fusionReelTile">2</i><i class="fusionReelTile">2</i><i class="fusionReelTile">4</i>'
];
let stopReel=()=>{},phraseUntil=0;
function arcadeReel(host,id,kind,done,caption){
 stopReel();const [name,accent,titles,intro,loss,wave]=reelThemes[id],opening=kind==='intro';
 const el=document.createElement('div');el.className='arcReel '+name+' '+(opening?'launch':'fall');el.style.setProperty('--accent',accent);
 if(id<4)el.style.setProperty('--reel-sky','url(cabinet/sky'+id+'.png)');
 if(id>=7&&id<=10)el.style.setProperty('--reel-sky','url(cabinet/cover'+(id-3)+'.png)');
 el.innerHTML='<div class="reelArt" aria-hidden="true">'+reelParts[id]+'</div><div class="reelWords" role="status"><small>'+(opening?'INICIANDO':kind==='loss'?'GAME OVER':'TENTE DE NOVO')+'</small><strong>'+(caption||titles[opening?0:1])+'</strong></div><button aria-label="Pular animação">Pular</button>';host.append(el);
 let submix=null,timer,active=true;
 function stop(){if(!active)return;active=false;clearTimeout(timer);el.remove();if(submix)submix.disconnect();phraseUntil=0;stopReel=()=>{}}
 function finish(){if(!active)return;stop();done()}
 stopReel=stop;el.querySelector('button').onclick=finish;el.querySelector('button').focus({preventScroll:true});
 const notes=opening?intro:loss,interval=opening?.145:.18;
 if(engine&&prefs.music&&!prefs.mute){submix=engine.createGain();submix.connect(musicBus);const t=engine.currentTime+.025;
 phraseUntil=t+notes.length*interval+.35;
 notes.forEach((n,k)=>{const length=k===notes.length-1?.41:interval*.91;tone(submix,toHz(n),t+k*interval,length,wave==='sawtooth'?.045:.085,wave);if(k===0||k===notes.length-1)tone(submix,toHz(n-12),t+k*interval,length,.09,'triangle')})}
 timer=setTimeout(finish,matchMedia('(prefers-reduced-motion: reduce)').matches?1250:opening?1500:1800);
}
function miniReel(i,kind,done,caption){reset();show('<div class="miniStage"></div>');arcadeReel(game.querySelector('.miniStage'),i+4,kind,done,caption)}
function startMini(i){miniReel(i,'intro',()=>[pulse,echoStart,()=>binary(0)][i]())}
modal.addEventListener('close',()=>stopReel());
