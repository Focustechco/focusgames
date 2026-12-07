const casinoGames=[
 ['Blackjack','♠ A','Chegue a 21 sem estourar.'],
 ['Roleta','◎','Escolha número, cor ou paridade e gire a roda.'],
 ['Maior ou Menor','9 ♦','Preveja a próxima carta. Em caso de empate, a ficha volta.'],
 ['Pôquer de Cinco Cartas','♣ K','Escolha quais cartas segurar e complete sua mão.'],
 ['Dados de Sete','⚄ ⚁','Acerte se a soma dos dados fica abaixo, acima ou em sete.']
];
const casinoWheel=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const casinoReds=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
const casinoSuits=['♠','♥','♣','♦'];
const casinoNumber=new Intl.NumberFormat('pt-BR');
const casinoCurrency=n=>casinoNumber.format(n);
const casinoNames=['','Ás','2','3','4','5','6','7','8','9','10','Valete','Dama','Rei'];
const casinoColor=n=>n===0?'green':casinoReds.has(n)?'red':'black';
const casinoStakes=[10,20,50,100];
const casinoRanks=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const casinoSuitNames={'♠':'espadas','♥':'copas','♣':'paus','♦':'ouros'};
const casinoDicePips=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
let casinoSession=null,casinoTimeout=null;
let casinoChips=1000;
try{
 const saved=localStorage.getItem('focus-casino-chips');
 if(saved!==null&&Number.isSafeInteger(Number(saved))&&Number(saved)>=0)casinoChips=Number(saved)
}catch{}
function casinoSave(value){
 casinoChips=Math.min(Number.MAX_SAFE_INTEGER,value);
 try{localStorage.setItem('focus-casino-chips',String(casinoChips))}catch{}
 for(const label of document.querySelectorAll('[data-casino-balance]'))label.textContent=casinoCurrency(casinoChips)+' fichas';
}
function casinoPack(){
 return atlasShuffle(casinoSuits.flatMap(suit=>Array.from({length:13},(_,i)=>({rank:i+1,suit}))))
}
function casinoTotal(hand){
 let value=0,aces=0;
 for(const c of hand){value+=Math.min(10,c.rank);if(c.rank===1)aces++}
 return aces&&value+10<=21?value+10:value
}
function casinoPokerScore(hand){
 const values=hand.map(c=>c.rank===1?14:c.rank).sort((a,b)=>a-b);
 const flush=hand.every(c=>c.suit===hand[0].suit),unique=new Set(values);
 const straight=unique.size===5&&(values[4]-values[0]===4||values.join(',')==='2,3,4,5,14');
 const counts=[...unique].map(v=>[v,values.filter(n=>n===v).length]).sort((a,b)=>b[1]-a[1]||b[0]-a[0]);
 if(straight&&flush)return values[0]===10?['Sequência real',50]:['Sequência do mesmo naipe',25];
 if(counts[0][1]===4)return ['Quadra',15];
 if(counts[0][1]===3&&counts[1][1]===2)return ['Full house',8];
 if(flush)return ['Mesmo naipe',6];
 if(straight)return ['Sequência',4];
 if(counts[0][1]===3)return ['Trinca',3];
 if(counts[0][1]===2&&counts[1][1]===2)return ['Dois pares',2];
 if(counts[0][1]===2&&counts[0][0]>=11)return ['Par de valetes ou superior',1];
 return ['Sem combinação premiada',0]
}
function casinoRoulettePayout(wager,number,bet){
 if(bet.kind==='number')return bet.target===number?36*wager:0;
 if(!number)return 0;
 if(bet.kind==='red'||bet.kind==='black')return casinoColor(number)===bet.kind?2*wager:0;
 return number%2===Number(bet.kind==='odd')?2*wager:0
}
function casinoOpen(index){
 const dlg=document.getElementById('casinoDialog');
 casinoSession={index,wager:10,round:null,section:dlg.querySelector('.casinoBoard'),result:''};
 dlg.querySelector('h2').textContent=casinoGames[index][0];
 dlg.querySelector('.casinoExit').onclick=()=>casinoLeave();
 dlg.oncancel=e=>{e.preventDefault();casinoLeave()};
 dlg.onclose=()=>{clearTimeout(casinoTimeout);casinoSession=null;if(screen==='Cassino'){const refill=main.querySelector('[data-casino-refill]');if(refill)refill.hidden=casinoChips>=10}};
 if(!dlg.open)dlg.showModal();
 casinoSave(casinoChips);casinoDraw()
}
function casinoLeave(){
 if(!casinoSession)return;
 const {round,section}=casinoSession;
 if(!round||round.done){document.getElementById('casinoDialog').close();return}
 if(round.animating)return;
 const toolbar=section.querySelector('.casinoLeave');
 if(toolbar.childElementCount)return;
 toolbar.innerHTML='<p>Sair agora encerra esta rodada e consome as fichas colocadas na mesa.</p>';
 const leave=casinoButton('Sair da rodada',()=>document.getElementById('casinoDialog').close()),stay=casinoButton('Continuar na mesa',()=>{toolbar.replaceChildren();document.querySelector('.casinoExit').focus()});
 toolbar.append(leave,stay);stay.focus()
}
function casinoButton(label,action,style=''){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.className=style;b.onclick=action;return b
}
function casinoCards(hand,hidden=-1){
 return hand.map((c,i)=>{
  if(i===hidden)return '<span class="casinoCard reverse" role="img" aria-label="Carta virada"><span aria-hidden="true">♠</span></span>';
  const title=casinoNames[c.rank]+' de '+casinoSuitNames[c.suit],corner='<b>'+casinoRanks[c.rank]+'<i>'+c.suit+'</i></b>';
  const center=c.rank>10?'<em>'+casinoRanks[c.rank]+'</em>'+c.suit:c.suit;
  return '<span class="casinoCard '+('♥♦'.includes(c.suit)?'red':'')+'" role="img" aria-label="'+title+'"><span class="casinoFace" aria-hidden="true">'+corner+'<span>'+center+'</span>'+corner+'</span></span>'
 }).join('')
}
function casinoChip(value){
 return '<span class="casinoChip" aria-hidden="true">'+casinoCurrency(value)+'</span>'
}
function casinoDiceFace(value){
 return '<span class="casinoDie" role="img" aria-label="Dado: '+value+'">'+casinoDicePips[value].map(pip=>'<i style="--spot:'+(pip%3+1)+';--row:'+(Math.floor(pip/3)+1)+'"></i>').join('')+'</span>'
}
function casinoFinish(text,payout){
 const s=casinoSession,r=s.round;
 if(r.done)return;
 r.done=true;r.animating=false;s.result=text;missionCasinoRound(s.index);
 if(payout)casinoSave(casinoChips+payout);
 if(payout>r.wager)jingle(true);else if(payout<r.wager)jingle(false);else beep(420);
 casinoDraw('result')
}
function casinoStart(gameData){
 const s=casinoSession;
 if(s.round||s.wager>casinoChips)return false;
 unlock();casinoSave(casinoChips-s.wager);
 s.round={wager:s.wager,done:false,...gameData};s.motion='deal';beep(530);return true
}
function casinoDraw(focus){
 const s=casinoSession,dlg=s.section.closest('dialog');
 dlg.dataset.phase=s.round?'table':'setup';
 s.section.innerHTML='<p class="casinoGameHelp"></p><div class="casinoPlay"></div><div class="casinoControls"></div><div class="casinoResult" role="status" tabindex="-1"></div><div class="casinoLeave"></div>';
 const get=q=>s.section.querySelector(q),play=get('.casinoPlay'),actions=get('.casinoControls'),notice=get('.casinoResult');
 get('.casinoGameHelp').textContent=casinoGames[s.index][2];
 play.dataset.motion=s.motion||'';s.motion='';
 if(s.round){
  const pot=document.createElement('div');pot.className='casinoPot';
  pot.innerHTML=casinoChip(s.round.wager)+'<span>'+casinoCurrency(s.round.wager)+' fichas na mesa</span>';
  play.before(pot);
 }
 if(s.round?.done){notice.textContent=s.result;actions.append(casinoButton('Nova rodada',()=>{s.round=null;s.result='';casinoDraw('wager')},'primary'))}
 if(!s.round){
  const stake=document.createElement('fieldset');stake.className='casinoStakes';stake.innerHTML='<legend>Escolha as fichas da rodada</legend>';
  if(s.wager>casinoChips)s.wager=casinoStakes.filter(x=>x<=casinoChips).at(-1)||10;
  for(const value of casinoStakes){
   const b=casinoButton('',()=>{s.wager=value;casinoDraw('wager')},'casinoStake');
   b.innerHTML=casinoChip(value);b.setAttribute('aria-label',value+' fichas');
   b.dataset.stake=value;b.setAttribute('aria-pressed',String(s.wager===value));b.disabled=value>casinoChips;stake.append(b)
  }
  actions.append(stake)
 }
 if(!s.round&&casinoChips<10){
  notice.textContent='Você precisa de pelo menos 10 fichas para jogar.';
  const refill=casinoButton('Repor 1.000 fichas',()=>{casinoSave(1000);casinoDraw('wager')},'primary');
  actions.append(refill);if(focus)refill.focus();return
 }
 [casinoBlackjack,casinoRoulette,casinoHigher,casinoPoker,casinoDice][s.index](s,play,actions);
 if(focus==='result')notice.focus();
 if(focus==='wager')actions.querySelector('[aria-pressed=true]')?.focus();
 if(focus==='turn')actions.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
}
function casinoBlackjack(s,play,actions){
 const r=s.round;
 function stand(){
  const player=casinoTotal(r.hand);
  if(player>21)return casinoFinish('Você estourou com '+player+'.',0);
  while(casinoTotal(r.dealer)<17)r.dealer.push(r.deck.pop());
  const dealer=casinoTotal(r.dealer);
  if(dealer>21||player>dealer)return casinoFinish('Você venceu com '+player+' pontos.',2*r.wager);
  if(player===dealer)return casinoFinish('Empate em '+player+'. Suas fichas voltaram.',r.wager);
  casinoFinish('A banca venceu com '+dealer+' pontos.',0)
 }
 if(!r){
  play.innerHTML='<p class="casinoRules">A banca compra até 16 e para em 17. Blackjack natural paga 3:2. Dobrar dobra as fichas e permite uma última compra.</p>';
  actions.append(casinoButton('Dar as cartas',()=>{
   const deck=casinoPack(),hand=[deck.pop()],dealer=[deck.pop()];
   hand.push(deck.pop());dealer.push(deck.pop());
   if(!casinoStart({deck,hand,dealer}))return;
   const player=casinoTotal(hand),house=casinoTotal(dealer);
   if(player===21||house===21){const w=s.round.wager;casinoFinish(player===house?'Dois blackjacks. Empate.':player===21?'Blackjack natural!':'Blackjack da banca.',player===house?w:player===21?2.5*w:0);return}
   casinoDraw('turn')
  },'primary'));return
 }
 play.innerHTML='<div class="casinoHands"><section class="casinoSeat"><h3>Banca <b>'+(r.done?casinoTotal(r.dealer):casinoTotal([r.dealer[0]]))+'</b></h3><div class="casinoHand">'+casinoCards(r.dealer,r.done?-1:1)+'</div></section><section class="casinoSeat"><h3>Você <b>'+casinoTotal(r.hand)+'</b></h3><div class="casinoHand">'+casinoCards(r.hand)+'</div></section></div>';
 if(r.done)return;
 actions.append(casinoButton('Comprar',()=>{r.hand.push(r.deck.pop());if(casinoTotal(r.hand)>=21)stand();else{s.motion='hit';casinoDraw('turn')}},'primary'),casinoButton('Parar',stand));
 const double=casinoButton('Dobrar',()=>{casinoSave(casinoChips-r.wager);r.wager*=2;r.hand.push(r.deck.pop());stand()});
 double.disabled=r.hand.length!==2||casinoChips<r.wager;actions.append(double)
}
function casinoRoulette(s,play,actions){
 const drawings=casinoWheel.map((n,i)=>'<span class="'+casinoColor(n)+'" style="--rotation:'+i*360/casinoWheel.length+'deg">'+n+'</span>').join('');
 play.innerHTML='<div class="casinoWheelPointer" aria-hidden="true"></div><div class="casinoWheel" aria-label="Roleta europeia de 0 a 36">'+drawings+'<b aria-hidden="true"><i></i></b></div>';
 const wheel=play.querySelector('.casinoWheel'),r=s.round;
 const colors={red:'#a52e38',black:'#201b26',green:'#287653'},arc=360/37;
 wheel.style.background='conic-gradient(from '+(-arc/2)+'deg,'+casinoWheel.map((n,i)=>colors[casinoColor(n)]+' '+i*arc+'deg '+(i+1)*arc+'deg').join(',')+')';
 if(r){wheel.style.transform='rotate('+r.angle+'deg)';if(r.done)play.insertAdjacentHTML('beforeend','<p class="casinoDrawn">Saiu <strong>'+r.number+'</strong></p>');return}
 const form=document.createElement('form');form.className='casinoBet';
 form.innerHTML='<label>Jogada<select name="kind"><option value="red">Vermelho</option><option value="black">Preto</option><option value="even">Par</option><option value="odd">Ímpar</option><option value="number">Número exato</option></select></label><label hidden>Número<select name="target">'+Array.from({length:37},(_,n)=>'<option>'+n+'</option>').join('')+'</select></label><button type="submit" class="primary">Girar roleta</button>';
 const kind=form.elements.namedItem('kind'),target=form.elements.namedItem('target');
 kind.onchange=()=>{target.parentElement.hidden=kind.value!=='number'};
 form.onsubmit=e=>{
  e.preventDefault();if(s.round)return;
  const index=Math.floor(Math.random()*casinoWheel.length),number=casinoWheel[index],bet={kind:kind.value,target:Number(target.value)},angle=1800-index*360/37;
  if(!casinoStart({number,angle,animating:true}))return;
  casinoDraw();
  const motion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!motion){const newWheel=s.section.querySelector('.casinoWheel');newWheel.style.transform='rotate(0deg)';requestAnimationFrame(()=>requestAnimationFrame(()=>{newWheel.style.transform='rotate('+angle+'deg)'}))}
  casinoTimeout=setTimeout(()=>{
   const payout=casinoRoulettePayout(s.round.wager,number,bet);
   casinoFinish('Saiu '+number+' ('+({red:'vermelho',black:'preto',green:'verde'})[casinoColor(number)]+'). '+(payout?'Você recebeu '+casinoCurrency(payout)+' fichas.':'A banca levou esta rodada.'),payout)
  },motion?0:1350)
 };
 actions.append(form);play.insertAdjacentHTML('beforeend','<p class="casinoRules">Cor e paridade devolvem 2×. Número exato devolve 36×. O zero só paga em número exato.</p>')
}
function casinoHigher(s,play,actions){
 const r=s.round;if(!r){play.innerHTML='<p class="casinoRules">O ás vale 1. Um acerto devolve o dobro das fichas colocadas.</p>';actions.append(casinoButton('Revelar primeira carta',()=>{const deck=casinoPack();if(casinoStart({deck,first:deck.pop()}))casinoDraw('turn')},'primary'));return}
 play.innerHTML='<div class="casinoHand casinoCentered">'+casinoCards(r.next?[r.first,r.next]:[r.first,{rank:1,suit:'♠'}],r.next?-1:1)+'</div>';
 if(r.done)return;
 for(const key of ['Maior','Menor'])actions.append(casinoButton(key,()=>{
  r.next=r.deck.pop();const difference=r.next.rank-r.first.rank,correct=key==='Maior'?difference>0:difference<0;
  casinoFinish(difference===0?'Valores iguais. Suas fichas voltaram.':correct?'Previsão certa!':'A próxima carta ficou do outro lado.',difference===0?r.wager:correct?2*r.wager:0)
 }))
}
function casinoPoker(s,play,actions){
 const r=s.round;
 if(!r){
  play.innerHTML='<p class="casinoRules">Segure as cartas que quer manter. As demais são trocadas uma única vez. O menor prêmio é um par de valetes ou superior.</p><details><summary>Combinações e retorno</summary><p>Par alto 1× · Dois pares 2× · Trinca 3× · Sequência 4× · Mesmo naipe 6× · Full house 8× · Quadra 15× · Sequência do mesmo naipe 25× · Sequência real 50×.</p></details>';
  actions.append(casinoButton('Dar cinco cartas',()=>{const deck=casinoPack();if(casinoStart({deck,hand:deck.splice(-5),held:new Set()}))casinoDraw('turn')},'primary'));return
 }
 const hand=document.createElement('div');hand.className='casinoHand casinoCentered';
 if(r.done){hand.innerHTML=casinoCards(r.hand);play.append(hand);return}
 r.hand.forEach((c,i)=>{
  const b=casinoButton('',()=>{if(r.held.has(i))r.held.delete(i);else r.held.add(i);b.setAttribute('aria-pressed',String(r.held.has(i)));b.querySelector('small').textContent=r.held.has(i)?'Segurada':'Segurar'},'casinoHold');
  b.innerHTML=casinoCards([c])+'<small>Segurar</small>';b.setAttribute('aria-pressed',String(r.held.has(i)));b.querySelector('small').textContent=r.held.has(i)?'Segurada':'Segurar';hand.append(b)
 });
 play.append(hand);actions.append(casinoButton('Concluir mão',()=>{
  r.hand=r.hand.map((c,i)=>r.held.has(i)?c:r.deck.pop());const [name,multiplier]=casinoPokerScore(r.hand),payout=multiplier*r.wager;
  casinoFinish(name+'. '+(payout?'Retorno de '+casinoCurrency(payout)+' fichas.':'A banca levou esta rodada.'),payout)
 },'primary'))
}
function casinoDice(s,play,actions){
 const r=s.round;play.innerHTML='<div class="casinoDice">'+(r?r.dice:[1,6]).map(casinoDiceFace).join('')+'</div>';
 if(r?.done)return;
 play.insertAdjacentHTML('beforeend','<p class="casinoRules">Abaixo e acima retornam 2×. Acertar exatamente sete retorna 5×.</p>');
 ['Abaixo de sete','Exatamente sete','Acima de sete'].forEach((name,i)=>actions.append(casinoButton(name,()=>{
  const dice=Array.from({length:2},()=>Math.floor(Math.random()*6)+1),sum=dice[0]+dice[1],right=Math.sign(sum-7)===i-1;
  if(!casinoStart({dice}))return;
  casinoFinish('Os dados somaram '+sum+'. '+(right?'Palpite certo!':'O palpite não bateu.'),right?s.round.wager*(i===1?5:2):0)
 })))
}
