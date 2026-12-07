const millionPrizes=[1000,5000,10000,25000,50000,100000,250000,500000,1000000];
const millionLocks=new Set([2,5]);
const millionFormat=n=>n.toLocaleString('pt-BR');
let millionTopic=0,millionRound=null,millionClock,millionScoreMode='',millionBeat=0,millionMusicNext=0;
function millionSetMusic(mode){
 millionScoreMode=mode;millionBeat=0;millionMusicNext=0;
 if(engine&&prefs.music)mix();
}
function millionMusicActive(){return Boolean(millionScoreMode)}
function millionMusicTick(){
 // An original marquee theme that turns into a suspense pulse during play.
 const intro=millionScoreMode==='intro';
 const roots=intro?[48,53,45,55]:[45,45,48,43,45,50,48,43,40];
 const riff=intro?[0,4,7,12,7,4,9,7]:[0,7,12,4,7,12,9,7];
 const interval=intro?.125:millionScoreMode==='tension'?.089:millionScoreMode==='reveal'?.18:.126;
 if(millionMusicNext<engine.currentTime)millionMusicNext=engine.currentTime+.02;
 while(millionMusicNext<engine.currentTime+.15){
  const step=millionBeat%16,root=roots[Math.floor(millionBeat/16)%roots.length],t=millionMusicNext;
  if(step%4===0)tone(musicBus,toHz(root-12),t,.2,.15,'triangle');
  if(step===0||step===8)for(const n of [0,intro&&root!==45?4:3,7])tone(musicBus,toHz(root+n),t,.42,.035,'sine');
  if(step%2===0||step===11)tone(musicBus,toHz(root+12+riff[(step>>1)%8]),t,.12,.065,intro?'triangle':'square');
  if(step%4===2)tone(musicBus,toHz(root+24),t,.045,.035,'triangle');
  millionBeat++;millionMusicNext+=interval;
 }
}
function millionEntrance(subtitle){
 return '<div class="millionEntrance"><div class="millionSpotlights" aria-hidden="true"></div><div class="millionEntranceCopy"><h1 aria-label="Focus Million"><span>Focus</span> Million</h1><p>'+subtitle+'</p><button class="primary millionEnter" type="button">Começar o jogo</button><button class="millionEntranceSound" type="button" data-million-sound aria-pressed="false">♫ Trilha</button></div></div>';
}
function millionEnterDistrict(subtitle){
 main.innerHTML='<section class="district district--million">'+millionEntrance(subtitle)+'</section>';
 main.querySelector('.millionEnter').onclick=()=>millionStart(millionTopic);
 millionBindSound();
 unlock();millionSetMusic('intro');
}
function millionBindSound(){
 const buttons=document.querySelectorAll('[data-million-sound]');
 const sync=()=>{for(const button of buttons){
  const enabled=prefs.music&&!prefs.mute;
  button.setAttribute('aria-pressed',String(enabled));
  button.textContent=enabled?'♫ Trilha':'♫ Trilha pausada';
 }};
 for(const button of buttons)button.onclick=()=>{
  if(prefs.mute){prefs.mute=false;prefs.music=true}else prefs.music=!prefs.music;
  unlock();mix();saveAudio();soundUI();sync()
 };
 sync();
}
function millionFanfare(){
 if(!engine||prefs.mute||!prefs.music)return;
 [57,60,64,69,76].forEach((note,i)=>tone(musicBus,toHz(note),engine.currentTime+.025+i*.065,i===4?.42:.17,.13,'triangle'));
}
function millionDeck(topic){
 const bank=millionTopics[topic][3];
 return [0,4,8].flatMap(offset=>atlasShuffle(bank.slice(offset,offset+4)).slice(0,3)).map(([question,right,...tail])=>({question,right,options:atlasShuffle([right,...tail.slice(0,3)]),explanation:tail[3]}))
}
function millionStart(topic){
 clearInterval(millionClock);
 const dlg=document.getElementById('millionDialog'),themes=dlg.querySelector('.millionThemes'),select=themes.querySelector('select');
 if(!select.options.length){
  for(const [type,label] of [['geral','Conhecimentos gerais'],['tech','Tecnologia']]){
   const group=document.createElement('optgroup');group.label=label;
   millionTopics.forEach(([name,category],index)=>{if(category===type)group.append(new Option(name,index))});
   select.append(group)
  }
 }
 millionTopic=topic;select.value=topic;themes.open=false;
 themes.querySelector('form').onsubmit=e=>{e.preventDefault();millionStart(Number(select.value))};
 millionBindSound();
 function exit(){
  if(themes.open){themes.open=false;themes.querySelector('summary').focus();return}
  if(millionRound?.active)millionQuitPanel();
  else if(!millionRound?.pending)dlg.close();
 }
 dlg.querySelector('[data-million-exit]').onclick=exit;
 dlg.onclose=millionClose;
 dlg.oncancel=e=>{e.preventDefault();exit()};
 unlock();
 millionRound={topic,deck:millionDeck(topic),index:0,active:false,selected:null,guarantee:0,points:0,helps:new Set()};
 if(!dlg.open)dlg.showModal();
 millionSetMusic('play');
 millionFanfare();
 millionQuestion();
}
function millionClose(){
 clearInterval(millionClock);millionRound=null;millionSetMusic(screen==='Focus Million'?'intro':'');
 if(screen==='Focus Million')main.querySelector('.millionEnter')?.focus();
}
const millionTimeLabel=seconds=>String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
function millionStepTime(index){return [45,35,25][Math.floor(index/3)]}
function millionQuestion(){
 const run=millionRound,q=run.deck[run.index],root=document.getElementById('millionBoard'), time=millionStepTime(run.index);
 root.dataset.scene='playing';run.active=true;run.selected=null;run.deadline=Date.now()+time*1000;
 const heading=millionTopics[run.topic][0];
 root.innerHTML='<div class="millionStage"><div class="millionHud"><span>'+heading+'</span><b>Pergunta '+(run.index+1)+' de 9</b><span class="millionTime" aria-label="Tempo restante">'+millionTimeLabel(time)+'</span></div><progress class="millionTimeBar" max="'+time+'" value="'+time+'" aria-label="Tempo restante"></progress><div class="millionQuestion"><small>VALE '+millionFormat(millionPrizes[run.index])+' PONTOS</small><h3 tabindex="-1"></h3></div><div class="millionChoices"></div><div class="millionControls"><button class="primary" data-confirm disabled>Confirmar resposta</button><button data-quit>Parar e levar '+millionFormat(run.points)+'</button></div><div class="millionTools"><button data-help="half">50/50</button><button data-help="hint">Dica</button><button data-help="time">+15 segundos</button></div><div class="millionNotice" role="status"></div></div><aside class="millionLadder"><h3>Escada de prêmios</h3><ol></ol><p class="millionSecured"></p></aside>';
 root.closest('dialog').scrollTop=0;
 const title=root.querySelector('.millionQuestion h3');title.textContent=q.question;title.focus({preventScroll:true});
 const choices=root.querySelector('.millionChoices'),confirm=root.querySelector('[data-confirm]');
 q.options.forEach((answer,i)=>{
  const b=document.createElement('button');b.type='button';b.dataset.answer=i;b.setAttribute('aria-pressed','false');b.innerHTML='<span>'+('ABCD'[i])+'</span><strong></strong>';b.querySelector('strong').textContent=answer;
  b.onclick=()=>{if(!millionInTime(run))return;run.selected=i;for(const sibling of choices.children)sibling.setAttribute('aria-pressed',String(sibling===b));confirm.disabled=false};choices.append(b)
 });
 confirm.onclick=()=>{if(run.selected!==null&&millionInTime(run))millionResolve(q.options[run.selected]===q.right?'correct':'wrong')};
 root.querySelector('[data-quit]').onclick=millionQuitPanel;
 root.querySelectorAll('[data-help]').forEach(b=>{b.disabled=run.helps.has(b.dataset.help);b.onclick=()=>millionHelp(b.dataset.help)});
 millionRenderLadder(run,root);
 const clock=root.querySelector('.millionTime'),bar=root.querySelector('.millionTimeBar');
 clearInterval(millionClock);millionClock=setInterval(()=>{
  const left=Math.max(0,Math.ceil((run.deadline-Date.now())/1000));clock.textContent=millionTimeLabel(left);clock.classList.toggle('urgent',left<=8);bar.value=left;
  if(left<=0)millionResolve('timeout');else if(left<=8&&millionScoreMode==='play')millionSetMusic('tension');else if(left>8&&millionScoreMode==='tension')millionSetMusic('play')
 },160)
}
function millionRenderLadder(run,root){
 root.querySelector('.millionLadder ol').innerHTML=millionPrizes.map((prize,i)=>{
  const current=i===run.index,won=prize<=run.points,safe=millionLocks.has(i);
  const status=current&&!won?(run.active?'Em jogo':'Encerrado'):won?'Conquistado':safe?'Garantido':i===8?'Final':'';
  return '<li class="'+(current?'active ':'')+(won?'won ':'')+(safe?'locked ':'')+(i===8?'jackpot':'')+'"'+(current?' aria-current="step"':'')+'><span aria-label="Pergunta '+(i+1)+'">'+(i+1)+'</span><b>'+millionFormat(prize)+'</b><small>'+status+'</small></li>'
 }).reverse().join('');
 root.querySelector('.millionSecured').textContent='Prêmio garantido · '+millionFormat(run.guarantee)+' pts';
}
function millionInTime(run){
 if(!run?.active)return false;
 if(Date.now()<run.deadline)return true;
 millionResolve('timeout');return false
}
function millionHelp(key){
 const run=millionRound;if(!millionInTime(run)||run.helps.has(key))return;
 const root=document.getElementById('millionBoard'),q=run.deck[run.index],note=root.querySelector('.millionNotice');
 run.helps.add(key);root.querySelector('[data-help='+key+']').disabled=true;
 if(key==='half'){
  const removed=atlasShuffle(q.options.map((answer,i)=>answer===q.right?-1:i).filter(i=>i>=0)).slice(0,2);
  removed.forEach(i=>{const b=root.querySelector('[data-answer="'+i+'"]');b.disabled=true;b.setAttribute('aria-pressed','false');b.classList.add('eliminated')});
  if(removed.includes(run.selected)){run.selected=null;root.querySelector('[data-confirm]').disabled=true}
  note.textContent='Duas alternativas incorretas foram eliminadas.';
 }else if(key==='time'){
  run.deadline+=15000;root.querySelector('progress').max+=15;note.textContent='Você ganhou mais 15 segundos.';
 }else{
  const first=q.right.trim()[0],words=q.right.trim().split(/\s+/).length;
  note.textContent='Dica: a resposta começa com '+first.toUpperCase()+' e tem '+words+(words===1?' palavra ou número.':' palavras.');
 }
 beep(680)
}
function millionQuitPanel(){
 const run=millionRound;if(!millionInTime(run))return;
 const note=document.querySelector('#millionBoard .millionNotice');
 note.innerHTML='<p>Encerrar a partida e levar '+millionFormat(run.points)+' pontos? O cronômetro continua correndo.</p><button data-finish>Encerrar partida</button> <button data-cancel>Continuar jogando</button>';
 note.querySelector('[data-finish]').onclick=()=>{if(millionInTime(run))millionResolve('quit')};
 note.querySelector('[data-cancel]').onclick=()=>{note.replaceChildren();document.querySelector('#millionBoard [data-quit]').focus()};
 note.querySelector('button').focus()
}
function millionResolve(outcome){
 const run=millionRound;if(!run?.active)return;
 run.active=false;run.pending=true;clearInterval(millionClock);
 const q=run.deck[run.index],root=document.getElementById('millionBoard'),ok=outcome==='correct';
 if(ok){run.points=millionPrizes[run.index];if(millionLocks.has(run.index))run.guarantee=run.points}
 millionRenderLadder(run,root);
 const finished=!ok||run.index===8,score=ok||outcome==='quit'?run.points:run.guarantee;
 if(finished)recordGame('million-'+run.topic,score);
 millionSetMusic('reveal');
 root.querySelectorAll('button').forEach(b=>b.disabled=true);
 root.querySelectorAll('[data-answer]').forEach((b,i)=>{if(q.options[i]===q.right)b.classList.add('correct');else if(i===run.selected&&outcome==='wrong')b.classList.add('wrong')});
 const note=root.querySelector('.millionNotice');
 note.replaceChildren();const headline=document.createElement('strong'),detail=document.createElement('p'),next=document.createElement('button');
 headline.textContent=({correct:'Resposta certa!',wrong:'Resposta incorreta',timeout:'O tempo acabou',quit:'Você encerrou a partida'})[outcome];detail.textContent='Resposta: '+q.right+'. '+q.explanation;
 next.className='primary';next.textContent=finished?'Ver resultado':'Próxima pergunta';next.onclick=()=>{run.pending=false;if(finished)millionResult(score,outcome);else{run.index++;millionSetMusic('play');millionQuestion()}};
 note.append(headline,detail,next);next.focus();
 if(outcome!=='quit')jingle(ok);
}
function millionResult(score,outcome){
 const run=millionRound,root=document.getElementById('millionBoard'),winner=score===millionPrizes.at(-1);
 root.dataset.scene=winner?'winner':'result';
 root.innerHTML='<section class="millionResult"><p>'+millionTopics[run.topic][0]+'</p><h3 tabindex="-1">'+(winner?'Você chegou ao milhão!':outcome==='quit'?'Prêmio resgatado':'Fim da partida')+'</h3><strong>'+millionFormat(score)+' pontos</strong><p>Seu melhor resultado por tema entra no ranking quando você tem perfil.</p><div class="millionControls"><button class="primary" data-replay>Jogar novamente</button><button data-topics>Escolher outro tema</button></div></section>';
 root.querySelector('[data-replay]').onclick=()=>millionStart(run.topic);root.querySelector('[data-topics]').onclick=()=>{const themes=document.querySelector('.millionThemes');themes.open=true;themes.querySelector('select').focus()};root.querySelector('h3').focus()
}
