// The eight games share a cabinet shell. Each cartridge manages its own rules and input.
const cartridges=[
 ['Central de Pacotes','REDES','#66e2ec','Encaminhe 12 pacotes aos servidores do mapa diário. Gire a conexão e despache. A fila continua chegando enquanto você decide.'],
 ['Pixel Studio','INTERFACES','#f5a1df','Monte três telas de loja. Ajuste as colunas, a ordem do conteúdo e o botão. Teste cada projeto no aparelho indicado.'],
 ['Bug Hunter','PROGRAMAÇÃO','#9ce7ac','Programe o robô para chegar ao chip sem cair nos bloqueios. Execute sua sequência, observe o caminho e corrija o programa.'],
 ['Firewall Neon','SEGURANÇA','#9faeff','Cuide da portaria digital. Compare as credenciais, a tarefa e as permissões antes de liberar, confirmar ou bloquear um pedido.'],
 ['Sprint de Produto','PRODUTO','#ffb674','Você tem cinco dias para lançar uma melhoria. Distribua o tempo entre pesquisa, protótipo, teste e desenvolvimento.'],
 ['Feira de Deals','VENDAS','#ffcc6f','Atenda três clientes da feira. Faça até duas perguntas e negocie uma solução com preço e margem suficientes.'],
 ['Mina de Dados','ANÁLISE','#88ebcc','Limpe os registros, selecione os períodos e calcule o crescimento. Depois indique a loja que avançou mais.'],
 ['Órbita Magnética','PRECISÃO','#c5a6ff','Segure o comando para girar ao redor do planeta. Solte quando a mira apontar para o próximo astro. Faça seis transferências com três sondas.']
, ['Reator Prisma','BLOCOS EM QUEDA','#75e4ea','Mova e gire cápsulas de energia. Ligue três cristais de símbolo igual para descarregar o reator. Use as setas, espaço para soltar ou os botões da máquina.']
];
const packetDay=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Fortaleza'}).format(new Date()).replaceAll('-','');
function labGallery(){return '<div class="labShelf">'+cartridges.map(([name,type,color],i)=>'<button class="labCard" style="--lab:'+color+'" onclick="openLab('+i+')"><img src="lab/art'+i+'.png" alt=""><small>'+type+'</small><strong>'+name+'</strong></button>').join('')+'</div>'}
let releaseLab=()=>{};
function openLab(i){
 releaseLab();const [title,type,color,help]=cartridges[i],dialog=document.getElementById('labDialog'),area=dialog.querySelector('.labArea'),hud=dialog.querySelector('.labHud'),events=new AbortController();
 let active=true,dispose=()=>{},busy=false;const day=packetDay();
 dialog.style.setProperty('--lab',color);dialog.querySelector('h2').textContent=title;dialog.querySelector('small').textContent=type;
 if(!dialog.open)dialog.showModal();
 const listen=(n,k,f)=>n.addEventListener(k,f,{signal:events.signal});
 function close(){active=false;stopReel();dispose();events.abort()}releaseLab=close;listen(dialog,'close',close);
 function intro(){hud.textContent='';area.innerHTML='<div class="labIntro"><img alt="" src="lab/art'+i+'.png"><p>'+help+'</p><button class="primary">Iniciar partida</button></div>';area.querySelector('button').onclick=start}
 function start(){dispose();dispose=()=>{};busy=false;area.innerHTML='<div class="labCinema"></div>';hud.textContent='';arcadeReel(area.firstChild,7+i,'intro',launch)}
 function launch(){area.innerHTML='';const cleanup=gameDrivers[i]({area,hud,done,alive:()=>active&&!busy,day});if(cleanup)dispose=cleanup}
 function done(points,message,win=true){
  if(!active||busy)return;busy=true;dispose();dispose=()=>{};if(win)jingle(true);const key=i===0?'packet-'+day:'lab-'+i;recordGame(key,points);
  hud.textContent='';if(!win){area.innerHTML='<div class="labCinema"></div>';arcadeReel(area.firstChild,7+i,'loss',result)}else result();function result(){area.innerHTML='<div class="labResult"><img alt="" src="lab/art'+i+'.png"><small>'+ (win?'MISSÃO CONCLUÍDA':'FIM DE PARTIDA')+'</small><h3>'+ (i===0?'Turno encerrado':points+' pontos')+'</h3><p></p><button class="primary">Jogar novamente</button></div>';area.querySelector('p').textContent=message;area.querySelector('button').onclick=start}
 }
 intro()
}
const action=(s,v)=>'<button data-v="'+v+'">'+s+'</button>';
function bindActions(area,fn){for(const b of area.querySelectorAll('[data-v]'))b.onclick=()=>fn(b.dataset.v)}
function packetGame({area,hud,done,day}){
 let seed=Number(day);const roll=()=>{seed=seed*16807%2147483647;return seed%3};
 const types=['◆ Banco','▲ Mídia','● Mensagens'],queue=Array.from({length:12},roll);let route=0,processed=0,arrived=1,hits=0,wait=0,elapsed=0,prev=performance.now(),msg='',timer;
 // From the seventh dispatch, one physical port changes its destination (maintenance).
 function ports(){return processed<6?[0,1,2]:[2,0,1]}
 function draw(){
  const pending=queue.slice(processed,arrived);hud.textContent='Mapa '+day.slice(6)+'/'+day.slice(4,6)+' · '+hits+' entregas · '+processed+'/12 processados';
  area.innerHTML='<div class="packetBoard"><div><small>FILA DE ENTRADA</small><div class="packets">'+pending.map(n=>'<b class="pk pk'+n+'">'+types[n]+'</b>').join('')+(pending.length?'':'Aguardando pacote…')+'</div></div><div class="routing"><strong>↳ Porta '+(route+1)+'</strong><div>'+ports().map((n,k)=>'<span class="'+(k===route?'routed':'')+'">'+(k+1)+' · '+types[n]+'</span>').join('')+'</div></div></div><p>'+ (msg||'Combine o símbolo do primeiro pacote com o servidor de destino.')+'</p><div class="labActions">'+action('↻ Girar conexão','rotate')+'<button data-v="send" '+(pending.length?'':'disabled')+'>Despachar pacote</button></div>';bindActions(area,v=>{if(v==='rotate'){route=(route+1)%3;beep(360)}else if(processed<arrived){const correct=ports()[route]===queue[processed];if(correct)hits++;wait+=Math.max(0,elapsed-processed*2);processed++;msg=correct?'Pacote entregue.':'Destino incorreto. O pacote foi descartado.';jingle(correct);if(processed===6)msg+=' Manutenção: as portas mudaram. Confira o painel.';if(processed===12)return finish()}draw()})
 }
 function finish(){const ms=Math.min(999999,Math.round(wait*1000));done(hits?hits*1000000+999999-ms:0,hits+' entregas corretas. Espera acumulada: '+wait.toFixed(1)+' s. O ranking diário prioriza entregas e depois a menor espera.',hits>0)}
 draw();timer=setInterval(()=>{const now=performance.now();if(!document.hidden)elapsed+=(now-prev)/1000;prev=now;const next=Math.min(12,1+Math.floor(elapsed/2));if(next!==arrived){arrived=next;draw()}if(elapsed>=48)finish()},120);return ()=>clearInterval(timer)
}
function studioGame({area,hud,done}){
 const briefs=[['Celular compacto',210,1,'Preço','Comprar'],['Tablet da vitrine',310,2,'Foto','Reservar'],['Celular de retirada',220,1,'Estoque','Retirar']];
 let stage=0,total=0,chosen,checks=0;
 function begin(){chosen=[3,'Nome','Detalhes'];checks=0;draw()}
 function draw(report=''){let [device,w,cols,first,cta]=briefs[stage];hud.textContent='Projeto '+(stage+1)+'/3 · '+total+' pontos';
 const field=(label,opts,k)=>'<label>'+label+'<select data-k="'+k+'">'+opts.map(o=>'<option '+(chosen[k]===o?'selected':'')+'>'+o+'</option>').join('')+'</select></label>';
 area.innerHTML='<div class="studioSplit"><div><small>BRIEFING</small><h3>'+device+'</h3><p>Use '+cols+' coluna(s), dê destaque a '+first.toLowerCase()+' e ofereça a ação “'+cta+'”.</p>'+field('Colunas',[1,2,3],0)+field('Destaque',['Nome','Preço','Foto','Estoque'],1)+field('Botão',['Detalhes','Comprar','Reservar','Retirar'],2)+'</div><div class="previewPhone" style="width:'+w+'px"><small>LOJA FOCUS</small><div style="grid-template-columns:repeat('+chosen[0]+',minmax(0,1fr))">'+['Fone','Teclado','Controle'].map((name,k)=>'<article><b>'+({'Nome':name,'Preço':['R$ 80','R$ 120','R$ 95'][k],'Foto':'◈','Estoque':(k+3)+' un.'}[chosen[1]])+'</b><span>'+name+'</span><em>'+chosen[2]+'</em></article>').join('')+'</div></div></div><p role="status">'+report+'</p>'+action('Testar no aparelho','test');
 area.querySelectorAll('select').forEach(s=>s.onchange=()=>{chosen[Number(s.dataset.k)]=s.dataset.k==='0'?Number(s.value):s.value;draw()});bindActions(area,()=>{checks++;const errors=[chosen[0]!==cols?'Quantidade de colunas':null,chosen[1]!==first?'Conteúdo em destaque':null,chosen[2]!==cta?'Ação principal':null].filter(Boolean);if(errors.length){beep(190);draw('Ajuste: '+errors.join(' · '));return}total+=Math.max(40,110-checks*10);jingle(true);if(++stage===3)done(total,'Três vitrines aprovadas no teste de interface.');else begin()})
 }begin()
}
function bugGame({area,hud,done,alive}){
 const maps=[['S..#','##.G','....'],['S#..','...#','##.G'],['S..#','.#.#','.#.G']];
 const faulty=[['→','↓','→','↓'],['→','→','↓','→','↓'],['→','→','↓','→','→']];let selected=-1,level=0,program=[...faulty[0]],path=[],attempts=0,total=0,playing=false,timer,position=[0,0],message='';
 const moves={'→':[1,0],'←':[-1,0],'↑':[0,-1],'↓':[0,1]};
 function draw(){const map=maps[level];hud.textContent='Circuito '+(level+1)+'/3 · '+total+' pontos';area.innerHTML='<div class="bugMap">'+map.flatMap((line,y)=>[...line].map((v,x)=>'<span class="'+(v==='#'?'wall':path.includes(x+','+y)?'visited':'')+'">'+(position[0]===x&&position[1]===y?'▣':v==='G'?'◆':'')+'</span>')).join('')+'</div><div class="program">'+(program.map((cmd,j)=>'<button data-v="edit'+j+'" aria-label="Editar comando '+(j+1)+'" aria-pressed="'+(selected===j)+'">'+cmd+'</button>').join(' ')||'Programa vazio')+'</div><div class="labActions">'+Object.keys(moves).map(k=>action(k,k)).join('')+action('Desfazer','undo')+action('Executar','run')+'</div><p role="status">'+(message||'Teste o programa com defeito. Toque em um comando e em uma seta para substituí-lo, ou acrescente uma seta ao final.')+'</p>';area.querySelectorAll('button').forEach(b=>b.disabled=playing);bindActions(area,v=>{if(v==='run'){if(program.length)execute();return}if(v.startsWith('edit')){const j=Number(v.slice(4));selected=selected===j?-1:j;draw();return}if(v==='undo'){program.pop();selected=-1}else if(selected>=0){program[selected]=v;selected=-1}else if(program.length<12)program.push(v);position=[0,0];path=[];draw()})}
 function execute(){playing=true;attempts++;position=[0,0];path=[];let k=0;message='Executando…';draw();
 const tick=()=>{if(!alive())return;const [dx,dy]=moves[program[k++]];let x=position[0]+dx,y=position[1]+dy,v=maps[level][y]?.[x];if(!v||v==='#'){playing=false;message='Bloqueio no comando '+k+'. Revise a sequência.';beep(180);draw();return}position=[x,y];path.push(x+','+y);beep(400+k*24);
 if(v==='G'){total+=Math.max(35,110-attempts*10);playing=false;if(++level===maps.length)return done(total,'Os três chips foram recuperados.');attempts=0;position=[0,0];selected=-1;program=[...faulty[level]];path=[];message='Chip recuperado. Programe o próximo circuito.';draw();return}
 if(k>=program.length){playing=false;message='Programa terminou antes do chip.';draw();return}draw();timer=setTimeout(tick,250)};timer=setTimeout(tick,220)
 }draw();return ()=>clearTimeout(timer)
}
const gateTickets=[
 ['Professora Lia','Consultar a turma A','Leitura da turma A','Credencial confirmada',0,'A tarefa está coberta pela permissão de leitura.'],
 ['Monitor Rui','Alterar todas as notas','Consulta de horários','Credencial confirmada',2,'Editar notas excede a permissão do monitor.'],
 ['Suporte Sol','Revisar os tablets','Manutenção dos tablets','Identidade pendente',1,'A função é compatível, mas a identidade precisa de confirmação.'],
 ['Visitante Leo','Exportar contatos','Acesso ao catálogo','Credencial confirmada',2,'O catálogo não dá acesso aos contatos.'],
 ['Editora Bia','Publicar a aula','Publicação de aulas','Credencial confirmada',0,'A autorização inclui publicar aulas.'],
 ['Instrutor Tom','Consultar a turma B','Leitura da turma B','Identidade pendente',1,'Confirme a identidade antes de liberar a consulta.']
];
function firewallGame({area,hud,done}){
 const tickets=shuffle(gateTickets);let n=0,points=0;function draw(){const t=tickets[n];hud.textContent='Posto '+(n+1)+'/6 · '+points+' pontos';area.innerHTML='<div class="passCard"><small>CREDENCIAL DIGITAL</small><h3>'+t[0]+'</h3><dl>'+['Pedido','Permissão','Validação'].map((v,i)=>'<dt>'+v+'</dt><dd>'+t[i+1]+'</dd>').join('')+'</dl></div><div class="labActions">'+['Liberar','Confirmar identidade','Bloquear'].map((v,i)=>action(v,i)).join('')+'</div><p role="status"></p>';
 bindActions(area,v=>{const ok=Number(v)===t[4];if(ok)points+=100;jingle(ok);area.querySelector('.labActions').innerHTML=action(n===5?'Ver resultado':'Próxima credencial','next');area.querySelector('[role=status]').textContent=(ok?'Decisão correta. ':'Revise o acesso. ')+t[5];bindActions(area,()=>{if(++n===tickets.length)done(points,'Você avaliou seis pedidos. Cada decisão correta vale 100 pontos.',points>=300);else draw()})})}draw()
}
function sprintGame({area,hud,done}){
 const projects=[['Primeira aula','Alunos abandonam o curso ao procurar a primeira atividade.','A turma não identifica onde começar.','Entrada guiada','Novo avatar'],['Entrega no bairro','Compradores desistem antes de confirmar o pedido.','O prazo de entrega aparece tarde demais.','Prazo visível','Animação do carrinho'],['Agenda da equipe','Participantes perdem a reunião mesmo após consultar a agenda.','O horário não informa o fuso.','Fuso explícito','Tema colorido']];
 let level=0,days,log,research,prototype,test,built,target,total=0;
 function begin(){days=5;log=[];research=prototype=test=built=false;target=1;draw()}
 function draw(){const p=projects[level];hud.textContent='Sprint '+(level+1)+'/3 · '+days+' dias restantes · '+total+' pontos';area.innerHTML='<div class="sprintBoard"><small>PROJETO</small><h3>'+p[0]+'</h3><p>'+p[1]+'</p><div class="dayDots">'+Array.from({length:5},(_,k)=>'<i class="'+(k<5-days?'spent':'')+'"></i>').join('')+'</div><label>Solução em desenvolvimento<select><option value="0">'+p[3]+'</option><option value="1">'+p[4]+'</option></select></label><ol>'+log.map(s=>'<li>'+s+'</li>').join('')+'</ol></div><div class="labActions">'+['Entrevistar','Prototipar','Testar','Desenvolver','Lançar'].map((s,i)=>action(s,i)).join('')+'</div>';
 const select=area.querySelector('select');select.value=target;select.disabled=built;select.onchange=()=>{target=Number(select.value);prototype=test=false;log.push('Solução alterada. O protótipo precisa refletir a escolha.');draw()};
 const b=area.querySelectorAll('button');b[0].disabled=research||!days;b[1].disabled=prototype||!days||built;b[2].disabled=!prototype||test||!days;b[3].disabled=built||days<2;b[3].textContent='Desenvolver · 2 dias';b[4].disabled=!built&&days>=2;
 bindActions(area,v=>{const k=Number(v);if(k===4){const users=built?(target===0?55:15)+(research?10:0)+(prototype?10:0)+(test?15:0):0;total+=users;area.innerHTML='<h3>'+users+' de 100 usuários concluíram a tarefa</h3><p>'+(!built?'O sprint terminou sem uma entrega funcional.':target===0?'A solução atende à dificuldade observada.':'A entrega não resolveu a dificuldade central.')+' '+p[2]+'</p>'+action(level===2?'Ver resultado':'Próximo sprint','next');bindActions(area,()=>{if(++level===3)done(total,'Resultado acumulado dos três lançamentos: '+total+' tarefas concluídas.',total>0);else begin()});return}days-=k===3?2:1;
 if(k===0){research=true;log.push('Entrevista: '+p[2])}if(k===1){prototype=true;log.push('Protótipo montado para '+p[3+target]+'.')}if(k===2){test=true;log.push(target===0?'Teste: a pessoa completou o fluxo.':'Teste: a mudança não removeu a dificuldade.')}if(k===3){built=true;log.push('Versão funcional pronta para lançamento.')}beep(460);draw()})
 }begin()
}
const buyers=[
 ['Ateliê Caju','Organizar contatos','CRM',240,'Os pedidos ficam espalhados em conversas.'],
 ['Estúdio Maré','Mostrar horários','Agenda',160,'Clientes pedem confirmação de horário várias vezes.'],
 ['Oficina Jatobá','Controlar peças','Estoque',320,'Já vendemos peças que tinham acabado.']
];
function dealsGame({area,hud,done}){
 const queue=shuffle(buyers),offers=['CRM','Agenda','Estoque'],cost=[95,60,145],prices=[120,160,200,240,280,320,360];let n=0,total=0,asked,product,price,notes;
 function begin(){asked=new Set();product=0;price=200;notes=[];draw()}
 function draw(){const t=queue[n];hud.textContent='Cliente '+(n+1)+'/3 · Margem acumulada '+total;area.innerHTML='<div class="dealDesk"><small>ESTANDE COMERCIAL</small><h3>'+t[0]+'</h3><p>“Tenho uma operação pequena e quero organizá-la melhor.”</p><div class="labActions">'+['Qual a dificuldade?','Qual o orçamento?','O que espera melhorar?'].map((v,k)=>'<button data-v="'+k+'" '+(asked.has(k)||asked.size===2?'disabled':'')+'>'+v+'</button>').join('')+'</div><p>'+notes.join('<br>')+'</p></div><div class="offerFields"><label>Solução<select class="sol">'+offers.map((v,k)=>'<option value="'+k+'">'+v+'</option>').join('')+'</select></label><label>Preço da proposta<select class="price">'+prices.map(v=>'<option value="'+v+'">R$ '+v+'</option>').join('')+'</select></label></div><p>Custo da entrega: R$ '+cost[product]+'. Margem se fechar: R$ '+(price-cost[product])+'.</p>'+action('Apresentar proposta','offer');
 const sol=area.querySelector('.sol'),pr=area.querySelector('.price');sol.value=product;pr.value=price;sol.onchange=()=>{product=Number(sol.value);draw()};pr.onchange=()=>{price=Number(pr.value);draw()};
 bindActions(area,v=>{if(v!=='offer'){const k=Number(v);asked.add(k);notes.push([t[4],'“Consigo investir até R$ '+t[3]+ '.”','“Meu objetivo é '+t[1].toLowerCase()+ '.”'][k]);draw();return}const fit=offers[product]===t[2],ok=fit&&price<=t[3]&&price>cost[product];if(ok)total+=price-cost[product];jingle(ok);area.innerHTML='<h3>'+(ok?'Negócio fechado!':'Proposta recusada')+'</h3><p>'+ (ok?'A solução atende ao cliente. Margem obtida: R$ '+(price-cost[product])+'.':!fit?'O cliente precisava de '+t[2]+'.':price>t[3]?'O preço ultrapassou o orçamento disponível.':'O preço não cobre a operação.')+'</p>'+action(n===2?'Fechar a feira':'Atender próximo cliente','next');bindActions(area,()=>{if(++n===3)done(total,'Margem total dos contratos fechados: R$ '+total+'.',total>0);else begin()})})
 }begin()
}
function mineGame({area,hud,done}){
 const batches=[[[100,140],[200,250]],[[150,195],[80,112]],[[120,132],[160,192]]];let stage=0,total=0,rows,excluded,period,metric,trials;
 function begin(){const [[a,b],[c,d]]=batches[stage];rows=[['A1','Sol','Jan',a],['A2','Sol','Fev',b],['B1','Lua','Jan',c],['B2','Lua','Fev',d],['A2','Sol','Fev',b],['B3','Lua','Mar',d+70]];excluded=new Set();period='Todos';metric='Soma';trials=0;draw()}
 function draw(msg=''){hud.textContent='Lote '+(stage+1)+'/3 · '+total+' pontos';
 const selected=rows.filter((r,k)=>!excluded.has(k)&&(period==='Todos'||r[2]!=='Mar'));const vals=['Sol','Lua'].map(shop=>{const subset=selected.filter(r=>r[1]===shop),base=subset.filter(r=>r[2]==='Jan').reduce((s,r)=>s+r[3],0),later=subset.filter(r=>r[2]!=='Jan').reduce((s,r)=>s+r[3],0);return metric==='Soma'?base+later:base?(later-base)*100/base:NaN});
 area.innerHTML='<h3>Qual loja mais cresceu, em %, de janeiro a fevereiro?</h3><p>Desmarque o lançamento duplicado e configure a comparação.</p><table class="mineTable"><thead><tr><th>Usar</th><th>ID</th><th>Loja</th><th>Mês</th><th>Vendas</th></tr></thead><tbody>'+rows.map(([id,shop,month,num],k)=>'<tr><td><input type="checkbox" aria-label="Usar linha '+(k+1)+'" data-row="'+k+'" '+(excluded.has(k)?'':'checked')+'></td><td>'+id+'</td><td>'+shop+'</td><td>'+month+'</td><td>'+num+'</td></tr>').join('')+'</tbody></table><div class="offerFields"><label>Período<select class="period"><option>Todos</option><option>Jan–Fev</option></select></label><label>Métrica<select class="metric"><option>Soma</option><option>Crescimento %</option></select></label></div><p>Sol: '+fmt(vals[0])+' · Lua: '+fmt(vals[1])+'</p><div class="labActions">'+action('Entregar: Sol','0')+action('Entregar: Lua','1')+'</div><p role="status">'+msg+'</p>';
 function fmt(n){return Number.isFinite(n)?n.toFixed(1)+(metric==='Soma'?'':'%'):'sem base'}
 for(const box of area.querySelectorAll('[data-row]'))box.onchange=()=>{const k=Number(box.dataset.row);if(box.checked)excluded.delete(k);else excluded.add(k);draw()};const a=area.querySelector('.period'),b=area.querySelector('.metric');a.value=period;b.value=metric;a.onchange=()=>{period=a.value;draw()};b.onchange=()=>{metric=b.value;draw()};
 bindActions(area,v=>{trials++;const clean=selected.length===4&&new Set(selected.map(r=>r[0])).size===4;if(!clean||period==='Todos'||metric==='Soma'){beep(180);draw('Confira as quatro vendas únicas, o período Jan–Fev e a variação percentual.');return}if(Number(v)!==Number(vals[1]>vals[0])){beep(180);draw('Compare as duas variações percentuais calculadas.');return}total+=Math.max(30,110-trials*10);jingle(true);if(++stage===3)done(total,'Três comparações entregues com registros únicos e períodos equivalentes.');else begin()})
 }begin()
}
function orbitGame({area,hud,done,alive}){
 area.innerHTML='<div class="orbitField"><canvas width="600" height="300" aria-label="Trajetória da sonda e próximo planeta"></canvas></div><p>Segure para orbitar e solte quando a linha de mira apontar para o próximo planeta. Use espaço ou o botão.</p><button class="magnet">Segurar ímã</button>';
 const canvas=area.querySelector('canvas'),g=canvas.getContext('2d'),b=area.querySelector('button'),ev=new AbortController();let frame,last=0,phase='dock',held=false,angle=-Math.PI/2,from={x:118,y:180},to={x:424,y:105},pos={},vx=0,vy=0,hits=0,lives=3,trail=[];
 function dock(){pos={x:from.x+44*Math.cos(angle),y:from.y+44*Math.sin(angle)}}
 function hold(){if(phase==='dock')held=true}
 function release(){if(!held)return;held=false;if(phase!=='dock')return;phase='flight';vx=-Math.sin(angle)*210;vy=Math.cos(angle)*210;beep(640)}
 const on=(target,name,fn)=>target.addEventListener(name,fn,{signal:ev.signal});on(b,'pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);hold()});on(b,'pointerup',release);on(b,'lostpointercapture',()=>{held=false});on(window,'keydown',e=>{if(e.code==='Space'&&labDialog.open&&!audioPanel.open){e.preventDefault();hold()}});on(window,'keyup',e=>{if(e.code==='Space')release()});on(window,'blur',()=>{held=false});
 function planet(p,color,r){g.fillStyle=color;g.beginPath();g.arc(p.x,p.y,r,0,Math.PI*2);g.fill();g.strokeStyle='#ffffff44';g.beginPath();g.ellipse(p.x,p.y,r*1.4,r*.32,-.35,0,Math.PI*2);g.stroke()}
 function loop(ts){if(!alive())return;const dt=last?Math.min((ts-last)/1000,.04):0;last=ts;
 if(!document.hidden&&!audioPanel.open){if(phase==='dock'){if(held)angle+=dt*1.65;dock()}else{pos.x+=vx*dt;pos.y+=vy*dt;if(Math.hypot(pos.x-to.x,pos.y-to.y)<36){hits++;jingle(true);if(hits===6)return done(hits*100+lives*20,'Seis transferências completas com '+lives+' sondas restantes.');from=to;to={x:hits%2?110:442,y:70+(hits*57)%165};phase='dock';angle=hits%2?Math.PI/2:-Math.PI/2;trail=[];dock()}else if(pos.x<0||pos.x>600||pos.y<0||pos.y>300){if(--lives===0)return done(hits*100,'Você completou '+hits+' transferências.',false);phase='dock';trail=[];beep(170);dock()}}}
 g.fillStyle='#101125';g.fillRect(0,0,600,300);for(let j=0;j<90;j++){g.fillStyle=j%5?'#79739c':'#fff2c7';g.fillRect(j*173%599,j*131%299,2,2)}
 planet(from,'#a974dc',25);planet(to,'#f6ad68',28);g.fillStyle='#ffdc9c';g.textAlign='center';g.font='14px '+focusCanvasFont;g.fillText('DESTINO',to.x,to.y-40);
 if(phase==='dock'){g.setLineDash([5,7]);g.strokeStyle='#7fffe5';g.beginPath();g.moveTo(pos.x,pos.y);g.lineTo(pos.x-Math.sin(angle)*175,pos.y+Math.cos(angle)*175);g.stroke();g.setLineDash([])}else{trail.push({...pos});if(trail.length>18)trail.shift();g.fillStyle='#6b89a5';trail.forEach(p=>g.fillRect(p.x,p.y,3,3))}
 planet(pos,'#94fce4',6);hud.textContent=hits+'/6 transferências · '+lives+' sondas';frame=requestAnimationFrame(loop)
 }dock();frame=requestAnimationFrame(loop);return ()=>{cancelAnimationFrame(frame);ev.abort()}
}
const reelNames=[['Esteiras ligadas','Turno encerrado'],['Abrindo o estúdio','Teste interrompido'],['Robô conectado','Circuito fechado'],['Portaria ativada','Acesso comprometido'],['Iniciando o sprint','Sprint encerrado'],['Abrindo o estande','Feira encerrada'],['Abrindo a mina','Lote encerrado'],['Calibrando o ímã','Sondas esgotadas'],['Energizando o núcleo','Entrada bloqueada']];
cartridges.forEach((c,i)=>{
 const root=[60,65,62,55,64,67,59,69,63][i],steps=[0,4,7,12];
 reelThemes.push(['labFilm',c[2],reelNames[i],steps.map(n=>n+root),[7,3,0,-5].map(n=>n+root),i%2?'sine':'triangle']);
 reelParts.push('<img alt="" class="labFilmArt" src="lab/art'+i+'.png">');
});
const gameDrivers=[packetGame,studioGame,bugGame,firewallGame,sprintGame,dealsGame,mineGame,orbitGame,reactorGame];
