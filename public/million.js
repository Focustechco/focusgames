const millionPrizes=[1000,5000,10000,25000,50000,100000,250000,500000,1000000];
const millionLocks=new Set([2,5]);
const millionFormat=n=>n.toLocaleString('pt-BR');
let millionRound=null,millionClock,millionScoreMode='',millionBeat=0,millionMusicNext=0;
function millionSetMusic(mode){
 millionScoreMode=mode;millionBeat=0;millionMusicNext=0;
 if(engine&&prefs.music)mix();
}
function millionMusicActive(){return Boolean(millionScoreMode)}
function millionMusicTick(){
 // An original nine-bar sequence using the same mixer as the arcade radio.
 const roots=[45,45,48,43,45,50,48,43,40], riffs=[0,7,12,4,7,12,9,7];
 const interval=millionScoreMode==='tension'?.107:.137;
 if(millionMusicNext<engine.currentTime)millionMusicNext=engine.currentTime+.02;
 while(millionMusicNext<engine.currentTime+.15){
  const step=millionBeat%16,root=roots[Math.floor(millionBeat/16)%roots.length],t=millionMusicNext;
  if(step%4===0)tone(musicBus,toHz(root-12),t,.17,.13,'triangle');
  if(step%2===0||step===11)tone(musicBus,toHz(root+12+riffs[(step>>1)%8]),t,.12,.065,'square');
  if(step%4===2)tone(musicBus,toHz(root+24),t,.045,.035,'triangle');
  millionBeat++;millionMusicNext+=interval;
 }
}
function millionPage(){
 const cards=group=>millionTopics.flatMap(([title,type,icon],i)=>type===group?['<button class="millionTheme" data-topic="'+i+'"><span aria-hidden="true">'+icon+'</span><strong>'+title+'</strong></button>']:[]).join('');
 main.innerHTML='<section class="millionLobby"><div class="millionBanner"><div><p>PALCO DO QUIZ</p><h1>FOCUS <em>MILLION</em></h1><p>Encare nove perguntas contra o relógio e suba até 1 milhão de pontos.</p></div><button class="millionAudio" aria-label="Abrir configurações de áudio">♫</button></div><h2>Conhecimentos gerais</h2><div class="millionThemes">'+cards('geral')+'</div><h2>Tecnologia</h2><div class="millionThemes">'+cards('tech')+'</div><details><summary>Como jogar</summary><p>Escolha uma alternativa e confirme antes de o tempo acabar. As perguntas ficam mais difíceis conforme você sobe. A terceira e a sexta garantem 10.000 e 100.000 pontos. Se errar ou o tempo acabar, você leva o último prêmio garantido. Se encerrar voluntariamente, leva o valor atual.</p><p>Use 50/50, dica ou 15 segundos extras. Cada ajuda está disponível uma vez por partida.</p></details></section>';
 main.querySelector('.millionAudio').onclick=openAudio;
 main.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>millionStart(Number(b.dataset.topic)));
}
function millionDeck(topic){
 const bank=millionTopics[topic][3];
 return [0,4,8].flatMap(offset=>atlasShuffle(bank.slice(offset,offset+4)).slice(0,3)).map(([question,right,...tail])=>({question,right,options:atlasShuffle([right,...tail.slice(0,3)]),explanation:tail[3]}))
}
function millionStart(topic){
 unlock();
 const dlg=document.getElementById('millionDialog');
 millionRound={topic,deck:millionDeck(topic),index:0,active:false,selected:null,guarantee:0,points:0,helps:new Set()};
 if(!dlg.open)dlg.showModal();
 millionSetMusic('play');
 dlg.onclose=millionClose;
 dlg.oncancel=e=>{e.preventDefault();if(millionRound?.active)millionQuitPanel();else if(!millionRound?.pending)dlg.close()};
 millionQuestion();
}
function millionClose(){
 clearInterval(millionClock);millionRound=null;millionSetMusic('');
}
function millionStepTime(index){return [45,35,25][Math.floor(index/3)]}
function millionQuestion(){
 const run=millionRound,q=run.deck[run.index],root=document.getElementById('millionBoard'), time=millionStepTime(run.index);
 run.active=true;run.selected=null;run.deadline=Date.now()+time*1000;
 const heading=millionTopics[run.topic][0];
 root.innerHTML='<div class="millionStage"><div class="millionHud"><span>'+heading+'</span><b>'+(run.index+1)+' / 9</b><span class="millionTime" aria-label="Tempo restante">'+time+' s</span></div><progress class="millionTimeBar" max="'+time+'" value="'+time+'" aria-label="Tempo restante"></progress><div class="millionQuestion"><small>VALE '+millionFormat(millionPrizes[run.index])+' PONTOS</small><h3 tabindex="-1"></h3></div><div class="millionChoices"></div><div class="millionControls"><button class="primary" data-confirm disabled>Confirmar resposta</button><button data-quit>Parar e levar '+millionFormat(run.points)+'</button></div><div class="millionTools"><button data-help="half">50/50</button><button data-help="hint">Dica</button><button data-help="time">+15 segundos</button></div><div class="millionNotice" role="status"></div></div><aside class="millionLadder"><h3>Escada de prêmios</h3><ol></ol><p>Seguro · '+millionFormat(run.guarantee)+' pts</p></aside>';
 const title=root.querySelector('.millionQuestion h3');title.textContent=q.question;title.focus({preventScroll:true});
 const choices=root.querySelector('.millionChoices'),confirm=root.querySelector('[data-confirm]');
 q.options.forEach((answer,i)=>{
  const b=document.createElement('button');b.type='button';b.dataset.answer=i;b.setAttribute('aria-pressed','false');b.innerHTML='<span>'+('ABCD'[i])+'</span><strong></strong>';b.querySelector('strong').textContent=answer;
  b.onclick=()=>{if(!millionInTime(run))return;run.selected=i;for(const sibling of choices.children)sibling.setAttribute('aria-pressed',String(sibling===b));confirm.disabled=false};choices.append(b)
 });
 confirm.onclick=()=>{if(run.selected!==null&&millionInTime(run))millionResolve(q.options[run.selected]===q.right?'correct':'wrong')};
 root.querySelector('[data-quit]').onclick=millionQuitPanel;
 root.querySelectorAll('[data-help]').forEach(b=>{b.disabled=run.helps.has(b.dataset.help);b.onclick=()=>millionHelp(b.dataset.help)});
 root.querySelector('ol').innerHTML=millionPrizes.map((prize,i)=>'<li class="'+(i===run.index?'active':'')+(millionLocks.has(i)?' locked':'')+'" '+(i===run.index?'aria-current="step"':'')+'><span>'+(i+1)+'</span><b>'+millionFormat(prize)+'</b>'+(millionLocks.has(i)?'<small>Seguro</small>':'')+'</li>').reverse().join('');
 const clock=root.querySelector('.millionTime'),bar=root.querySelector('.millionTimeBar');
 clearInterval(millionClock);millionClock=setInterval(()=>{
  const left=Math.max(0,Math.ceil((run.deadline-Date.now())/1000));clock.textContent=left+' s';clock.classList.toggle('urgent',left<=8);bar.value=left;
  if(left<=0)millionResolve('timeout');else if(left<=8&&millionScoreMode==='play')millionSetMusic('tension')
 },160)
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
 const finished=!ok||run.index===8,score=ok||outcome==='quit'?run.points:run.guarantee;
 if(finished){millionSetMusic('');recordGame('million-'+run.topic,score)}
 else millionSetMusic('play');
 root.querySelectorAll('button').forEach(b=>b.disabled=true);
 root.querySelectorAll('[data-answer]').forEach((b,i)=>{if(q.options[i]===q.right)b.classList.add('correct');else if(i===run.selected&&outcome==='wrong')b.classList.add('wrong')});
 const note=root.querySelector('.millionNotice');
 note.replaceChildren();const headline=document.createElement('strong'),detail=document.createElement('p'),next=document.createElement('button');
 headline.textContent=({correct:'Resposta certa!',wrong:'Resposta incorreta',timeout:'O tempo acabou',quit:'Você encerrou a partida'})[outcome];detail.textContent='Resposta: '+q.right+'. '+q.explanation;
 next.className='primary';next.textContent=finished?'Ver resultado':'Próxima pergunta';next.onclick=()=>{run.pending=false;if(finished)millionResult(score,outcome);else{run.index++;millionQuestion()}};
 note.append(headline,detail,next);next.focus();
 if(outcome!=='quit')jingle(ok);
}
function millionResult(score,outcome){
 const run=millionRound,root=document.getElementById('millionBoard'),winner=score===millionPrizes.at(-1);
 root.innerHTML='<section class="millionResult"><p>'+millionTopics[run.topic][0]+'</p><h3 tabindex="-1">'+(winner?'Você chegou ao milhão!':outcome==='quit'?'Prêmio resgatado':'Fim da partida')+'</h3><strong>'+millionFormat(score)+' pontos</strong><p>Seu melhor resultado por tema entra no ranking quando você tem perfil.</p><div class="millionControls"><button class="primary" data-replay>Jogar novamente</button><button data-topics>Escolher outro tema</button></div></section>';
 root.querySelector('[data-replay]').onclick=()=>millionStart(run.topic);root.querySelector('[data-topics]').onclick=()=>document.getElementById('millionDialog').close();root.querySelector('h3').focus()
}
