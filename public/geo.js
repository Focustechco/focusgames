let geoSession=0,worldTimer;
function worldStopClock(){clearInterval(worldTimer);worldTimer=null}
async function openGeo(preferred,trail){
 const session=++geoSession,dlg=document.querySelector('#geoDialog'),body=dlg.querySelector('.geoBody'),title=dlg.querySelector('h2'),back=dlg.querySelector('.geoBack');
 if(!dlg.open)dlg.showModal();dlg.onclose=()=>{worldStopClock();geoSession++;document.body.classList.remove('worldImmersive')};
 document.body.classList.add('worldImmersive');title.textContent='Geografia Mundial';body.innerHTML='<p role="status">Carregando o atlas…</p>';back.onclick=()=>dlg.close();
 const esc=worldEsc,el=(tag,cls='')=>Object.assign(document.createElement(tag),{className:cls});
 function btn(label,fn,cls=''){const b=el('button',cls);b.type='button';b.textContent=label;b.onclick=fn;return b}
 try{await loadWorld()}catch{body.innerHTML='<p>O atlas não carregou.</p>';body.append(btn('Tentar novamente',()=>openGeo(preferred,trail)));return}
 if(session!==geoSession||!dlg.open)return;
 try{const info=await rankAPI('player');applyProfile(info.profile)}catch{}
 const id=rankProfile?.id;await hydrateWorld(id);if(session!==geoSession||!dlg.open)return;
 let settings=readWorld(id).settings||{timer:false,motion:true},filters={continent:'',region:''},diff=0,current=null,tab='categories';
 const gif=()=>dlg.classList.toggle('worldStill',!settings.motion);gif();
 function saveDraft(value){const p=readWorld(id);p.draft={value,updated:Math.max(Date.now(),(p.draft?.updated||0)+1),dirty:true};worldSave(id,p);flushWorld(id)}
 function save(){if(current)saveDraft(current)}
 function resetPage(label,returnTo){worldStopClock();title.textContent=label;back.onclick=returnTo;body.replaceChildren();dlg.scrollTop=0;dlg.classList.remove('worldRound')}
 function section(label){const h=el('h3');h.textContent=label;body.append(h)}
 function menu(){
  resetPage('Geografia Mundial',()=>dlg.close());const stats=worldStats(id),p=readWorld(id),today=stats.runs.filter(r=>r.day===worldDay()),todayHits=today.reduce((a,r)=>a+r.hits,0),old=worldLocalBest(id);
  body.innerHTML='<section class="worldHero"><div><small>ATLAS FOCUS</small><h1>Geografia<br><em>Mundial</em></h1><p>'+esc(rankProfile?.nickname||'Visitante')+' · Nível '+stats.level+'</p></div><div class="worldGlobe" role="img" aria-label="Globo terrestre animado"></div></section><div class="worldXP"><b>'+worldFmt(stats.xp)+' XP</b><span>'+stats.xp%300+' / 300 para o próximo nível</span><progress max="300" value="'+stats.xp%300+'"></progress></div>';
  const bar=el('div','worldMenu');body.append(bar);bar.append(btn('Configurações',settingsPage),btn('Desempenho',statsPage),btn('Ranking',()=>leader(true)),btn('Atlas de países',()=>directory()));
  if(p.draft?.value){bar.prepend(btn('Continuar partida',()=>{current=structuredClone(p.draft.value);renderRound()},'primary'))}
  else bar.prepend(btn('Continuar campanha',()=>{const next=stats.best.findIndex((v,i)=>v<.6&&unlocked(i,stats));setupStage(next<0?17:next)},'primary'));
  const badges=stats.medals.filter(m=>m[1]).map(m=>m[0]);const strip=el('div','worldSummary');strip.innerHTML='<span><b>'+stats.runs.length+'</b> partidas</span><span><b>'+Math.round(100*stats.hits/(stats.answers.length||1))+'%</b> acertos</span><span>Missão diária · '+Math.min(5,todayHits)+'/5 acertos</span><span class="worldGold">'+(badges.length?'✦ '+badges.map(esc).join(' · '):'Primeira medalha: conclua uma partida')+'</span>';body.append(strip);
  const tabs=el('div','geoSwitch');body.append(tabs);for(const [v,n] of [['categories','Categorias'],['campaign','Campanha']]){const b=btn(n,()=>{tab=v;menu()});b.setAttribute('aria-pressed',String(tab===v));tabs.append(b)}
  if(tab==='campaign'){if(old.some(v=>v>0)){const note=el('p');note.textContent='Recorde do Atlas Focus anterior: '+old.reduce((a,b)=>a+Number(b||0),0)+' XP.';body.append(note)}campaign(stats);return}
  const controls=el('div','worldFilters');body.append(controls);
  function field(label,list,value,onChange){const l=el('label');l.textContent=label;const select=el('select');for(const [v,n] of list)select.append(new Option(n,v));select.value=value;select.onchange=()=>onChange(select.value);l.append(select);controls.append(l)}
  const distinct=a=>[...new Set(a.filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt'));
  field('Continente',[['','Todos'],...distinct(countryList().map(c=>c.continent)).map(v=>[v,v])],filters.continent,v=>{filters={continent:v,region:''};menu()});
  field('Região',[['','Todas'],...distinct(countryList().filter(c=>!filters.continent||c.continent===filters.continent).map(c=>c.region)).map(v=>[v,v])],filters.region,v=>{filters.region=v;menu()});
  field('Dificuldade',worldDiff.map((v,i)=>[String(i),v]),String(diff),v=>{diff=+v;menu()});
  const grid=el('div','worldCats');body.append(grid);worldCats.forEach((n,i)=>{const pool=worldPool(i,filters),b=btn('',()=>begin(i,null));b.disabled=!pool.length;b.innerHTML='<i>'+['⚑','⌂','⌖','◩','◎','◈','↔','¤','Aa','♜','≈','≋','▲','♟','▦','▤','◉','✦'][i]+'</i><span><b>'+n+'</b><small>'+pool.length+' desafios disponíveis</small></span>';grid.append(b)})
 }
 const stars=ratio=>ratio>=1?3:ratio>=.8?2:ratio>=.6?1:0;
 function unlocked(i,s){return i===0||s.best[i-1]>=.6}
 function campaign(s){
  worldLevels.forEach((name,l)=>{const group=el('section','worldLevel');group.innerHTML='<h3>'+(!unlocked(l*3,s)?'🔒 ':'')+'Nível '+(l+1)+' · '+name+'</h3>';body.append(group);
   worldMissions[l].forEach((cat,m)=>{const i=l*3+m,open=unlocked(i,s),n=Math.min(11,worldPool(cat,{}).length),record=s.best[i],b=btn('',()=>setupStage(i));b.disabled=!open;b.innerHTML='<b>'+(open?'':'🔒 ')+'Fase '+(m+1)+' · '+worldCats[cat]+'</b><span>'+n+' perguntas · '+n*100+' pts máx. · até '+((n*20+Array.from({length:n},(_,k)=>Math.min(5,k)*2).reduce((a,b)=>a+b,0)))+' XP por acertos e combo</span><small>'+('★'.repeat(stars(record))+'☆'.repeat(3-stars(record)))+' · '+Math.round(record*100)+'% · recorde '+Math.round(record*n)+'/'+n+'</small>';group.append(b)})
  })
 }
 function setupStage(i){begin(worldMissions[Math.floor(i/3)][i%3],i)}
 function begin(cat,stage,reviewDeck){
  const prior=worldStats(id).answers.slice(0,110).map(a=>a.id),difficulty=stage===null?diff:Math.min(2,Math.floor(stage/6)),questions=reviewDeck||worldMakeDeck(cat,stage===null?filters:{},difficulty,prior,stage===null?[6,8,11][difficulty]:11);
  if(!questions.length)return;const mode=reviewDeck?'review':stage===null?'category':'campaign';
  function launch(){const timed=settings.timer,allow=difficulty===2?1:2;current={id:crypto.randomUUID(),mode,stage,cat,difficulty,deck:questions,index:0,lives:3,combo:0,maxCombo:0,xp:0,answers:[],timer:timed,remaining:[60,45,30][difficulty],helps:{half:1,hint:allow,skip:stage===null?allow:1,time:1,retry:1},used:{},ui:{}};save();renderRound()}
  if(readWorld(id).draft?.value){resetPage('Partida em andamento',menu);body.innerHTML='<h3>Iniciar outra partida?</h3><p>A nova partida ocupará o espaço de continuação.</p>';body.append(btn('Iniciar nova partida',launch,'primary'),btn('Retomar a anterior',()=>{current=readWorld(id).draft.value;renderRound()}));return}launch()
 }
 function settingsPage(){resetPage('Configurações',menu);section('Preferências da expedição');for(const [key,name] of [['timer','Cronômetro nas próximas partidas'],['motion','Animar o globo terrestre']]){const l=el('label','worldSetting'),c=el('input');c.type='checkbox';c.checked=settings[key];c.onchange=()=>{settings[key]=c.checked;const p=readWorld(id);p.settings=settings;worldSave(id,p);gif()};l.append(c,document.createTextNode(name));body.append(l)}body.append(btn('Música e efeitos',openAudio),btn('Voltar ao atlas',menu))}
 function statsPage(){resetPage('Diário de viagem',menu);const s=worldStats(id);section('Desempenho e conquistas');const p=el('p');p.textContent=s.xp+' XP · '+s.hits+' acertos · melhor sequência de '+s.streak+'.';body.append(p);for(const [name,has] of s.medals){const med=el('span','worldMedal');med.textContent=(has?'★ ':'🔒 ')+name;body.append(med)}
  const missed=new Map();for(const r of [...s.runs].reverse())for(const a of r.answers){if(a.ok)missed.delete(a.id);else if(a.question)missed.set(a.id,a.question)}
  section('Revisão');const review=btn('Revisar erros ('+missed.size+')',()=>begin(0,null,atlasShuffle([...missed.values()]).slice(0,11)));review.disabled=!missed.size;body.append(review);section('Histórico de partidas');if(!s.runs.length)body.append('Sua primeira partida aparecerá aqui.');for(const r of s.runs){const line=el('p','worldLog');line.textContent=new Date(r.time).toLocaleDateString('pt-BR')+' · '+(r.mode==='review'?'Revisão':worldCats[r.cat])+' · '+r.hits+'/'+r.total+' · '+r.xp+' XP';body.append(line)}
 }
 async function leader(week){resetPage('Ranking de geografia',menu);const bar=el('div','geoSwitch');body.append(bar);for(const [v,n] of [[true,'Semanal'],[false,'Geral']]){const b=btn(n,()=>leader(v));b.setAttribute('aria-pressed',String(v===week));bar.append(b)}const result=el('section');body.append(result);result.textContent='Consultando classificação…';try{const {rows}=await rankAPI('world/board?week='+(week?'1':'0'));result.innerHTML=rows.length?rows.map(r=>'<p class="worldLog"><b>#'+r.place+' '+esc(r.nickname)+'</b> · '+worldFmt(r.score)+' XP</p>').join(''):'Ainda não há pontuações neste período.'}catch{result.textContent='Não foi possível consultar o ranking.';result.append(btn('Tentar novamente',()=>leader(week)))}}
 function directory(){resetPage('Atlas de países e territórios',menu);const search=el('input');search.placeholder='Pesquisar país ou território';search.setAttribute('aria-label',search.placeholder);const list=el('div','worldDirectory');body.append(search,list);function show(){list.replaceChildren();for(const type of ['member','observer','territory']){const rows=worldAssets.countries.filter(c=>c.status===type&&worldFold(c.name).includes(worldFold(search.value)));if(!rows.length)continue;const h=el('h3');h.textContent=({member:'Estados-membros',observer:'Estados observadores',territory:'Territórios e outras entidades'})[type]+' · '+rows.length;list.append(h);for(const c of rows){const d=el('details');d.innerHTML='<summary>'+esc(c.name)+'</summary>';d.ontoggle=()=>{if(d.open&&d.children.length===1){const card=el('div');card.innerHTML='<img class="worldFlagSmall" src="'+esc(c.flag)+'" alt=""><p>'+esc(countryDetail(c))+'</p><p>'+esc(c.fact)+'</p><p>ISO '+esc(c.iso)+' · '+(c.population?worldFmt(c.population)+' habitantes ('+esc(c.populationYear)+')':'População sem dado')+' · '+(c.area?worldFmt(c.area)+' km²':'Área sem dado')+'</p><p>Idiomas oficiais: '+esc(langOf(c).join(', ')||'sem registro')+'. Fronteiras: '+esc((c.borders||[]).map(i=>worldAssets.byIso[i]?.name||i).join(', ')||'sem registro terrestre')+'.</p>';d.append(card)}};list.append(d)}}}search.oninput=show;show()}
 function renderRound(){
  const r=current,q=r.deck[r.index];resetPage(r.mode==='review'?'Revisão de erros':worldCats[q.cat],()=>{save();menu()});dlg.classList.add('worldRound');
  const wasAnswered=!!r.feedback;body.innerHTML='<div class="worldHUD"><progress aria-label="Progresso da partida" max="'+r.deck.length+'" value="'+(r.index+(wasAnswered?1:0))+'"></progress><b>'+(r.index+1)+'/'+r.deck.length+'</b><span aria-label="'+r.lives+' vidas">♥ '+r.lives+'</span>'+(r.timer?'<time></time>':'')+'</div><div class="worldAids"></div><div class="worldHint" role="status"></div><section class="worldVisual"></section><h3 class="worldPrompt" tabindex="-1">'+esc(q.prompt)+'</h3><div class="worldAnswers"></div><div class="worldFeedback" aria-live="polite"></div>';
  const aids=body.querySelector('.worldAids'),visual=body.querySelector('.worldVisual'),buttons=body.querySelector('.worldAnswers'),hint=body.querySelector('.worldHint'),fb=body.querySelector('.worldFeedback');
  const now=worldAssets.byIso[q.iso],ui=r.ui,ordinary=['choice','map','drag'].includes(q.kind),special=['puzzle','order','memory','pair'].includes(q.kind);
  function flag(c){return '<img draggable="false" class="worldFlag" src="'+esc(c.flag)+'" alt="Bandeira para identificar">'}
  if(q.visual==='flag'&&q.kind!=='memory')visual.innerHTML=flag(now);
  else if(q.visual==='outline'&&q.kind!=='puzzle')visual.innerHTML=worldShape(q.iso);
  else if(q.kind==='map'){
   visual.innerHTML='<div class="worldMap" aria-label="Mapa com quatro países selecionáveis"><img src="world/map.svg" alt="Mapa-múndi"></div>';const map=visual.firstChild;
   q.pins.forEach((iso,i)=>{const [lng,lat]=worldAssets.byIso[iso].coordinates,b=btn('ABCD'[i],()=>submit('Sinal '+'ABCD'[i]),'worldPin');b.style.left=(lng+180)/360*100+'%';b.style.top=(90-lat)/180*100+'%';b.dataset.pick='Sinal '+'ABCD'[i];b.setAttribute('aria-label',b.dataset.pick);map.append(b)})
  }else if(!special&&!q.visual){visual.innerHTML='<div class="worldFactIcon" aria-hidden="true">'+['⚑','⌂','⌖','◩','◎','◈','↔','¤','Aa','♜','≈','≋','▲','♟','▦','▤','◉','✦'][q.cat]+'</div>'}
  function aid(key,label,available,fn){if(!available)return;const b=btn(label+' · '+r.helps[key],()=>{if(r.feedback||!r.helps[key]||r.used[key])return;r.helps[key]--;r.used[key]=true;fn();save();renderRound()});b.disabled=wasAnswered||!r.helps[key]||!!r.used[key];aids.append(b)}
  aid('half','50/50',ordinary,()=>r.ui.cut=atlasShuffle(q.options.filter(v=>v!==q.right)).slice(0,2));aid('hint','Dica',true,()=>{});aid('time','+15 s',r.timer,()=>r.remaining+=15);aid('retry','Segunda chance',true,()=>{});aid('skip','Pular',true,()=>answer(false,'Pulo',true));
  const messages=[r.used.hint?q.hint:'',r.used.retry&&!ui.retryUsed?'Segunda chance ativada.':'',ui.notice||''];hint.textContent=messages.filter(Boolean).join(' ');
  function submit(value){if(r.feedback)return;const correct=worldFold(value)===worldFold(q.right);if(!correct&&r.used.retry&&!ui.retryUsed){ui.retryUsed=true;ui.notice='Tente outra vez. Você manteve a vida nesta tentativa.';ui.sequence=[];ui.match=[];ui.open=[];ui.misses=0;ui.selected=null;save();renderRound();return}answer(correct,value,false)}
  function answer(ok,given,skipped){
   if(r.feedback)return;worldStopClock();if(!ok&&!skipped)r.lives--;r.combo=ok?r.combo+1:0;r.maxCombo=Math.max(r.maxCombo,r.combo);const gain=ok?20+Math.min(5,r.combo-1)*2:0;r.xp+=gain;
   r.feedback={ok,given,skipped,gain};r.answers.push({id:q.id,ok,question:ok?null:q});save();jingle(ok);renderRound()
  }
  if(q.kind==='type'){
   const form=el('form'),input=el('input');input.placeholder='Digite a capital';input.maxLength=120;input.setAttribute('aria-label','Sua resposta');input.value=ui.typed||'';input.oninput=()=>{ui.typed=input.value;save()};const send=btn('Conferir',()=>{});send.type='submit';form.onsubmit=e=>{e.preventDefault();if(input.value.trim())submit(input.value.trim())};form.append(input,send);buttons.append(form)
  }else if(q.kind==='order'){
   ui.sequence??=[];const seq=el('p','worldSequence');seq.textContent=ui.sequence.join(' → ')||'Selecione os países na ordem solicitada.';buttons.append(seq);for(const name of q.options){const b=btn(name,()=>{ui.sequence.push(name);save();renderRound()});b.disabled=ui.sequence.includes(name);buttons.append(b)}const undo=btn('Desfazer',()=>{ui.sequence.pop();save();renderRound()}),go=btn('Conferir ordem',()=>submit(ui.sequence.join(' → ')),'primary');undo.disabled=!ui.sequence.length;go.disabled=ui.sequence.length!==q.sequence.length;buttons.append(undo,go)
  }else if(q.kind==='puzzle'){
   ui.tiles??=[...q.tiles];const grid=el('div','worldTiles');visual.append(grid);const svg=worldShape(q.iso);ui.tiles.forEach((v,i)=>{const b=btn('',()=>{if(ui.selected==null)ui.selected=i;else{[ui.tiles[ui.selected],ui.tiles[i]]=[ui.tiles[i],ui.tiles[ui.selected]];ui.selected=null}save();renderRound()});b.className=i===ui.selected?'chosen':'';b.setAttribute('aria-label','Peça na posição '+(i+1));b.innerHTML='<span style="left:-'+(v%2*100)+'%;top:-'+(Math.floor(v/2)*100)+'%">'+svg+'</span>';grid.append(b)});buttons.append('Selecione duas peças para trocar suas posições.',btn('Conferir mapa',()=>submit(ui.tiles.every((v,i)=>i===v)?q.right:'Mapa incompleto'),'primary'))
  }else if(q.kind==='memory'||q.kind==='pair'){
   ui.match??=[];ui.open??=[];const memory=q.kind==='memory';buttons.classList.add('worldPairs');const cards=memory?q.cards:[...q.cards.filter(k=>k[0]==='a'),...q.cards.filter(k=>k[0]==='b')];
   cards.forEach((k,i)=>{const iso=k.slice(1),c=worldAssets.byIso[iso],shown=!memory||ui.open.includes(k)||ui.match.includes(iso)||wasAnswered,b=btn('',()=>{if(ui.open.length===2)ui.open=[];if(ui.open.includes(k))return;ui.open.push(k);
    if(ui.open.length===2){const [a,z]=ui.open;if(a[0]!==z[0]&&a.slice(1)===z.slice(1)){ui.match.push(iso);ui.open=[];ui.notice='Par encontrado!';if(ui.match.length===q.group.length){submit(q.right);return}}
     else{ui.misses=(ui.misses||0)+1;ui.notice='Par diferente. Escolha outra carta.';if(ui.misses>=4){submit('Pares incompletos');ui.misses=0;return}}}
    save();renderRound()});b.disabled=ui.match.includes(iso);b.classList.toggle('chosen',ui.open.includes(k));b.setAttribute('aria-label',shown?(k[0]==='a'&&memory?'Bandeira revelada':k[0]==='a'||memory?c.name:c.capital):'Revelar carta '+(i+1));if(!shown)b.textContent='?';else if(memory&&k[0]==='a')b.innerHTML=flag(c);else b.textContent=k[0]==='a'||memory?c.name:c.capital;buttons.append(b)})
  }else{
   if(q.kind==='drag'){visual.firstChild.draggable=true;visual.firstChild.ondragstart=e=>e.dataTransfer.setData('text/plain','flag');hint.textContent+=' Arraste a bandeira até o país ou toque na resposta.'}
   for(const v of q.options){const b=btn(v,()=>submit(v));b.dataset.pick=v;if(q.kind==='drag'){b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();if(!b.disabled&&e.dataTransfer.getData('text/plain')==='flag')submit(v)}}buttons.append(b)}
  }
  for(const b of body.querySelectorAll('[data-pick]'))if(ui.cut?.includes(b.dataset.pick)){b.disabled=true;b.classList.add('worldCut')}
  if(r.timer){const clock=body.querySelector('time');clock.textContent=r.remaining+' s';if(!wasAnswered){worldTimer=setInterval(()=>{if(!dlg.open||session!==geoSession){worldStopClock();return}if(document.hidden||document.querySelector('#audioPanel')?.open)return;r.remaining--;clock.textContent=r.remaining+' s';if(r.remaining<=0)answer(false,'Tempo esgotado',false);else if(r.remaining%5===0)save()},1000)}}
  if(wasAnswered){
   for(const b of [...buttons.querySelectorAll('button,input'),...visual.querySelectorAll('button')]){b.disabled=true;if(b.dataset.pick===q.right)b.classList.add('worldRight');else if(b.dataset.pick===r.feedback.given)b.classList.add('worldWrong')}
   const f=r.feedback;fb.className+=' '+(f.ok?'positive':'negative');fb.innerHTML='<b>'+(f.ok?'Acertou!':f.skipped?'Pergunta pulada':'Resposta incorreta')+'</b><p>Resposta: <strong>'+esc(q.right)+'</strong></p><p>'+esc(q.fact)+'</p><small>'+esc(q.detail)+'</small><p>+'+f.gain+' XP · sequência '+r.combo+'</p>';const last=!r.lives||r.index+1===r.deck.length;const next=btn(last?'Ver resultado':'Próxima pergunta',()=>{if(last){complete();return}r.index++;r.used={};r.ui={};r.feedback=null;r.remaining=[60,45,30][r.difficulty];save();renderRound()},'primary');fb.append(next);next.focus({preventScroll:true});fb.scrollIntoView({block:'nearest'})
  }
 }
 function complete(){
  const r=current,p=readWorld(id),s=worldStats(id),hits=r.answers.filter(a=>a.ok).length,dailyBefore=s.runs.filter(a=>a.day===worldDay()).reduce((n,a)=>n+a.hits,0),bonus=dailyBefore<5&&dailyBefore+hits>=5?40:0;
  const run={id:r.id,cat:r.cat,mode:r.mode,stage:r.stage,hits,total:r.deck.length,combo:r.maxCombo,xp:r.xp+bonus,day:worldDay(),time:Date.now(),answers:r.answers,pending:!!id};
  const missionBefore=missionModel(id).earned;
  p.runs??=[];if(!p.runs.some(v=>v.id===run.id))p.runs.unshift(run);p.draft={value:null,updated:Math.max(Date.now(),(p.draft?.updated||0)+1),dirty:true};worldSave(id,p);flushWorld(id);missionUpdate(missionBefore,id);
  if(r.mode!=='review'){const legacy=[0,2,1].indexOf(r.cat);if(legacy>=0)recordGame('atlas-'+legacy,Math.round(hits/r.deck.length*6)*100)}
  if(r.mode==='category'&&r.cat===trail?.category)trail.onComplete();
  sync();current=null;resetPage('Expedição concluída',menu);
  body.innerHTML='<div class="worldResult"><small>'+esc(worldCats[r.cat])+'</small><h2>'+hits+' / '+r.deck.length+' acertos</h2><b>'+('★'.repeat(stars(hits/r.deck.length))+'☆'.repeat(3-stars(hits/r.deck.length)))+'</b><p>'+hits*100+' pontos · +'+run.xp+' XP · combo máximo '+run.combo+'</p>'+(bonus?'<p>Missão diária cumprida · +40 XP incluídos</p>':'')+(r.stage!==null?'<p>'+(hits/r.deck.length>=.6?'Fase concluída!':'Acerte 60% para liberar a próxima fase.')+'</p>':'')+'</div>';body.append(btn('Voltar à Geografia Mundial',menu,'primary'),btn('Revisar desempenho',statsPage))
 }
 if(trail)begin(trail.category,null);else if([0,1,2].includes(preferred))begin([0,2,1][preferred],null);else menu()
}
