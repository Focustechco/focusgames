let attempt;
function quiz(track){
 reset();attempt={track,index:0,score:0,answers:[],elapsed:0,started:performance.now()};renderCase();clock=setInterval(updateTime,250);
}
function quizAcademy(house){
 reset();attempt={house,index:0,score:0,answers:[],elapsed:0,started:performance.now()};
 renderCase();clock=setInterval(updateTime,250);
}
function quizBanner(i){return '<div class="quizbanner" style="--poster:url(neon/track'+i+'.webp)"><div class="category">QUIZ DE CENÁRIOS</div><strong>'+tracks[i][0]+'</strong></div>'}
function quizView(html){show(html);modal.classList.add('quizmode');modal.scrollTop=0}
function renderCase(){
 const {track,index,house}=attempt,q=house?.question??cases[track][index],total=house?1:cases[track].length;
 const label=house?.label??tracks[track][1];
 quizView('<div class="arena"><div class="arenaTop"><button onclick="holdQuiz()">Ⅱ &nbsp; Pausar</button><div><button onclick="openAudio()">♫ &nbsp; Áudio</button> <button onclick="holdQuiz(true)">Encerrar</button></div></div><div class="stageCenter">'+phoenixMark+'<div class="stageTag">FOCUS QUIZ &nbsp; / &nbsp; '+label+'</div><p>'+q[0]+'</p><h2 id="prompt" tabindex="-1">'+q[1]+'</h2></div><div class="scoreStrip"><b id="roundScore">'+attempt.score+' pts</b><span>Questão '+(index+1)+' / '+total+'</span><time id="quizTime" aria-label="Tempo de partida">00:00</time></div></div><div class="paper"><div class="answersInner"><div class="options">'+shuffle([2,3,4,6]).map((v,j)=>'<button class="option" data-answer="'+v+'" onclick="selectOption(this)"><span>'+String.fromCharCode(65+j)+'</span>'+q[v]+'</button>').join('')+'</div><div id="explanation" aria-live="polite"></div></div></div>');modal.classList.add('immersive','playing');updateTime();document.getElementById('prompt').focus({preventScroll:true})
}
function selectOption(button){
 const {track,index,answers,house}=attempt;if(answers.length>index)return;
 const choice=Number(button.dataset.answer),correct=choice===2,q=house?.question??cases[track][index];answers.push(choice);attempt.score+=Number(correct);jingle(correct);
 for(const option of game.querySelectorAll('.option')){option.disabled=true;if(option.dataset.answer==='2')option.classList.add('right');else if(option===button)option.classList.add('wrong')}
 roundScore.textContent=attempt.score+' pts';
 explanation.innerHTML='<div class="rationale '+(correct?'yes':'no')+'"><strong>'+(correct?'✓ Resposta correta':'Confira a resposta')+'</strong>'+(!correct?'<p><b>Resposta correta:</b> '+q[2]+'.</p>':'')+(q[5]===q[2]+'.'&&!correct?'':'<p>'+q[5]+'</p>')+'</div>'+btn(house?'Voltar à trilha':index+1===cases[track].length?'Ver meu resultado':'Próxima questão','nextCase()','primary');
 explanation.scrollIntoView({block:'nearest'});
}
function nextCase(){
 if(attempt.house){const {house}=attempt;modal.close();house.complete();return}
 if(++attempt.index<cases[attempt.track].length)renderCase();else quizResult()}
function quizResult(){
 recordGame('quiz-'+attempt.track,attempt.score);
 reset();
 const {track,score,answers}=attempt,qs=cases[track],required=Math.ceil(qs.length*2/3),passed=score>=required,key=track+'-0',fresh=passed&&!state.wins[key];
 if(passed){state.wins[key]=true;sync();page(screen)}
 quizView(quizBanner(track)+'<div class="quizbody"><div class="category">RESULTADO DA MISSÃO</div><h2>'+score+' de '+qs.length+' acertos</h2><p>'+(fresh?'Missão concluída! Você ganhou 50 XP.':passed?'Missão concluída. Os 50 XP já estão no seu progresso.':'Você precisa de '+required+' acertos para concluir. Revise os cenários e tente novamente.')+'</p><details><summary>Revisar minhas respostas</summary>'+qs.map((q,k)=>'<article><b>'+ (k+1)+'. '+q[1]+'</b><p>Sua resposta: '+q[answers[k]]+'</p>'+(answers[k]===2?'':'<p>Resposta correta: '+q[2]+'</p>')+'<p>'+q[5]+'</p></article>').join('')+'</details><div class="actions">'+btn('Continuar','modal.close()','primary')+btn('Jogar novamente','quiz('+track+')','small')+'</div></div>');
}
