const chessDialog=document.getElementById('chessDialog');
const chessBoard=chessDialog.querySelector('.chessBoard');
const chessMode=chessDialog.querySelector('.chessMode');
const chessStatus=chessDialog.querySelector('.chessStatus');
const chessPromotion=chessDialog.querySelector('.chessPromotion');
const chessConfirm=chessDialog.querySelector('.chessConfirm');
const chessDraw=chessDialog.querySelector('.chessDraw');
const chessList=chessDialog.querySelector('.chessMoves ol');
const chessStart=chessDialog.querySelector('.chessStart');
const chessGlyph=['','♟','♞','♝','♜','♛','♚'];
const chessName=['','Peão','Cavalo','Bispo','Torre','Dama','Rei'];
const chessStorage='focus-chess-v1';
const chessSquares=[];
const chessColor=side=>side===1?'Âmbar':'Cobre';
const chessDraws={stalemate:'Rei afogado',material:'Material insuficiente',repetition:'Repetição de posição',seventyFive:'Regra dos 75 lances',claim:'Empate reivindicado'};
let chessPosition,chessHistory,chessCounts,chessAvailable,chessFinished,chessKind,chessClaimed;
let chessSelected=-1,chessActive=52,chessOptions=[],chessTimer;
for(let y=0;y<8;y++){
 const row=document.createElement('div');row.className='chessRow';row.setAttribute('role','row');
 for(let x=0;x<8;x++){
  const cell=document.createElement('div');cell.setAttribute('role','gridcell');
  const square=document.createElement('button');square.type='button';
  const i=y*8+x;square.className='chessSquare';square.dataset.index=i;
  square.dataset.shade=(x+y)%2;square.tabIndex=-1;
  const figure=document.createElement('span');figure.className='chessPiece';figure.setAttribute('aria-hidden','true');
  square.append(figure);
  if(x===0){
   const rank=document.createElement('small');rank.textContent=8-y;rank.setAttribute('aria-hidden','true');square.append(rank);
  }
  cell.append(square);row.append(cell);chessSquares.push(square);
 }
 chessBoard.append(row);
}

function chessSave(){
 try{localStorage.setItem(chessStorage,JSON.stringify({mode:chessKind,moves:chessHistory.map(({from,to,promotion})=>({from,to,promotion})),claimed:chessClaimed}))}catch{}
}
function chessCountPosition(){
 chessAvailable=focusChess.legal(chessPosition);
 const key=focusChess.key(chessPosition,chessAvailable);
 const count=(chessCounts.get(key)||0)+1;chessCounts.set(key,count);
 chessFinished=focusChess.outcome(chessPosition,chessAvailable,count);
}
function chessCommit(move,sound=false){
 const color=chessPosition.side,capture=Boolean(chessPosition.board[move.to])||move.capture!==undefined;
 const label=move.castle!==undefined?(move.to>move.from?'0–0':'0–0–0'):
  focusChess.coordinate(move.from)+(capture?' × ':' → ')+focusChess.coordinate(move.to)+(move.promotion?' = '+chessName[move.promotion]:'');
 chessPosition=focusChess.apply(chessPosition,move);
 chessCountPosition();
 chessHistory.push({...move,label:label+(chessFinished==='mate'?' #':focusChess.check(chessPosition)?' +':''),color});
 if(sound){
  if(chessFinished==='mate')jingle(color===1||chessKind==='local');
  else beep(capture?420:620);
  chessSave();
 }
}
function chessLoad(mode,history=[],claimed=false){
 chessKind=mode;chessPosition=focusChess.start();chessHistory=[];chessCounts=new Map();chessClaimed=false;
 chessCountPosition();
 for(const saved of history){
  if(chessFinished)break;
  const move=chessAvailable.find(m=>m.from===saved?.from&&m.to===saved?.to&&m.promotion===saved?.promotion);
  if(!move)break;
  chessCommit(move);
 }
 if(claimed&&chessCanDraw()){chessClaimed=true;chessFinished='claim'}
 chessSelected=-1;chessFocus(52,false);chessOptions=[];
 chessMode.value=mode;chessPromotion.hidden=true;chessConfirm.hidden=true;
}
function chessCanDraw(){
 return !chessFinished&&(chessPosition.quiet>=100||chessCounts.get(focusChess.key(chessPosition,chessAvailable))>=3);
}
function chessCpuTurn(){return chessKind==='cpu'&&chessPosition.side<0&&!chessFinished}
function chessFocus(i,moveFocus=true){
 chessSquares[chessActive].tabIndex=-1;chessActive=i;chessSquares[i].tabIndex=0;
 if(moveFocus)chessSquares[i].focus({preventScroll:true});
}
function chessRender(){
 const check=focusChess.check(chessPosition);
 const legalTargets=new Set(chessAvailable.filter(m=>m.from===chessSelected).map(m=>m.to));
 const last=chessHistory.at(-1);
 for(const [i,square] of chessSquares.entries()){
  const piece=chessPosition.board[i],type=Math.abs(piece);
  square.firstChild.textContent=chessGlyph[type];square.dataset.side=Math.sign(piece);
  square.classList.toggle('chessSelected',i===chessSelected);
  square.classList.toggle('chessTarget',legalTargets.has(i));
  square.classList.toggle('chessCapture',legalTargets.has(i)&&(piece!==0||i===chessPosition.ep));
  square.classList.toggle('chessRecent',i===last?.from||i===last?.to);
  square.classList.toggle('chessCheck',check&&piece===6*chessPosition.side);
  square.setAttribute('aria-label',focusChess.coordinate(i)+(piece?', '+chessName[type]+' de '+chessColor(Math.sign(piece)):', vazia')+(legalTargets.has(i)?', destino válido':''));
 }
 chessFocus(chessActive,false);
 const turn=chessPosition.side===1||chessKind==='local'?'Vez de '+chessColor(chessPosition.side):'Computador jogando…';
 chessStatus.textContent=chessFinished==='mate'?'Xeque-mate. '+chessColor(-chessPosition.side)+' venceu!':
  chessFinished?'Empate · '+chessDraws[chessFinished]:check?turn+' · Xeque':turn;
 chessDraw.hidden=!chessCanDraw()||chessCpuTurn();
 chessList.replaceChildren();
 for(const move of chessHistory.slice(-4)){
  const li=document.createElement('li');li.textContent=chessColor(move.color)+' '+move.label;chessList.append(li);
 }
}
function chessSchedule(){
 clearTimeout(chessTimer);
 if(!chessDialog.open||!chessCpuTurn())return;
 chessTimer=setTimeout(()=>{
  chessCommit(focusChess.computer(chessPosition,chessAvailable),true);
  chessRender();
 },310);
}
function openChess(){
 let saved;
 try{saved=JSON.parse(localStorage.getItem(chessStorage))}catch{}
 const mode=saved?.mode==='local'?'local':'cpu';
 chessLoad(mode,Array.isArray(saved?.moves)?saved.moves:[],saved?.claimed===true);
 chessRender();chessDialog.showModal();chessFocus(chessActive);chessSchedule();
}
function chessPlay(move){
 chessPromotion.hidden=true;chessOptions=[];chessSelected=-1;
 chessCommit(move,true);chessRender();chessFocus(move.to);chessSchedule();
}
function chessSelect(i){
 if(chessFinished||chessCpuTurn()||!chessPromotion.hidden||!chessConfirm.hidden)return;
 const options=chessAvailable.filter(m=>m.from===chessSelected&&m.to===i);
 if(options.length===1){chessPlay(options[0]);return}
 if(options.length>1){
  chessOptions=options;chessPromotion.hidden=false;chessPromotion.querySelector('[data-promote]').focus();return;
 }
 chessSelected=Math.sign(chessPosition.board[i])===chessPosition.side&&i!==chessSelected?i:-1;
 chessRender();chessFocus(i);
}
chessBoard.addEventListener('click',event=>{
 const square=event.target.closest('.chessSquare');
 if(square)chessSelect(Number(square.dataset.index));
});
chessBoard.addEventListener('keydown',event=>{
 const step={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
 if(!step)return;
 const x=chessActive%8+step[0],y=(chessActive>>3)+step[1];
 event.preventDefault();
 if(x>=0&&x<8&&y>=0&&y<8)chessFocus(y*8+x);
});
chessBoard.addEventListener('focusin',event=>{
 if(event.target.matches('.chessSquare'))chessFocus(Number(event.target.dataset.index),false);
});
for(const type of [5,4,3,2]){
 const choice=document.createElement('button');choice.type='button';choice.dataset.promote=type;
 choice.textContent=chessGlyph[type];choice.setAttribute('aria-label','Promover a '+chessName[type]);
 choice.onclick=()=>chessPlay(chessOptions.find(move=>move.promotion===type));
 chessPromotion.querySelector('.chessChoices').append(choice);
}
chessPromotion.querySelector('.chessCancelPromotion').onclick=()=>{
 chessPromotion.hidden=true;chessOptions=[];chessFocus(chessActive);
};
function chessNew(){
 const mode=chessMode.value;
 clearTimeout(chessTimer);chessLoad(mode);chessRender();chessSave();chessFocus(chessActive);
}
chessStart.onclick=()=>{
 if(chessHistory.length&&!chessFinished){
  chessConfirm.hidden=false;chessConfirm.querySelector('.chessConfirmNo').focus();return;
 }
 chessNew();
};
chessConfirm.querySelector('.chessConfirmYes').onclick=chessNew;
chessConfirm.querySelector('.chessConfirmNo').onclick=()=>{chessConfirm.hidden=true;chessStart.focus()};
chessDraw.onclick=()=>{
 if(!chessCanDraw()||chessCpuTurn())return;
 chessClaimed=true;chessFinished='claim';chessSelected=-1;chessSave();chessRender();chessFocus(chessActive);
};
chessDialog.querySelector('.chessAudio').onclick=openAudio;
chessDialog.querySelector('.chessClose').onclick=()=>chessDialog.close();
chessDialog.addEventListener('close',()=>clearTimeout(chessTimer));
