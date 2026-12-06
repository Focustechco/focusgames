// Original pixel-art cabinets. All gameplay coordinates use a 512 × 256 field.
const machines=[
 {title:'Rastro de Cobre',type:'CORRIDA',goal:'Cruze 600 m de cânion saltando as rochas e os cristais.',keys:'Espaço ou ↑ para saltar.',buttons:[['jump','Saltar']]},
 {title:'Duelo de Íons',type:'RAQUETES',goal:'Defenda o lado esquerdo. Quem marcar cinco pontos vence o duelo.',keys:'↑ e ↓ movem a raquete. Acerte com a ponta para mudar o ângulo.',buttons:[['up','▲ Subir'],['down','▼ Descer']]},
 {title:'Esquadrão Aurora',type:'NAVE',goal:'Pilote a nave azul e elimine três esquadrões antes de perder os três escudos.',keys:'← e → para pilotar. Segure espaço para disparar.',buttons:[['left','◀'],['fire','Disparar'],['right','▶']]},
 {title:'Lume no Bosque',type:'PLATAFORMA',goal:'Guie a raposinha até o farol. Salte entre as clareiras e recolha âmbar pelo caminho.',keys:'← e → para correr. Espaço ou ↑ para saltar. Salte de novo no ar para alcançar as copas.',buttons:[['left','◀'],['jump','Saltar'],['right','▶']]},
 ...focusClassics
];
function cabinetGallery(indices=machines.map((_,i)=>i)){
 return '<div class="machineShelf">'+indices.map(i=>{const m=machines[i];return '<button class="machineCard" onclick="openCabinet('+i+')"><img src="cabinet/cover'+i+'.png" alt=""><span><small>'+m.type+'</small><strong>'+m.title+'</strong></span></button>'}).join('')+'</div>';
}
const cabinetArt={};
for(const name of ['rover','vix','ship','drone',...machines.slice(0,4).flatMap((_,i)=>['sky'+i,'mid'+i])]){
 const img=new Image();img.src='cabinet/'+name+'.png';cabinetArt[name]=img;
}
const clampGame=(n,min,max)=>Math.max(min,Math.min(max,n));
function intersects(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function openCabinet(id){
 const m=machines[id];if(!rig.open)rig.showModal();rig.querySelector('h2').textContent=m.title;
 rig.querySelector('.machineKeys').textContent=m.keys;
 const controls=rig.querySelector('.machineControls');controls.replaceChildren();
 const canvas=rig.querySelector('canvas'),g=canvas.getContext('2d');g.imageSmoothingEnabled=false;
 const events=new AbortController(),input=new Set();let frame,phase='ready',last=0,sim,particles=[],time=0,score=0,record=0;
 const classic=m.create?.({g,rect,poly,sprite,diamond,burst,input});
 try{record=Number(localStorage.getItem('fg-machine-'+id))||0}catch{}
 const over=rig.querySelector('.machineOverlay'),scoreNode=rig.querySelector('.machineStats');
 const on=(node,type,fn)=>node.addEventListener(type,fn,{signal:events.signal});
 function drawImg(name,x,y,w,h){const img=cabinetArt[name];if(img.complete&&img.naturalWidth)g.drawImage(img,Math.round(x),Math.round(y),w,h)}
 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
 function poly(pts,c){g.fillStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(Math.round(x),Math.round(y)):g.moveTo(Math.round(x),Math.round(y)));g.closePath();g.fill()}
 function sprite(name,x,y,w,h,flip=false){g.save();g.translate(Math.round(x+(flip?w:0)),Math.round(y));if(flip)g.scale(-1,1);drawImg(name,0,0,w,h);g.restore()}
 function burst(x,y,color,count=12){for(let i=0;i<count;i++)particles.push({x,y,vx:(Math.random()-.5)*95,vy:(Math.random()-.7)*90,life:.22+Math.random()*.3,color})}
 function diamond(x,y,r,c){poly([[x,y-r],[x+r*.7,y],[x,y+r],[x-r*.7,y]],c);rect(x-1,y-r/2,2,3,'#ffefad')}
 function indicate(title,desc,label,action){over.hidden=false;over.querySelector('h3').textContent=title;over.querySelector('p').textContent=desc;const b=over.querySelector('button');b.textContent=label;b.onclick=action;b.focus({preventScroll:true})}
 function end(win){recordGame('cabinet-'+id,score);phase='over';input.clear();if(score>record){record=score;try{localStorage.setItem('fg-machine-'+id,record)}catch{}}const result=()=>indicate(win?'Missão cumprida!':'Fim de partida',score+' pontos · Recorde pessoal: '+record,'Jogar novamente',start);if(win){jingle(true);result()}else{arcadeReel(canvas.parentElement,m.reel??id,'loss',result)}}
 function pause(){if(phase!=='play')return;phase='paused';input.clear();indicate('Partida pausada',m.keys,'Continuar',()=>{phase='play';over.hidden=true;last=0;canvas.focus()})}
 function jump(){
  if(phase!=='play'||(id!==0&&id!==3))return;const s=sim;
  if(s.jumps<(id===3?2:1)){s.vy=s.jumps===0?-238:-216;s.jumps++;s.grounded=false;beep(s.jumps===1?390:540);burst(s.x+12,s.y+20,'#f9cea1',5)}
 }
 function press(action){if(phase!=='play')return;if(!input.has(action)){if(classic)classic.press(action);else if(action==='jump')jump()}input.add(action)}
 function actionFor(key){return {ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:m.up??(id===1?'up':'jump'),KeyW:m.up??(id===1?'up':'jump'),ArrowDown:'down',KeyS:'down',Space:m.space??(id===2?'fire':id===1?null:'jump'),ShiftLeft:'dash',ShiftRight:'dash'}[key]}
 for(const [key,label] of m.buttons){
  const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-label',key==='left'?'Esquerda':key==='right'?'Direita':label);controls.append(b);
  on(b,'pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(key)});on(b,'lostpointercapture',()=>input.delete(key));on(b,'pointerup',()=>input.delete(key));on(b,'pointercancel',()=>input.delete(key))
 }
 on(window,'keydown',e=>{if(!rig.open||audioPanel.open)return;if(e.code==='KeyP'){pause();return}if(phase!=='play')return;const a=actionFor(e.code);if(a){e.preventDefault();if(!e.repeat)press(a)}});
 on(window,'keyup',e=>input.delete(actionFor(e.code)));on(window,'blur',pause);on(document,'visibilitychange',()=>{if(document.hidden)pause()});on(rig.querySelector('.machinePause'),'click',pause);
 on(rig.querySelector('.machineSound'),'click',()=>{pause();openAudio()});
 on(rig,'close',()=>{phase='closed';stopReel();cancelAnimationFrame(frame);events.abort();input.clear()});
 function start(){time=score=0;particles=[];input.clear();phase='intro';over.hidden=true;last=0;init();arcadeReel(canvas.parentElement,m.reel??id,'intro',resumePlay)}
 function resumePlay(){phase='play';last=0;input.clear();canvas.focus();if(document.hidden||audioPanel.open)pause()}
 function lostLife(caption){phase='recovery';input.clear();arcadeReel(canvas.parentElement,m.reel??id,'retry',resumePlay,caption)}
 function init(){
  if(classic){classic.reset();return}
  sim={x:66,y:196,vy:0,jumps:0,grounded:true,camera:0,lives:3,scroll:0,objects:[],next:248,spawn:0,inv:0};
  if(id===3){
   sim.x=30;sim.y=199;sim.ground=[];sim.ledges=[];sim.gems=[];sim.savedX=30;sim.facing=1;let x=0;
   for(let k=0;k<13;k++){const width=195+(k%3)*28;sim.ground.push({x,y:223,w:width,h:40});sim.ledges.push({x:x+86,y:178-(k%3)*9,w:64,h:8});for(let j=0;j<3;j++)sim.gems.push({x:x+98+j*18,y:158-(k%3)*9,taken:false});x+=width+36+(k%3)*9}sim.exit=x-85;sim.furthest=30;sim.collected=0;
  }else if(id===1){Object.assign(sim,{player:128,cpu:128,us:0,them:0,returns:0,trail:[]});serve(1)}
  else if(id===2){Object.assign(sim,{x:242,y:222,wave:0,shots:[],bolts:[],fire:0,enemyFire:1,formationTime:0});wave()}
 }
 function serve(dir){Object.assign(sim,{bx:256,by:128,vx:dir*125,byv:(Math.random()>.5?1:-1)*(40+Math.random()*40),serveDelay:.7,trail:[]})}
 function wave(){const s=sim;s.wave++;s.formationTime=0;s.bolts=[];s.shots=[];s.enemyFire=1; s.objects=[];for(let row=0;row<2;row++)for(let col=0;col<4+s.wave;col++)s.objects.push({baseX:88+col*44,baseY:28+row*26,x:88+col*44,y:28+row*26,w:20,h:13});}
 function runner(dt){const s=sim,speed=122+Math.min(63,s.scroll/110);s.scroll+=speed*dt;s.y+=s.vy*dt;s.vy+=620*dt;if(s.y>=196){s.y=196;s.vy=0;s.jumps=0;s.grounded=true}
  if(s.scroll+512>=s.next){const ht=15+Math.floor(Math.random()*13);s.objects.push({x:s.next,y:221-ht,w:14+Math.random()*9,h:ht});s.next+=160+Math.random()*110}
  s.objects=s.objects.filter(o=>o.x>s.scroll-40);score=Math.floor(s.scroll/8);
  if(s.objects.some(o=>intersects({x:s.scroll+s.x+5,y:s.y+4,w:16,h:19},{x:o.x+3,y:o.y+4,w:o.w-6,h:o.h-4})))end(false);else if(score>=600)end(true)
 }
 function forest(dt){const s=sim,dir=Number(input.has('right'))-Number(input.has('left'));if(dir)s.facing=dir;
  s.x=clampGame(s.x+dir*145*dt,0,s.exit+15);const prev=s.y+24;s.vy+=540*dt;s.y+=s.vy*dt;s.grounded=false;
  for(const p of [...s.ground,...s.ledges])if(s.x+22>p.x&&s.x+4<p.x+p.w&&s.vy>=0&&prev<=p.y+.5&&s.y+24>=p.y){s.y=p.y-24;s.vy=0;s.jumps=0;s.grounded=true;if(s.ground.includes(p)&&s.x>p.x+12)s.savedX=p.x+15;break}
  if(!s.grounded&&s.vy>0&&s.jumps===0)s.jumps=1;
  s.camera=clampGame(s.x-130,0,s.exit-380);s.furthest=Math.max(s.furthest,s.x);
  for(const gem of s.gems)if(!gem.taken&&Math.abs(gem.x-s.x-12)<19&&Math.abs(gem.y-s.y-12)<20){gem.taken=true;s.collected++;burst(gem.x-s.camera,gem.y,'#ffbf42');beep(790)}
  score=Math.floor(s.furthest/12)+s.collected*25;if(s.y>275){if(--s.lives===0)return end(false);s.x=s.savedX;s.y=155;s.vy=0;s.jumps=0;lostLife('De volta à clareira')}
  if(s.x>=s.exit)end(true)
 }
 function paddle(dt){
  const s=sim;s.player=clampGame(s.player+(Number(input.has('down'))-Number(input.has('up')))*224*dt,22,234);
  const desired=s.vx>0?s.by+18*Math.sin(time*4):128;s.cpu=clampGame(s.cpu+clampGame(desired-s.cpu,-119*dt,119*dt),22,234);
  if(s.serveDelay>0){s.serveDelay-=dt;return}const old=s.bx;s.bx+=s.vx*dt;s.by+=s.byv*dt;
  if(s.by<5||s.by>251){s.by=clampGame(s.by,5,251);s.byv*=-1;beep(225)}
  const left=s.vx<0,px=left?32:480,py=left?s.player:s.cpu;if((left?old>=px&&s.bx<=px:old<=px&&s.bx>=px)&&Math.abs(s.by-py)<27){const ang=clampGame((s.by-py)/25,-1,1)*1.03;const speed=Math.min(330,Math.hypot(s.vx,s.byv)+18);s.vx=(left?1:-1)*speed*Math.cos(ang);s.byv=speed*Math.sin(ang);s.bx=px+(left?1:-1);burst(px,s.by,left?'#78efe3':'#ff9c68');if(left)s.returns++;beep(490)}
  s.trail.push([s.bx,s.by]);if(s.trail.length>9)s.trail.shift();
  if(s.bx<0||s.bx>512){const won=s.bx>512;if(won)s.us++;else s.them++;score=s.us*100+s.returns*10;if(s.us===5||s.them===5)return end(s.us===5);beep(won?720:180);serve(won?-1:1)}
 }
 function space(dt){
  const s=sim;s.x=clampGame(s.x+(Number(input.has('right'))-Number(input.has('left')))*205*dt,4,480);s.fire-=dt;s.enemyFire-=dt;s.inv=Math.max(0,s.inv-dt);s.formationTime+=dt;
  if(input.has('fire')&&s.fire<=0){s.shots.push({x:s.x+13,y:s.y,w:3,h:9});s.fire=.19;beep(620)}
  for(const e of s.objects){e.x=e.baseX+42*Math.sin(s.formationTime*(.7+s.wave*.12));e.y=e.baseY+s.formationTime*(1.3+s.wave*.35)+4*Math.sin(e.baseX+s.formationTime)}
  if(s.enemyFire<=0&&s.objects.length){const e=s.objects[Math.floor(Math.random()*s.objects.length)];s.bolts.push({x:e.x+9,y:e.y+10,w:4,h:8});s.enemyFire=.98-s.wave*.12}
  for(const b of s.shots){b.y-=240*dt;const idx=s.objects.findIndex(e=>intersects(b,e));if(idx>=0){const [e]=s.objects.splice(idx,1);b.y=-20;score+=30;burst(e.x+10,e.y+6,'#ff956a',18)}}
  for(const b of s.bolts){b.y+=(94+15*s.wave)*dt;if(!s.inv&&intersects(b,{x:s.x+4,y:s.y+3,w:20,h:17})){b.y=290;s.lives--;s.inv=1.2;burst(s.x+14,s.y,'#86f1ef');beep(140);if(!s.lives)return end(false);return lostLife('Reativando o escudo')}}
  s.shots=s.shots.filter(b=>b.y>-10);s.bolts=s.bolts.filter(b=>b.y<260);if(s.objects.some(e=>e.y>210))return end(false);
  if(!s.objects.length){if(s.wave===3)return end(true);wave();beep(750)}
 }
 function draw(){
  if(classic){classic.draw(time);drawStats(classic.stats());return}
  const s=sim;drawImg('sky'+id,0,0,512,256);const cam=id===0?s.scroll:id===3?s.camera:0;
  if(id===0||id===3){let offset=(cam*.45)%512;drawImg('mid'+id,-offset,0,512,256);drawImg('mid'+id,512-offset,0,512,256)}
  function soil(x,y,w,green){rect(x,y,w,48,green?'#544247':'#553d4b');rect(x,y,w,5,green?'#91bf6e':'#dc9c75');rect(x,y+5,w,4,green?'#68875d':'#ad725e');for(let a=0;a<w;a+=14){rect(x+a,y+13+(a%7),6,2,green?'#836552':'#92675c');rect(x+a+6,y+24-(a%9),4,2,'#70545a')}}
  if(id===0){soil(-cam%28,221,550,false);for(const o of s.objects){let x=o.x-cam;poly([[x,221],[x+2,221-o.h*.7],[x+o.w*.55,o.y],[x+o.w,221]],'#584355');poly([[x+2,221-o.h*.7],[x+o.w*.55,o.y],[x+o.w*.49,221]],'#c4757a');rect(x+o.w*.55,o.y+2,2,4,'#fbc988')}
   let bob=s.grounded?Math.sin(time*20)*1.4:0;sprite('rover',s.x,s.y+bob,34,25);if(s.grounded){rect(s.x+9+Math.sin(time*22)*3,217,6,4,'#503c4c');rect(s.x+20-Math.sin(time*22)*3,217,6,4,'#503c4c')}
  }else if(id===3){
   for(const p of s.ground)if(p.x-cam<512&&p.x+p.w>cam)soil(p.x-cam,p.y,p.w,true);
   for(const p of s.ledges){let x=p.x-cam;rect(x,p.y,p.w,7,'#7e604f');rect(x,p.y,p.w,3,'#c2d580');for(let j=0;j<3;j++)rect(x+8+j*16,p.y+7,3,4+j,'#57735c')}
   for(const gem of s.gems)if(!gem.taken&&gem.x>cam&&gem.x<cam+512)diamond(gem.x-cam,gem.y+Math.sin(time*3+gem.x)*2,6,'#ffac45');
   const flag=s.exit-cam;rect(flag,160,4,63,'#b7ac91');poly([[flag+4,161],[flag+27,167],[flag+4,176]],'#ffa34d');
   const bob=s.grounded&&(input.has('right')||input.has('left'))?Math.sin(time*23)*1.5:0;sprite('vix',s.x-cam,s.y+bob,34,24,s.facing<0)
  }else if(id===1){for(const [x,y,c] of [[24,s.player,'#7af2e2'],[479,s.cpu,'#ffa26b']]){rect(x-2,y-24,12,48,'#30293d');rect(x,y-22,8,44,c);rect(x+2,y-18,3,36,'#fff0cb')}
   s.trail.forEach(([x,y],i)=>{g.globalAlpha=(i+1)/23;rect(x-2,y-2,4,4,'#ffe7a9')});g.globalAlpha=1;rect(s.bx-3,s.by-3,7,7,'#fff4b9');g.font='bold 18px '+focusCanvasFont;g.textAlign='center';g.fillStyle='#f9cbab';g.fillText(s.us+'   '+s.them,256,29)
  }else{for(let j=0;j<35;j++)rect((j*139)%512,(j*47+time*(10+j%13))%256,1,2,'#a59abd');for(const e of s.objects)sprite('drone',e.x,e.y,22,14);for(const b of s.bolts)rect(b.x,b.y,3,8,'#ffa359');for(const b of s.shots){rect(b.x,b.y,3,9,'#97ffff');rect(b.x+1,b.y+8,1,4,'#4dadf8')}
   if(!s.inv||Math.floor(time*12)%2){poly([[s.x+8,s.y+17],[s.x+14,s.y+27+Math.sin(time*30)*3],[s.x+19,s.y+17]],'#ffad62');sprite('ship',s.x,s.y,28,21)}
  }
  const stat=[Math.floor(s.scroll/8)+' / 600 m',s.us+' × '+s.them,'Onda '+s.wave+'/3 · '+s.lives+' escudos',s.collected+' âmbar · '+s.lives+' vidas'][id];drawStats(stat)
 }
 function drawStats(stat){
  for(const p of particles)rect(p.x,p.y,3,2,p.color);
  const value=stat+'   •   '+score+' pts';if(scoreNode.textContent!==value)scoreNode.textContent=value
 }
 function loop(ts){if(!rig.open)return;let dt=last?Math.min((ts-last)/1000,.036):0;last=ts;
  if(phase==='play'){time+=dt;if(classic){const result=classic.step(dt,time);score=classic.score();if(result==='win'||result==='loss')end(result==='win');else if(result)lostLife(result)}else [runner,paddle,space,forest][id](dt);particles=particles.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;return p.life>0})}draw();frame=requestAnimationFrame(loop)
 }
 init();indicate(m.title,m.goal,'Iniciar partida',start);frame=requestAnimationFrame(loop);
}
