const classicMove=[['left','◀'],['jump','Saltar'],['right','▶']];
const focusClassics=[
 {title:'Fagulha: Oficina Suspensa',genre:'Plataforma',type:'PLATAFORMA',goal:'Vista o uniforme laranja, recolha os seis núcleos e ligue o elevador da oficina.',keys:'← e → para andar. Espaço ou ↑ para saltar. Recolha os núcleos nas plataformas altas.',buttons:classicMove,reel:7,create:stage=>classicPlatform(stage,false)},
 {title:'Bastião: Torre das Marés',genre:'Ação',type:'ESCALADA',goal:'Suba a torre com o caranguejo Bastião. Desvie das turbinas e alcance o farol.',keys:'← e → para se mover. Espaço ou ↑ para saltar de viga em viga.',buttons:classicMove,reel:8,create:classicTower},
 {title:'Focus Kart: Costa Neon',genre:'Corrida',type:'KART',goal:'Dispute três voltas na orla do parque contra Íris, Tito e Vega. Passe pelas faixas luminosas para carregar o turbo.',keys:'↑ ou W acelera, ↓ ou S freia, ← e → dirigem. Espaço ou Shift aciona o turbo.',buttons:[['left','◀'],['down','Frear'],['up','Acelerar'],['dash','Turbo'],['right','▶']],up:'up',space:'dash',reel:9,create:classicKart},
 {title:'Lume: Circuito Relâmpago',genre:'Plataforma',type:'VELOCIDADE',goal:'Acelere com Lume, recolha faíscas e atravesse o circuito antes que o tempo acabe.',keys:'← e → ganham velocidade. Espaço ou ↑ salta. Shift gasta uma faísca para dar um impulso.',buttons:[...classicMove,['dash','Impulso']],reel:10,create:stage=>classicPlatform(stage,true)}
];

function classicLabel(g,text,x,y,color='#fff4dd',size=10){
 g.font='bold '+size+'px '+focusCanvasFont;g.textAlign='left';g.fillStyle=color;g.fillText(text,x,y);
}

function classicScenery({g,rect,poly},theme,offset=0){
 const palettes={shop:['#261443','#9d4668','#37244f','#4f2a55','#ffc077'],
  coast:['#1a3465','#ca5871','#2d4773','#293b5f','#ffd297'],
  tower:['#0d2442','#14516b','#204059','#183145','#7be6e3'],
  fox:['#25205f','#db5e82','#4c3779','#28295c','#ffd08c']};
 const [sky,glow,far,near,sun]=palettes[theme];
 const gradient=g.createLinearGradient(0,0,0,218);
 gradient.addColorStop(0,sky);gradient.addColorStop(1,glow);
 rect(0,0,512,256,gradient);
 for(let i=0;i<26;i++)rect(((i*113-offset*.04)%512+512)%512,9+i*37%100,1+i%2,1,sun);
 for(let i=0;i<14;i++)rect(366+Math.abs(i-6)*2,39+i*4,67-Math.abs(i-6)*4,4,i>8?glow:sun);
 for(let i=-1;i<14;i++){
  const x=i*46-(offset*.18%46),h=22+(i+1)*29%54;
  rect(x,168-h,35,h,far);
  for(let j=0;j<h/9-1;j++){rect(x+6,173-h+j*8,3,2,sun);rect(x+22,173-h+j*8,3,2,glow)}
 }
 for(let i=-1;i<7;i++){
  const x=i*92-(offset*.34%92);
  poly([[x-65,219],[x+21,144+i%2*13],[x+110,222]],near);
 }
}

function classicFigure({g,rect,sprite},kind,x,y,direction,walking,time){
 if(kind==='fox'){sprite('vix',x-6,y,34,24,direction<0);return}
 g.save();g.translate(Math.round(x+(direction<0?20:0)),Math.round(y));if(direction<0)g.scale(-1,1);
 const foot=walking?Math.round(Math.sin(time*23)*3):0;
 if(kind==='tower'){
  rect(0,10,20,10,'#9b2b42');rect(3,8,14,10,'#ef674a');rect(6,6,9,4,'#ffab5a');
  rect(6,2,3,7,'#ffbd79');rect(14,2,3,7,'#ffbd79');rect(7,3,2,3,'#1c213c');rect(15,3,2,3,'#1c213c');
  rect(-3,8,5,7,'#ff8e4d');rect(19,7,5,8,'#ff8e4d');rect(2+foot,19,5,5,'#ff9659');rect(13-foot,19,5,5,'#ff9659');
 }else{
  rect(3,1,15,7,'#ff812b');rect(1,7,19,3,'#ffbc54');rect(12,4,4,3,'#fff0b4');
  rect(6,10,11,7,'#a55b4c');rect(8,10,9,4,'#203448');rect(14,11,4,2,'#91f3ea');
  rect(2,15,14,7,'#f57526');rect(5,14,2,7,'#ffcd68');rect(15,15,5,5,'#ffbc74');
  rect(3+foot,21,7,3,'#251d3a');rect(12-foot,21,7,3,'#251d3a');
 }
 g.restore();
}

function classicPlatform(stage,fast){
 const {rect,poly,g,input,burst,diamond}=stage;
 const length=fast?3080:2450,required=fast?0:6,limit=48;
 const ground=[],ledges=[],items=[],hazards=[];
 for(let i=0,x=0;x<length;i++){
  const width=fast?276+i%3*28:236+i%3*22;
  ground.push({x,y:219,w:width,h:37});
  ledges.push({x:x+72,y:166-i%3*8,w:fast?95:81,h:8});
  if(fast){for(let j=0;j<4;j++)items.push({x:x+116+j*23,y:198})}
  else if(i<required)items.push({x:x+115,y:ledges.at(-1).y-13});
  if(fast&&i>0&&x+197<length)hazards.push({x:x+(i%3===0?191:64),y:205,w:21,h:14,spring:i%3===0});
  x+=width+(fast?44+i%3*13:35+i%3*11);
 }
 const platforms=[...ground,...ledges];
 const exit=ground.at(-1).x+ground.at(-1).w-41;
 let s;
 function reset(){
  s={x:34,y:195,vy:0,vx:0,ground:true,camera:0,face:1,lives:3,bag:0,charge:0,furthest:34,safe:34,inv:0,dash:0,clock:0};
  for(const item of items)item.taken=false;
 }
 function press(action){
  if(action==='jump'&&s.ground){s.vy=fast?-240:-298;s.ground=false;beep(408)}
  if(action==='dash'&&fast&&s.charge>0&&s.dash<=0){s.charge--;s.dash=.42;s.vx=s.face*345;beep(720)}
 }
 function step(dt,time){
  s.clock=time;s.inv=Math.max(0,s.inv-dt);s.dash=Math.max(0,s.dash-dt);
  const dir=Number(input.has('right'))-Number(input.has('left'));
  if(dir&&s.dash<=0)s.face=dir;
  if(s.dash<=0){
   const target=dir*(fast?248:151);
   s.vx+=clampGame(target-s.vx,-dt*(fast?510:1350),dt*(fast?510:1350));
  }
  const old=s.y+24;s.x=clampGame(s.x+s.vx*dt,0,exit+18);s.vy+=640*dt;s.y+=s.vy*dt;s.ground=false;
  if(s.vy>=0){
   const p=platforms.find(p=>s.x+16>p.x&&s.x+4<p.x+p.w&&old<=p.y+.5&&s.y+24>=p.y);
   if(p){s.y=p.y-24;s.vy=0;s.ground=true;if(p.y===219&&s.x>p.x+26)s.safe=p.x+25}
  }
  s.camera=clampGame(s.x-151,0,exit-394);s.furthest=Math.max(s.furthest,s.x);
  for(const item of items)if(!item.taken&&Math.abs(item.x-s.x-10)<18&&Math.abs(item.y-s.y-12)<17){
   item.taken=true;s.bag++;s.charge=Math.min(5,s.charge+1);burst(item.x-s.camera,item.y,fast?'#91fff5':'#ffe08a',9);beep(740);
  }
  if(fast&&time>=limit)return 'loss';
  const hazard=hazards.find(h=>intersects(h,{x:s.x+5,y:s.y+7,w:13,h:17}));
  if(hazard?.spring&&s.vy>=0){s.y=hazard.y-24;s.vy=-330;s.ground=false;beep(650)}
  if(s.y>270||hazard&&!hazard.spring&&!s.inv&&!s.dash){
   if(--s.lives===0)return 'loss';
   s.x=s.safe;s.y=194;s.vx=s.vy=s.dash=0;s.camera=clampGame(s.x-151,0,exit-394);s.inv=1.1;return 'Voltando ao último trecho';
  }
  if(s.x>=exit&&s.bag>=required)return 'win';
 }
 function draw(time){
  classicScenery(stage,fast?'fox':'shop',s.camera);
  for(const p of platforms){
   const x=p.x-s.camera;if(x>512||x+p.w<0)continue;
   rect(x,p.y,p.w,p.h,fast?'#293f66':'#442945');
   rect(x,p.y,p.w,3,fast?'#64e3b5':'#ffab54');
   for(let j=4;j<p.w;j+=18){rect(x+j,p.y+5,9,2,fast?'#258582':'#946353');if(p.h>8)rect(x+j+4,p.y+14,3,7,'#6a5582')}
  }
  for(const h of hazards){
   const x=h.x-s.camera;if(x<-25||x>512)continue;
   if(h.spring){rect(x,h.y+3,h.w,10,'#156663');rect(x-2,h.y,h.w+4,4,'#7cf3ed')}
   else{rect(x,h.y+9,h.w,5,'#8a3152');for(let j=0;j<3;j++)poly([[x+j*7,h.y+10],[x+j*7+4,h.y],[x+j*7+7,h.y+10]],'#ff7976')}
  }
  for(const item of items)if(!item.taken&&Math.abs(item.x-s.camera-256)<270)diamond(item.x-s.camera,item.y+Math.sin(time*4+item.x)*2,6,fast?'#65e2e9':'#ff9d41');
  const x=exit-s.camera,open=s.bag>=required;
  if(x<525){rect(x,165,26,54,'#262b54');rect(x+4,171,18,48,open?'#58c7a2':'#8a435b');rect(x+9,179,8,4,open?'#d5ffe4':'#ffc083');classicLabel(g,fast?'META':open?'LIGADO':'SEM ENERGIA',x-12,158)}
  if(s.dash>0)for(let j=1;j<=4;j++)rect(s.x-s.camera-s.face*j*9,s.y+8+j,8,2,'#78f5f0');
  if(!s.inv||Math.floor(time*12)%2)classicFigure(stage,fast?'fox':'shop',s.x-s.camera,s.y,s.face,s.ground&&Math.abs(s.vx)>20,time);
 }
 return {reset,press,step,draw,score:()=>Math.floor(s.furthest/9)+s.bag*(fast?12:60),
  stats:()=>fast?Math.max(0,Math.ceil(limit-s.clock))+' s · '+s.charge+' cargas · '+s.lives+' vidas':s.bag+'/6 núcleos · '+s.lives+' vidas'};
}

function classicTower(stage){
 const {g,rect,poly,input,diamond}=stage;
 const floors=[{x:58,y:222,w:399},...Array.from({length:16},(_,i)=>({
  x:[241,327,245,164,82,161,243,326][i%8],y:172-i*49,w:108
 }))];
 let s;
 function reset(){s={x:275,y:198,vy:0,camera:0,ground:true,floor:0,checkpoint:0,lives:3,face:1,shells:0,inv:0};floors.forEach(p=>p.taken=false)}
 function press(action){if(action==='jump'&&s.ground){s.vy=-271;s.ground=false;beep(380)}}
 function turbine(p,i,time){return p.x+53+18*Math.sin(time*(1.35+i%4*.24)+i)}
 function step(dt,time){
  const dir=Number(input.has('right'))-Number(input.has('left'));
  if(dir)s.face=dir;
  s.x=clampGame(s.x+dir*165*dt,24,466);
  s.inv=Math.max(0,s.inv-dt);
  const prev=s.y+24;s.vy+=595*dt;s.y+=s.vy*dt;s.ground=false;
  if(s.vy>=0){
   const i=floors.findIndex(p=>s.x+17>p.x&&s.x+3<p.x+p.w&&prev<=p.y+.5&&s.y+24>=p.y);
   if(i>=0){
    s.y=floors[i].y-24;s.vy=0;s.ground=true;s.floor=Math.max(s.floor,i);
    if(i%4===0)s.checkpoint=Math.max(s.checkpoint,i);
    if(i===floors.length-1)return 'win';
    if(i&&i%3===1&&!floors[i].taken){floors[i].taken=true;s.shells++;beep(730)}
   }
  }
  s.camera=Math.min(s.camera,s.y-104,0);
  const hit=floors.some((p,i)=>i>0&&i%3===2&&intersects({x:turbine(p,i,time)-7,y:p.y-19,w:14,h:14},{x:s.x+5,y:s.y+5,w:12,h:16}));
  if(s.y-s.camera>268||hit&&!s.inv){
   if(--s.lives===0)return 'loss';
   const p=floors[s.checkpoint];s.x=p.x+46;s.y=p.y-24;s.camera=Math.min(0,s.y-104);s.vy=0;s.ground=true;s.inv=1.1;
   return 'De volta à viga segura';
  }
 }
 function draw(time){
  classicScenery(stage,'tower');
  for(const x of [48,186,322,454]){
   rect(x,0,9,256,'#20334b');rect(x,0,2,256,'#519394');
   for(let j=0;j<7;j++){const y=j*43+(-s.camera%43)-43;rect(x+2,y,6,4,'#d1806a')}
  }
  floors.forEach((p,i)=>{
   const y=p.y-s.camera;if(y<-28||y>260)return;
   rect(p.x,y,p.w,9,'#284357');rect(p.x,y,p.w,3,i%4===0?'#ffd39a':'#71cadd');
   for(let j=8;j<p.w-5;j+=14)poly([[p.x+j,y+4],[p.x+j+5,y+4],[p.x+j+9,y+8],[p.x+j+4,y+8]],'#648a9e');
   if(i!==0&&i%3===2){
    const x=turbine(p,i,time);rect(x-6,y-18,12,12,'#ef766c');
    const a=time*12;poly(Array.from({length:8},(_,k)=>{const r=k%2?4:9,t=a+k*Math.PI/4;return [x+r*Math.cos(t),y-12+r*Math.sin(t)]}),'#ffd5a1');
   }
   if(i!==0&&i<16&&i%3===1&&!p.taken)diamond(p.x+p.w/2,y-12,5,'#a6f6ee');
   if(i===16){rect(p.x+85,y-27,8,27,'#d2e0e9');rect(p.x+82,y-33,14,7,'#ffd389');classicLabel(g,'FAROL',p.x+20,y-16)}
  });
  if(!s.inv||Math.floor(time*12)%2)classicFigure(stage,'tower',s.x,s.y-s.camera,s.face,s.ground&&(input.has('left')||input.has('right')),time);
 }
 return {reset,press,step,draw,score:()=>s.floor*50+s.shells*35,stats:()=>s.floor+'/16 vigas · '+s.lives+' vidas'};
}

function classicKart(stage){
 const {g,rect,poly,input}=stage;
 const lapLength=2100,raceLength=3*lapLength,view=490;
 const opponents=[['Íris','#ed61bb',136,-.5],['Tito','#66d8fb',129,.05],['Vega','#d4ef6c',123,.53]];
 const pads=[{z:335,x:-.52},{z:880,x:.52},{z:1350,x:0},{z:1770,x:-.40}];
 let s;
 function reset(){
  s={z:0,x:0,speed:0,turbo:1,surge:0,clock:0,rivals:opponents.map(([name,color,speed,lane],i)=>({name,color,speed,lane,z:65-i*24,x:lane})),position:4,struck:new Set()};
 }
 function press(action){if(action==='dash'&&s.turbo&&s.surge<=0){s.turbo--;s.surge=1.35;beep(610)}}
 function bend(z){return Math.sin(z/lapLength*Math.PI*4)*.68+Math.sin(z/lapLength*Math.PI*2)*.30}
 function step(dt,time){
  s.clock=time;s.surge=Math.max(0,s.surge-dt);
  const steer=Number(input.has('right'))-Number(input.has('left'));
  const oldZ=s.z,offroad=Math.abs(s.x)>1.04;
  const top=offroad?87:s.surge>0?232:169;
  const target=input.has('down')?44:input.has('up')||s.surge>0?top:0;
  s.speed+=clampGame(target-s.speed,-dt*(input.has('down')?250:110),dt*104);
  s.z+=s.speed*dt;
  s.x=clampGame(s.x+(steer*(.35+s.speed/98)-bend(s.z)*s.speed/550)*dt,-1.48,1.48);
  const lap=Math.floor(oldZ/lapLength);
  for(const pad of pads){
   const absolute=pad.z+lap*lapLength;
   if(oldZ<absolute&&s.z>=absolute&&Math.abs(s.x-pad.x)<.28){s.turbo=Math.min(3,s.turbo+1);beep(770)}
  }
  for(const rival of s.rivals){
   rival.x=rival.lane+Math.sin(time*(.66+rival.lane*.2)+rival.lane*6)*.23;
   if(rival.z<raceLength)rival.z+=dt*(rival.speed+7*Math.sin(time*.43+rival.lane*4));
   const close=Math.abs(rival.z-s.z)<18&&Math.abs(rival.x-s.x)<.23;
   if(close&&!s.struck.has(rival.name)){s.speed*=.78;s.struck.add(rival.name);beep(150)}
   if(!close)s.struck.delete(rival.name);
  }
  s.position=1+s.rivals.filter(r=>r.z>s.z||r.z>=raceLength).length;
  if(s.z>=raceLength)return s.position===1?'win':'loss';
  if(time>=75)return 'loss';
 }
 function project(d,lane=0){
  const p=1-clampGame(d/view,0,1),w=10+p*p*160;
  return {x:256+bend(s.z+d)*p*(1-p)*365+lane*w,y:87+p*p*145,w};
 }
 function stripe(a,b,start,end,color){poly([[a.x+a.w*start,a.y],[a.x+a.w*end,a.y],[b.x+b.w*end,b.y],[b.x+b.w*start,b.y]],color)}
 function kart(x,y,size,color,accent){
  rect(x-size*.52,y-size*.17,size*1.04,size*.22,'#21162d');
  rect(x-size*.53,y-size*.20,size*.24,size*.28,'#1a1b26');rect(x+size*.29,y-size*.20,size*.24,size*.28,'#1a1b26');
  rect(x-size*.36,y-size*.48,size*.72,size*.44,color);rect(x-size*.25,y-size*.52,size*.50,size*.31,'#30435d');
  rect(x-size*.14,y-size*.66,size*.28,size*.25,accent);rect(x-size*.32,y-size*.23,size*.64,size*.11,'#ffd09a');
  rect(x-size*.27,y-size*.11,size*.13,size*.08,'#ff6066');rect(x+size*.14,y-size*.11,size*.13,size*.08,'#ff6066');
 }
 function draw(time){
  classicScenery(stage,'coast',s.z);
  rect(0,88,512,168,'#154d64');
  for(let d=view;d>0;d-=10){
   const a=project(d),b=project(d-10),band=Math.floor((s.z+d)/36)%2===0;
   rect(0,a.y,512,b.y-a.y+1,band?'#18647c':'#23536e');
   stripe(a,b,-1.11,1.11,band?'#ff9c65':'#ffd3ab');stripe(a,b,-1,1,band?'#312d52':'#3c375b');
   if(band){stripe(a,b,-.339,-.32,'#afa0c2');stripe(a,b,.32,.339,'#afa0c2')}
  }
  const markers=[];
  for(let lap=Math.floor(s.z/lapLength);lap<=Math.floor((s.z+view)/lapLength);lap++){
   for(const pad of pads)markers.push({d:pad.z+lap*lapLength-s.z,lane:pad.x,pad:true});
   if(lap>0)markers.push({d:lap*lapLength-s.z,finish:true});
  }
  markers.push(...s.rivals.map(rival=>({d:rival.z-s.z,rival})));
  for(const marker of markers.sort((a,b)=>b.d-a.d)){
   if(marker.d<0||marker.d>view)continue;
   const a=project(marker.d+12),b=project(marker.d-5);
   if(marker.pad){stripe(a,b,marker.lane-.23,marker.lane+.23,'#4edecb');stripe(a,b,marker.lane-.08,marker.lane+.08,'#edffbc')}
   if(marker.finish){for(let i=0;i<12;i++)stripe(a,b,-1+i/6,-1+(i+1)/6,i%2?'#faf0d3':'#23182d')}
   if(marker.rival){const r=marker.rival,p=project(marker.d,r.x);kart(p.x,p.y,p.w*.29+4,r.color,'#ffd6ab')}
  }
  const x=project(0,s.x).x;
  if(s.surge>0)for(let i=0;i<6;i++)rect(x-24+(i*17)%49,224+(i*7+time*90)%28,2,7,'#79fff2');
  kart(x,228,49,'#fb8036','#ffd083');
  classicLabel(g,s.rivals.map(r=>r.name+' '+(Math.abs(r.z-s.z)<22?'=':r.z>s.z?'↑':'↓')).join('   '),13,19,'#fff2cf');
  classicLabel(g,s.clock>=75?'TEMPO ESGOTADO':s.z>=raceLength?'CHEGADA  '+s.position+'º':Math.ceil(s.speed*.9)+' km/h',409,19,'#fff2cf');
 }
 return {reset,press,step,draw,score:()=>Math.floor(Math.min(s.z,raceLength)/10)+(s.z>=raceLength?(5-s.position)*125:0),
  stats:()=>Math.min(3,Math.floor(s.z/lapLength)+1)+'/3 voltas · '+s.position+'º lugar · '+s.turbo+' turbo · '+Math.max(0,Math.ceil(75-s.clock))+' s'};
}
