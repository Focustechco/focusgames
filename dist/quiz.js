let attempt;
function quiz(track){
 attempt={track,index:0,score:0,answers:[]};renderCase();
}
function quizBanner(i){return '<div class="quizbanner" style="--poster:url(sector'+i+'.png)"><div class="category">QUIZ DE CENÁRIOS</div><strong>'+tracks[i][0]+'</strong></div>'}
function quizView(html){show(html);modal.classList.add('quizmode');modal.scrollTop=0}
function renderCase(){
 const {track,index}=attempt,q=cases[track][index],total=cases[track].length;
 quizView(quizBanner(track)+'<div class="quizbody"><div class="quizstats"><b>QUESTÃO '+String(index+1).padStart(2,'0')+' / '+total+'</b><span>'+attempt.score+' acertos</span></div><div class="segments" aria-hidden="true">'+cases[track].map((_,k)=>'<i class="'+(k<index?'done':k===index?'current':'')+'"></i>').join('')+'</div><div class="scenario"><span>CENÁRIO</span><p>'+q[0]+'</p></div><h2 tabindex="-1" id="prompt">'+q[1]+'</h2><div class="options">'+shuffle([2,3,4]).map((v,j)=>'<button class="option" data-answer="'+v+'" onclick="selectOption(this)"><span>'+String.fromCharCode(65+j)+'</span>'+q[v]+'</button>').join('')+'</div><div id="explanation" aria-live="polite"></div></div>');document.getElementById('prompt').focus({preventScroll:true})
}
function selectOption(button){
 const {track,index,answers}=attempt;if(answers.length>index)return;
 const choice=Number(button.dataset.answer),correct=choice===2,q=cases[track][index];answers.push(choice);attempt.score+=Number(correct);jingle(correct);
 for(const option of game.querySelectorAll('.option')){option.disabled=true;if(option.dataset.answer==='2')option.classList.add('right');else if(option===button)option.classList.add('wrong')}
 game.querySelector('.quizstats span').textContent=attempt.score+' acertos';
 explanation.innerHTML='<div class="rationale '+(correct?'yes':'no')+'"><strong>'+(correct?'✓ Resposta correta':'Confira a resposta')+'</strong>'+(!correct?'<p><b>Resposta correta:</b> '+q[2]+'.</p>':'')+'<p>'+q[5]+'</p></div>'+btn(index+1===cases[track].length?'Ver meu resultado':'Próxima questão','nextCase()','primary');
 explanation.scrollIntoView({block:'nearest'});
}
function nextCase(){if(++attempt.index<cases[attempt.track].length)renderCase();else quizResult()}
function quizResult(){
 const {track,score,answers}=attempt,qs=cases[track],required=Math.ceil(qs.length*2/3),passed=score>=required,key=track+'-0',fresh=passed&&!state.wins[key];
 if(passed){state.wins[key]=true;sync();page(screen)}
 quizView(quizBanner(track)+'<div class="quizbody"><div class="category">RESULTADO DA MISSÃO</div><h2>'+score+' de '+qs.length+' acertos</h2><p>'+(fresh?'Missão concluída! Você ganhou 50 XP.':passed?'Missão concluída. Os 50 XP já estão no seu progresso.':'Você precisa de '+required+' acertos para concluir. Revise os cenários e tente novamente.')+'</p><details><summary>Revisar minhas respostas</summary>'+qs.map((q,k)=>'<article><b>'+ (k+1)+'. '+q[1]+'</b><p>Sua resposta: '+q[answers[k]]+'</p>'+(answers[k]===2?'':'<p>Resposta correta: '+q[2]+'</p>')+'<p>'+q[5]+'</p></article>').join('')+'</details><div class="actions">'+btn('Continuar','modal.close()','primary')+btn('Jogar novamente','quiz('+track+')','small')+'</div></div>');
}
