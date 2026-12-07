const robotWorlds=[
 ['Primeiros Passos','Sequências','Monte um caminho com setas e leve o robô até a bateria.','#76ecd6'],
 ['Fábrica de Repetições','Laços','Use comandos duplos para percorrer dois quadrados com uma instrução.','#ffc16b'],
 ['Patrulha dos Sensores','Condições','Programe a reação do robô às placas de curva.','#bba3ff'],
 ['Oficina de Consertos','Depuração','Teste um programa com defeito, encontre o erro e troque a instrução.','#ff9ab3']
];
const roboArrows={R:'→',D:'↓',L:'←',U:'↑'},roboNames={R:'direita',D:'baixo',L:'esquerda',U:'cima'},roboMoves={R:[1,0],D:[0,1],L:[-1,0],U:[0,-1]};
const roboPaths=[
 ['RRD','DRRD','RDDRR','RRDDLD','DRRURR','RRDDLLD','DRDRRUUR','RRRDDLLDD'],
 ['RRDD','DDRR','RRDDLL','DDRRUU','RRRRDD','DDRRRRUU','RRDDRRUU','RRRRDDLLDD'],
 ['RRDD','DRRR','RRDDLL','DDRRUU','RRRDDLL','DDRRUURR','RRDDRRDD','DDDRRRUULL'],
 ['DRR','RRDD','DDRRU','RRDLDD','DRRURD','RRDDLLD','DDRRUUR','RRRDDLLDD']
];
function robotLevel(world,n){
 const path=roboPaths[world][n],cells=[[0,0]],turns={};
 for(const [i,d] of [...path].entries()){
  const [x,y]=cells[i],[dx,dy]=roboMoves[d];
  if(i&&path[i-1]!==d)turns[x+','+y]=d;
  cells.push([x+dx,y+dy]);
 }
 return {path,cells,turns,limit:world===1?path.length/2:path.length};
}
function robotProgressKey(world){return 'focus-robot-'+(rankProfile?.id||'visitante')+'-'+world}
function robotSolved(world){try{return Array.from(new Set(JSON.parse(localStorage.getItem(robotProgressKey(world))||'[]'))).filter(n=>Number.isInteger(n)&&n>=0&&n<8)}catch{return []}}
function roboticsShelf(){
 return '<div class="atlasShelf">'+robotWorlds.map(([name,skill,help,color],i)=>'<button class="atlasCard" style="--tint:'+color+'" onclick="openRobot('+i+')"><img src="robot'+i+'.png" alt=""><span><small>'+skill.toUpperCase()+' · '+robotSolved(i).length+'/8</small><strong>'+name+'</strong><span>'+help+'</span></span></button>').join('')+'</div>';
}
function openRobot(world,trail){
 const dlg=document.getElementById('robotDialog'),body=dlg.querySelector('.robotBody'),[name,skill,help,color]=robotWorlds[world];
 dlg.style.setProperty('--tint',color);dlg.querySelector('h2').textContent=name;dlg.showModal();
 let timer,session=0;
 const halt=()=>{session++;clearTimeout(timer)};dlg.onclose=()=>{halt();if(!trail&&screen==='Conhecimentos')page('Conhecimentos')};
 function menu(){
  halt();const solved=robotSolved(world);body.innerHTML='<img class="atlasSky" src="robot'+world+'.png" alt=""><p>'+help+'</p><h3>Escolha um puzzle</h3><div class="robotLevels">'+roboPaths[world].map((_,i)=>'<button data-level="'+i+'">'+(solved.includes(i)?'✓ ':'')+'Puzzle '+(i+1)+'</button>').join('')+'</div>';
  body.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>level(Number(b.dataset.level)));
 }
 function level(n){
  halt();const {path,cells,turns,limit}=robotLevel(world,n),floor=new Set(cells.map(String)),target=String(cells.at(-1)),maxX=Math.max(...cells.map(p=>p[0]))+1,maxY=Math.max(...cells.map(p=>p[1]))+1;
  let program=world===3?[...path]:[],pos=[0,0],selected=-1,running=false,won=false,active=-1,face=path[0];
  if(world===3){const k=(n*3+1)%path.length;program[k]=Object.keys(roboMoves).find(d=>d!==path[k])}
  const commandLabel=k=>k==='S'?'Sensor':k.length===2?'2× '+roboArrows[k[0]]:roboArrows[k];
  const message=world===2?'O robô começa apontando para '+roboNames[face]+'. Avançar mantém a direção. Sensor lê a seta do piso e avança. Há uma leitura disponível para cada curva.':world===3?'Execute para observar a falha. Toque em uma instrução da fita e depois na seta que deve substituí-la.':world===1?'Uma seta dupla move o robô duas casas. Você só tem '+limit+' espaços na fita.':'Toque nas setas na ordem do caminho. Depois execute sua fita.';
  body.innerHTML='<div class="robotHead"><button data-menu>Puzzles</button><b>'+skill+' · '+(n+1)+'/8</b></div><p>'+message+'</p><div class="robotGrid" role="img"></div><div class="robotTape" aria-label="Fita de comandos"></div><div class="robotKeys"></div><div class="robotActions"><button data-run class="primary">Executar</button><button data-del>Desfazer</button><button data-reset>Recomeçar</button></div><p class="robotMsg" role="status"></p><button data-next hidden class="primary"></button>';
  const get=q=>body.querySelector(q),grid=get('.robotGrid'),status=get('.robotMsg'),tape=get('.robotTape'),keys=get('.robotKeys');
  const palette=world===2?['F','S']:world===1?Object.keys(roboMoves).flatMap(d=>[d,d+d]):Object.keys(roboMoves);
  function draw(){
   grid.style.setProperty('--cols',maxX+2);let html='';
   for(let y=-1;y<=maxY;y++)for(let x=-1;x<=maxX;x++){
    const coord=[x,y].toString(),robot=coord===String(pos),isGoal=coord===target;
    html+='<span class="'+(floor.has(coord)?'floor':'wall')+(robot?' bot':'')+'">'+(robot?'▣':isGoal?'ϟ':world===2&&turns[coord]?roboArrows[turns[coord]]:'')+'</span>';
   }
   grid.innerHTML=html;grid.setAttribute('aria-label','Robô na coluna '+(pos[0]+1)+', linha '+(pos[1]+1)+'. Bateria na coluna '+(cells.at(-1)[0]+1)+', linha '+(cells.at(-1)[1]+1)+'. Caminho '+cells.map(([x,y])=>'('+[x+1,y+1]+')').join(' '));
   tape.innerHTML='<small>FITA '+program.length+'/'+limit+'</small>'+program.map((k,i)=>'<button data-slot="'+i+'" aria-label="Instrução '+(i+1)+' '+(k==='F'?'avançar':commandLabel(k))+'" class="'+(active===i?'reading':selected===i?'selected':'')+'" '+(running||won?'disabled':'')+'>'+(k==='F'?'Avançar':commandLabel(k))+'</button>').join('');
   tape.querySelectorAll('button').forEach(b=>b.onclick=()=>{selected=selected===Number(b.dataset.slot)?-1:Number(b.dataset.slot);draw()});
   keys.innerHTML=palette.map(k=>'<button data-key="'+k+'" aria-label="'+(k==='F'?'Avançar':k==='S'?'Ler sensor':(k.length===2?'Duas casas para ':'Uma casa para ')+roboNames[k[0]])+'" '+(running||won?'disabled':'')+'>'+(k==='F'?'Avançar':commandLabel(k))+'</button>').join('');
   keys.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(selected>=0){program[selected]=b.dataset.key;selected=-1}else if(program.length<limit)program.push(b.dataset.key);else{status.textContent='Fita cheia. Selecione uma instrução para trocá-la.';return}rewind();draw()});
   get('[data-run]').disabled=running||won||!program.length;get('[data-del]').disabled=running||won||!program.length;
  }
  function rewind(){pos=[0,0];face=path[0];active=-1;status.textContent=''}
  function end(success,reason){running=false;won=success;status.textContent=reason;jingle(success);
   if(success){const solved=robotSolved(world);if(!solved.includes(n))solved.push(n);localStorage.setItem(robotProgressKey(world),JSON.stringify(solved));recordGame('robot-'+world,solved.length*100);if(n===trail?.puzzle)trail.onComplete();const next=get('[data-next]');next.hidden=false;next.textContent=n<7?'Próximo puzzle':'Escolher puzzle';next.onclick=()=>n<7?level(n+1):menu()}
   draw()
  }
  get('[data-run]').onclick=()=>{rewind();selected=-1;running=true;const steps=program.flatMap((v,i)=>[...v].map(d=>[d,i])),token=session;
   function step(k){if(token!==session||!dlg.open)return;if(k===steps.length)return end(String(pos)===target,String(pos)===target?'Bateria alcançada! Puzzle resolvido.':'A fita terminou antes da bateria. Acrescente ou troque comandos.');
    const [cmd,slot]=steps[k];active=slot;if(cmd==='S'&&!turns[String(pos)])return end(false,'O sensor não encontrou uma placa no comando '+(slot+1)+'. Neste quadrado, use Avançar.');face=cmd==='F'?face:cmd==='S'?(turns[String(pos)]||face):cmd;const [dx,dy]=roboMoves[face],next=[pos[0]+dx,pos[1]+dy];
    if(!floor.has(String(next)))return end(false,'O comando '+(slot+1)+' leva a uma parede. Toque nele para corrigir a fita.');
    pos=next;status.textContent='Executando comando '+(slot+1);draw();timer=setTimeout(()=>step(k+1),260)
   }step(0)
  };
  get('[data-menu]').onclick=menu;get('[data-reset]').onclick=()=>level(n);get('[data-del]').onclick=()=>{program.splice(selected>=0?selected:program.length-1,1);selected=-1;rewind();draw()};draw()
 }if(trail)level(trail.puzzle);else menu()
}
