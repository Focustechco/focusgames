const phoenixMark='<div class="firebird" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>';
function phoenixMenu(i){
 reset();const t=tracks[i];
 quizView('<div class="phoenixhome"><div class="arena welcome"><div class="arenaTop"><button onclick="modal.close()">‹ &nbsp; Trilhas</button><button onclick="openAudio()">♫ &nbsp; Áudio</button></div><div class="stageCenter">'+phoenixMark+'<div class="stageTag">FOCUS GAMES &nbsp; / &nbsp; Game '+(i+1)+'</div><h2>'+t[0]+'</h2></div></div><div class="paper"><div class="menuInner"><h3>Escolha sua missão</h3>'+[['AB','Quiz de cenários','6 questões de múltipla escolha','quiz('+i+')'],['123','Desafio','Escolha um modo para jogar','challengeMenu('+i+')']].map(([icon,label,desc,action],k)=>'<button class="modeTile mode'+k+'" onclick="'+action+'"><b>'+icon+'</b><span><strong>'+label+'</strong><small>'+desc+'</small></span><em>'+(state.wins[i+'-'+k]?'✓':'›')+'</em></button>').join('')+'</div></div></div>');modal.classList.add('immersive')
}
function elapsedQuiz(){return attempt.elapsed+(attempt.started===null?0:performance.now()-attempt.started)}
function updateTime(){const label=document.getElementById('quizTime');if(!label||!attempt)return;const n=Math.floor(elapsedQuiz()/1000);label.textContent=String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function holdQuiz(end=false){
 if(attempt.started!==null){attempt.elapsed=elapsedQuiz();attempt.started=null}
 document.getElementById('holdTitle').textContent=end?'Encerrar a partida?':'Partida pausada';
 document.getElementById('holdText').textContent=end?'O resultado desta tentativa será descartado.':'O cronômetro está parado. Continue quando quiser.';
 document.getElementById('quitRound').hidden=!end;if(!holdPanel.open)holdPanel.showModal();
}
function resumeQuiz(){holdPanel.close();attempt.started=performance.now();updateTime()}
function leaveQuiz(){holdPanel.close();reset();if(attempt.house)modal.close();else phoenixMenu(attempt.track)}
holdPanel.oncancel=e=>{e.preventDefault();resumeQuiz()};
modal.addEventListener('cancel',e=>{if(modal.classList.contains('playing')){e.preventDefault();holdQuiz(true)}});
