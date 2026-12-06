const detours=['Exibir um valor fixo','Ignorar a tarefa observada','Enviar uma proposta genérica','Publicar sem verificar','Ignorar os dados do teste','Arquivar o contato antes do retorno'];
const clues=[
 ['Descubra primeiro qual foi o número informado.','Com o valor em mãos, aplique a operação que dá o dobro.','Agora a pessoa precisa ver o que você calculou.'],
 ['Antes de observar, decida o que a pessoa deve tentar fazer.','Acompanhe como uma pessoa executa a tarefa definida.','Use o que observou para melhorar a tela.'],
 ['Descubra o que levou o cliente a procurar ajuda.','Relacione a solução à necessidade que você ouviu.','Defina com o cliente como a conversa vai continuar.'],
 ['Crie as condições em que a falha aparece.','Altere a regra que provocou o defeito.','Repita o cenário original e confira o comportamento.'],
 ['Declare o que você espera descobrir.','Coloque a previsão à prova.','Compare o que aconteceu com o que você esperava.'],
 ['Guarde os dados de quem iniciou a conversa.','Investigue o que a pessoa está tentando resolver.','Combine quando vocês vão conversar de novo.']
];
let challenge;
function challengeView(html){quizView(html);modal.classList.add('immersive');}
function challengeMenu(i){
 challenge=null;
 challengeView('<section class="challengeSelect"><div class="chTop"><button aria-label="Voltar às missões" onclick="phoenixMenu('+i+')">‹</button><b>FOCUS GAMES</b><button aria-label="Configurações de áudio" onclick="openAudio()">♫</button></div><div class="chMenu"><small>DESAFIO &nbsp;/&nbsp; '+tracks[i][1]+'</small><h2>Selecione o modo</h2><div class="chCards">'+[['Aprendizagem','Pratique as três etapas com pistas.','Começar prática','guides'],['Modo arcade','Complete a sequência em uma tentativa.','Jogar arcade','console']].map(([title,desc,action,img],k)=>'<button class="chCard chCard'+k+'" onclick="startChallenge('+i+','+k+')"><span class="chArt"><img alt="" src="'+img+'.png"></span><span class="chCopy"><strong>'+title+'</strong><span>'+desc+'</span><b>'+action+' ›</b></span></button>').join('')+'</div></div></section>');
}
function startChallenge(track,arcade){
 challenge={track,arcade,step:1,used:new Set(),order:shuffle([1,2,3,4]),mistakes:new Set(),hint:false};renderChallenge();
}
function renderChallenge(){
 const {track,arcade,step,order,used,mistakes,hint}=challenge,q=tracks[track][5];
 challengeView('<section class="challengePlay"><div class="chShell"><div class="chTop"><button aria-label="Voltar aos modos" onclick="challengeMenu('+track+')">‹</button><progress aria-label="Etapas concluídas" max="3" value="'+(step-1)+'"></progress><b>'+step+' / 3</b><button aria-label="Configurações de áudio" onclick="openAudio()">♫</button></div><div class="chTools"><span>'+ (arcade?'MODO ARCADE':'APRENDIZAGEM')+'</span>'+(!arcade?'<button onclick="revealHint()" '+(hint?'disabled':'')+'>✧ &nbsp; Pista</button>':'')+'</div><div class="chCenter"><img src="'+(arcade?'console':'guides')+'.png" alt=""><small>'+tracks[track][1]+'</small><h2>'+q[0]+'</h2><p>'+['','Qual é a primeira ação?','O que vem em seguida?','Qual ação conclui o desafio?'][step]+'</p></div><div class="chOptions">'+order.map(n=>'<button '+(used.has(n)||mistakes.has(n)?'disabled':'')+' onclick="chooseChallenge('+n+')">'+(used.has(n)?'✓ &nbsp; ':'')+(n===4?detours[track]:q[n])+'</button>').join('')+'</div><p id="chMessage" role="status">'+(hint?clues[track][step-1]:'')+'</p></div></section>');
}
function revealHint(){challenge.hint=true;renderChallenge()}
function chooseChallenge(n){
 const c=challenge;if(!c||c.used.has(n)||c.mistakes.has(n))return;
 if(n!==c.step){jingle(false);if(c.arcade){recordGame('challenge-'+c.track,c.step-1);challengeView('<section class="challengePlay"><div class="chResult"><img alt="" src="console.png"><small>MODO ARCADE</small><h2>Tentativa encerrada</h2><p>Nesta etapa, a ação esperada era <b>'+tracks[c.track][5][c.step]+'</b>.</p>'+btn('Tentar novamente','startChallenge('+c.track+',1)','primary')+btn('Escolher modo','challengeMenu('+c.track+')','small')+'</div></section>');return}c.mistakes.add(n);c.hint=true;renderChallenge();chMessage.textContent='Tente outra ação. '+clues[c.track][c.step-1];return}
 jingle(true);c.used.add(n);c.step++;if(c.step<=3){c.mistakes.clear();c.hint=false;renderChallenge();chMessage.textContent='Etapa correta.';return}
 recordGame('challenge-'+c.track,3);const key=c.track+'-1',fresh=!state.wins[key];state.wins[key]=true;sync();page(screen);
 challengeView('<section class="challengePlay"><div class="chResult"><img alt="" src="'+(c.arcade?'console':'guides')+'.png"><small>3 / 3 ETAPAS</small><h2>Desafio concluído!</h2><p>'+(fresh?'Você ganhou 50 XP.':'Missão já registrada no seu progresso.')+'</p><ol>'+tracks[c.track][5].slice(1).map(s=>'<li>'+s+'</li>').join('')+'</ol>'+btn('Escolher modo','challengeMenu('+c.track+')','primary')+btn('Voltar à trilha','phoenixMenu('+c.track+')','small')+'</div></section>');
}
