// Falling energy capsules split into independent cells when they land.
const reactorPalette=['#58e5ef','#ffab4c','#bc90ff','#99ed85'],reactorGlyph=['◆','●','▲','■'];
function settleReactor(board){
 const rows=board.length,cols=board[0].length;
 for(let x=0;x<cols;x++){const stack=board.map(row=>row[x]).filter(v=>v!==null);for(let y=rows-1;y>=0;y--)board[y][x]=stack.pop()??null}
}
function resolveReactor(board){
 const groups=[],seen=new Set(),rows=board.length,cols=board[0].length;
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
  const key=y*cols+x,type=board[y][x];if(type===null||seen.has(key))continue;
  const group=[[x,y]];seen.add(key);
  for(let i=0;i<group.length;i++){const [cx,cy]=group[i];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const nx=cx+dx,ny=cy+dy,k=ny*cols+nx;if(nx<0||nx>=cols||ny<0||ny>=rows||seen.has(k)||board[ny][nx]!==type)continue;
   seen.add(k);group.push([nx,ny])
  }}
  if(group.length>=3)groups.push(...group)
 }return groups
}
function reactorGame({area,hud,done,alive}){
 const cols=7,rows=11,board=Array.from({length:rows},()=>Array(cols).fill(null)),offsets=[[1,0],[0,1],[-1,0],[0,-1]],events=new AbortController();
 let piece,next=randomPair(),score=0,drops=0,paused=false,glow=[],combo=0,last=0,elapsed=0,frame,ended=false,announcement='';
 area.innerHTML='<div class="coreLayout"><canvas width="280" height="440" role="img" aria-label="Poço de cápsulas do reator"></canvas><aside><small>PRÓXIMA CÁPSULA</small><div class="corePreview"></div><p>Una três símbolos iguais por um lado. Combos em cascata multiplicam os pontos.</p><p>Recarregue o núcleo lançando 30 cápsulas.</p></aside></div><div class="coreKeys"><button data-core="left" aria-label="Mover à esquerda">←</button><button data-core="turn">Girar</button><button data-core="right" aria-label="Mover à direita">→</button><button data-core="drop">Soltar</button><button data-core="pause">Pausar</button></div><p class="coreStatus" role="status"></p>';
 const canvas=area.querySelector('canvas'),g=canvas.getContext('2d'),status=area.querySelector('.coreStatus');
 function randomPair(){return Array.from({length:2},()=>Math.floor(Math.random()*4))}
 function cells(p){let [dx,dy]=offsets[p.angle];return [[p.x,p.y],[p.x+dx,p.y+dy]]}
 function fits(p){return cells(p).every(([x,y])=>x>=0&&x<cols&&y>=0&&y<rows&&board[y][x]===null)}
 function spawn(){piece={x:3,y:0,angle:0,types:next};next=randomPair();combo=0;
  area.querySelector('.corePreview').innerHTML=next.map(v=>'<b style="color:'+reactorPalette[v]+'">'+reactorGlyph[v]+'</b>').join('');
  if(!fits(piece))finish(false)
 }
 function finish(win){ended=true;done(score,win?'O núcleo recebeu as 30 cápsulas.':'A pilha alcançou a entrada após '+drops+' cápsulas.',win)}
 function check(){settleReactor(board);glow=resolveReactor(board);if(glow.length){combo++;score+=glow.length*10*combo;announcement='Descarga de '+glow.length+' cristais · combo ×'+combo;beep(380+combo*100)}
  else if(drops===30)finish(true);else spawn()
 }
 function fall(){if(fits({...piece,y:piece.y+1})){piece.y++;return true}cells(piece).forEach(([x,y],i)=>board[y][x]=piece.types[i]);piece=null;drops++;elapsed=0;check();return false}
 function command(key){
  if(ended||!alive()||audioPanel.open)return;
  if(key==='pause'){paused=!paused;area.querySelector('[data-core=pause]').textContent=paused?'Continuar':'Pausar';paint();return}
  if(paused||!piece)return;
  if(key==='drop'){while(fall()){}}
  else if(key==='down')fall();
  else if(key==='turn'){let spun={...piece,angle:(piece.angle+1)%4};for(const shift of [0,-1,1]){let p={...spun,x:spun.x+shift};if(fits(p)){piece=p;break}}}
  else{const p={...piece,x:piece.x+(key==='left'?-1:1)};if(fits(p))piece=p}
  if(!ended)paint()
 }
 function tile(x,y,t,flash=false){const a=x*40,b=y*40;g.fillStyle=flash?'#fff':reactorPalette[t];g.fillRect(a+3,b+3,34,34);g.fillStyle='#111b36';g.fillRect(a+6,b+6,28,28);g.fillStyle=reactorPalette[t];g.textAlign='center';g.font='bold 22px '+focusCanvasFont;g.fillText(reactorGlyph[t],a+20,b+27)}
 function paint(){g.fillStyle='#10172e';g.fillRect(0,0,280,440);g.strokeStyle='#29324e';g.lineWidth=1;
  for(let x=0;x<=cols;x++){g.beginPath();g.moveTo(x*40,0);g.lineTo(x*40,440);g.stroke()}
  for(let y=0;y<=rows;y++){g.beginPath();g.moveTo(0,y*40);g.lineTo(280,y*40);g.stroke()}
  board.forEach((row,y)=>row.forEach((v,x)=>{if(v!==null)tile(x,y,v,glow.some(([cx,cy])=>cx===x&&cy===y))}));
  if(piece){let shadow={...piece};while(fits({...shadow,y:shadow.y+1}))shadow.y++;g.globalAlpha=.25;cells(shadow).forEach(([x,y],i)=>tile(x,y,piece.types[i]));g.globalAlpha=1;cells(piece).forEach(([x,y],i)=>tile(x,y,piece.types[i]))}
  hud.textContent=score+' pontos · '+drops+'/30 cápsulas';const msg=paused?'Reator pausado':announcement;if(status.textContent!==msg)status.textContent=msg
 }
 const mapping={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'turn',ArrowDown:'down',Space:'drop',KeyP:'pause'};
 window.addEventListener('keydown',e=>{if(!labDialog.open||audioPanel.open||!mapping[e.code])return;if(e.code==='Space'&&document.activeElement?.matches('.coreKeys button'))return;e.preventDefault();if(!e.repeat||['left','right','down'].includes(mapping[e.code]))command(mapping[e.code])},{signal:events.signal});
 area.querySelectorAll('[data-core]').forEach(b=>b.onclick=()=>command(b.dataset.core));
 function loop(now){if(ended||!alive())return;const delta=last?Math.min(now-last,100):0;last=now;
  if(!paused&&!document.hidden&&!audioPanel.open){elapsed+=delta;if(glow.length&&elapsed>=320){for(const [x,y] of glow)board[y][x]=null;glow=[];elapsed=0;check();if(!ended)paint()}
   else if(piece&&elapsed>=Math.max(240,880-drops*17)){elapsed=0;fall();if(!ended)paint()}}
  if(!ended)frame=requestAnimationFrame(loop)
 }
 spawn();paint();frame=requestAnimationFrame(loop);return ()=>{ended=true;events.abort();cancelAnimationFrame(frame)}
}
