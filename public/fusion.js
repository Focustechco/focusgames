const fusionTitleText='Fusão Neon 2048';
const fusionGameId='lab-fusion';
const fusionStorage='focus-fusion-v1';
const fusionReelId=11;
const fusionDialog=document.getElementById('fusionDialog');
const fusionBoard=fusionDialog.querySelector('.fusionBoard');
const fusionStage=fusionDialog.querySelector('.fusionStage');
const fusionResult=fusionDialog.querySelector('.fusionResult');
const fusionNotice=fusionDialog.querySelector('.fusionNotice');
const fusionCells=[];
const fusionFormat=new Intl.NumberFormat('pt-BR');
const fusionKeys={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down'};
let fusionRecord=0,fusionRound,fusionLocked=false,fusionPointer=null;

for(let row=0;row<4;row++){
 const line=document.createElement('div');
 line.className='fusionRow';
 line.setAttribute('role','row');
 for(let col=0;col<4;col++){
  const tile=document.createElement('div');
  tile.className='fusionTile';
  tile.setAttribute('role','cell');
  line.append(tile);fusionCells.push(tile);
 }
 fusionBoard.append(line);
}

function fusionMove(board,direction){
 const moved=board.slice(),merges=[];
 let points=0;
 for(let i=0;i<4;i++){
  const cells=Array.from({length:4},(_,j)=>direction==='left'||direction==='right'?i*4+j:j*4+i);
  if(direction==='right'||direction==='down')cells.reverse();
  const source=cells.map(cell=>board[cell]).filter(Boolean);
  const packed=[];
  for(let j=0;j<source.length;j++){
   let value=source[j];
   if(value===source[j+1]){
    value*=2;j++;points+=value;merges.push(cells[packed.length]);
   }
   packed.push(value);
  }
  cells.forEach((cell,j)=>{moved[cell]=packed[j]??0});
 }
 const bonus=merges.length>=2?Math.floor(points/4):0;
 return {board:moved,changed:moved.some((value,i)=>value!==board[i]),merges,points:points+bonus,bonus};
}

function fusionSpawn(board,random=Math.random){
 const free=board.flatMap((value,i)=>value?[]:[i]);
 if(!free.length)return -1;
 const index=free[Math.floor(random()*free.length)];
 board[index]=random()<.9?2:4;
 return index;
}

function fusionOutcome(board){
 if(board.includes(2048))return 'win';
 const canMove=board.some((value,i)=>!value||(i%4<3&&value===board[i+1])||(i<12&&value===board[i+4]));
 return canMove?'':'loss';
}

function fusionSave(){
 try{localStorage.setItem(fusionStorage,JSON.stringify({record:fusionRecord,round:fusionRound}))}catch{}
}

function fusionRestore(){
 try{
  const saved=JSON.parse(localStorage.getItem(fusionStorage));
  if(Number.isInteger(saved?.record)&&saved.record>=0)fusionRecord=saved.record;
  const round=saved?.round;
  if(round?.board?.length===16&&round.board.every(n=>Number.isInteger(n)&&n>=0&&n<=2048&&(n&(n-1))===0)&&round.board.some(Boolean)&&Number.isInteger(round.score)&&round.score>=0)return round;
 }catch{}
 return null;
}

function fusionDraw(highlights=[],spawn=-1){
 for(const [i,tile] of fusionCells.entries()){
  const value=fusionRound.board[i];
  tile.textContent=value||'';
  tile.dataset.level=value?Math.log2(value):0;
  tile.setAttribute('aria-label',value?String(value):'Vazio');
  tile.classList.remove('fusionMerge','fusionSpawn');
 }
 for(const i of highlights)fusionCells[i].classList.add('fusionMerge');
 if(spawn>=0)fusionCells[spawn].classList.add('fusionSpawn');
 fusionDialog.querySelector('[data-fusion-value]').textContent=fusionFormat.format(fusionRound.score);
 fusionDialog.querySelector('[data-fusion-best]').textContent=fusionFormat.format(fusionRecord);
 fusionDialog.querySelector('[data-fusion-peak]').textContent=Math.max(...fusionRound.board);
}

function fusionEnd(result,animate){
 fusionLocked=true;
 if(animate)recordGame(fusionGameId,fusionRound.score);
 const reveal=()=>{
  const title=fusionResult.querySelector('h3');
  title.textContent=result==='win'?'Núcleo 2048 ativado!':'Fim de partida';
  fusionResult.querySelector('p').textContent=result==='win'?'Você alcançou a meta com '+fusionFormat.format(fusionRound.score)+' pontos.':'Sem movimentos. Você fez '+fusionFormat.format(fusionRound.score)+' pontos.';
  fusionResult.hidden=false;title.focus({preventScroll:true});
 };
 if(result==='win'&&animate)jingle(true);
 if(result==='loss'&&animate)arcadeReel(fusionStage,fusionReelId,'loss',reveal);
 else reveal();
}

function fusionStart(){
 fusionRound={board:Array(16).fill(0),score:0};
 fusionSpawn(fusionRound.board);fusionSpawn(fusionRound.board);
 fusionLocked=true;fusionResult.hidden=true;fusionNotice.textContent='';
 fusionSave();fusionDraw();
 arcadeReel(fusionStage,fusionReelId,'intro',()=>{
  fusionLocked=false;fusionBoard.focus({preventScroll:true});
 });
}

function openFusion(){
 fusionRound=fusionRestore();
 fusionResult.hidden=true;fusionLocked=false;fusionNotice.textContent='';
 fusionDialog.showModal();
 if(!fusionRound){fusionStart();return}
 fusionDraw();
 const result=fusionOutcome(fusionRound.board);
 if(result)fusionEnd(result,false);
 else fusionBoard.focus({preventScroll:true});
}

function fusionPlay(direction){
 if(fusionLocked)return;
 const move=fusionMove(fusionRound.board,direction);
 if(!move.changed){fusionNotice.textContent='Sem movimento nesta direção.';return}
 fusionRound.board=move.board;
 fusionRound.score+=move.points;
 const spawned=move.board.includes(2048)?-1:fusionSpawn(move.board);
 fusionRecord=Math.max(fusionRecord,fusionRound.score);
 fusionSave();fusionDraw(move.merges,spawned);
 if(move.merges.length)beep(move.bonus?760:520);
 fusionNotice.textContent=move.bonus?'Combo! +'+move.points+' pontos, com '+move.bonus+' de bônus.':move.points?'+'+move.points+' pontos.':'';
 const result=fusionOutcome(move.board);
 if(result)fusionEnd(result,true);
}

fusionDialog.querySelector('.fusionAudio').onclick=openAudio;
fusionDialog.querySelector('.fusionClose').onclick=()=>fusionDialog.close();
fusionDialog.querySelector('.fusionAgain').onclick=fusionStart;
fusionDialog.addEventListener('close',()=>{stopReel();fusionPointer=null});
fusionDialog.addEventListener('keydown',e=>{
 const direction=fusionKeys[e.code];
 if(!direction||e.altKey||e.ctrlKey||e.metaKey)return;
 e.preventDefault();if(!e.repeat)fusionPlay(direction);
});
for(const key of fusionDialog.querySelectorAll('[data-direction]')){
 key.onclick=()=>fusionPlay(key.dataset.direction);
}
fusionBoard.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary||fusionLocked)return;
 fusionPointer={id:e.pointerId,x:e.clientX,y:e.clientY};
 fusionBoard.setPointerCapture(e.pointerId);
});
fusionBoard.addEventListener('pointerup',e=>{
 if(fusionPointer?.id!==e.pointerId)return;
 const dx=e.clientX-fusionPointer.x,dy=e.clientY-fusionPointer.y;
 fusionPointer=null;
 if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;
 fusionPlay(Math.abs(dx)>=Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up');
});
fusionBoard.addEventListener('lostpointercapture',()=>{fusionPointer=null});
