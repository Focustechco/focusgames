const geoStages=['Bandeiras','Localização','Capitais','Volta ao mundo'];
function geoDeck(modes){
 const pools=modes.map(mode=>atlasShuffle((mode===0?flagsAtlas:destinations).map((_,i)=>i).filter(i=>mode!==2||i!==11)));
 return atlasShuffle(Array.from({length:6},(_,i)=>{const k=i%modes.length;return {mode:modes[k],question:atlasQuestion(modes[k],pools[k].pop())}}));
}
function openGeo(preferred){
 const dlg=document.querySelector('#geoDialog'),body=dlg.querySelector('.geoBody'),title=dlg.querySelector('h2'),back=dlg.querySelector('.geoBack');
 const key='focus-geo-campaign-'+(rankProfile?.id||'visitante');
 function scores(){try{const saved=JSON.parse(localStorage.getItem(key));return geoStages.map((_,i)=>Math.max(0,Math.min(600,Number(saved?.[i])||0)))}catch{return [0,0,0,0]}}
 let level=null,category=preferred??0,deck=[],index=0,points=0,hint=true,tab='categories';
 function button(text,action,cls=''){const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=action;b.className=cls;return b}
 function home(nextTab=tab){
  tab=nextTab;dlg.classList.remove('geoPlaying');title.textContent='Atlas Focus';back.onclick=()=>dlg.close();const best=scores(),xp=best.reduce((a,b)=>a+b,0);
  body.innerHTML='<section class="geoHero"><small>GEOGRAFIA</small><h3>Atlas Focus</h3></section><div class="geoSwitch"></div><section class="geoShelf"></section>';
  const tabs=body.querySelector('.geoSwitch'),shelf=body.querySelector('.geoShelf');
  for(const [value,label] of [['categories','Categorias'],['campaign','Campanha']]){const b=button(label,()=>home(value));b.setAttribute('aria-pressed',String(value===tab));tabs.append(b)}
  if(tab==='categories'){for(const [i,entry] of expeditions.slice(0,3).entries()){const b=button('',()=>{category=i;level=null;start()});b.innerHTML='<img alt="" src="atlas/cover'+i+'.png"><span><strong>'+entry[0]+'</strong><small>6 perguntas</small></span>';shelf.append(b)}}
  else{shelf.innerHTML='<div class="geoXp"><b>XP da campanha</b><span>'+xp+' / 2400</span><progress max="2400" value="'+xp+'"></progress></div><p>Acerte 4 de 6 para liberar o próximo nível. Seu melhor resultado em cada nível conta para o XP.</p>';
   geoStages.forEach((label,i)=>{const locked=i>0&&best[i-1]<400,b=button('',()=>{level=i;start()});b.disabled=locked;b.innerHTML='<i>'+String(i+1).padStart(2,'0')+'</i><span><strong>'+label+'</strong><small>'+(locked?'Bloqueado':best[i]+' / 600 XP')+'</small></span>';shelf.append(b)})}
 }
 function start(){deck=geoDeck(level===3?[0,1,2]:[level??category]);index=points=0;hint=true;dlg.classList.add('geoPlaying');title.textContent=level===null?expeditions[category][0]:'Nível '+(level+1)+' · '+geoStages[level];back.onclick=()=>home(level===null?'categories':'campaign');round()}
 function round(){
  const {question:q}=deck[index];body.innerHTML='<div class="geoMeter"><progress max="6" value="'+index+'"></progress><b>'+(index+1)+'/6</b></div><div class="geoAid"><button class="geoHint">50/50</button><small>Uma ajuda por partida</small></div><div class="geoVisual">'+q.visual+'</div><h3 tabindex="-1">'+q.prompt+'</h3><div class="geoOptions"></div><div class="geoFeedback" role="status"></div>';
  const opts=body.querySelector('.geoOptions'),half=body.querySelector('.geoHint');half.disabled=!hint;half.setAttribute('aria-label','Ajuda 50/50: eliminar duas alternativas');if(!hint)half.textContent='50/50 usada';
  q.options.forEach(v=>{const b=button(v,null);b.dataset.pick=v;opts.append(b)});
  const choices=body.querySelectorAll('[data-pick]');half.onclick=()=>{hint=false;half.disabled=true;half.textContent='50/50 usada';const remove=atlasShuffle(q.options.filter(v=>v!==q.right)).slice(0,2);for(const b of choices)if(remove.includes(b.dataset.pick)){b.disabled=true;b.classList.add('geoEliminated')}};
  for(const b of choices)b.onclick=()=>{const ok=b.dataset.pick===q.right;points+=ok?100:0;jingle(ok);half.disabled=true;body.querySelector('progress').value=index+1;
   for(const a of choices){a.disabled=true;if(a.dataset.pick===q.right)a.classList.add('geoRight');else if(a.dataset.pick===b.dataset.pick)a.classList.add('geoWrong')}
   const fb=body.querySelector('.geoFeedback');fb.innerHTML='<p><b>'+(ok?'Acertou!':'Resposta correta · '+q.right)+'</b> '+q.explain+'</p>';const next=button(index===5?'Ver resultado':'Continuar',()=>++index===6?finish():round(),'primary');fb.append(next);next.focus()
  };body.querySelector('h3').focus({preventScroll:true});dlg.scrollTop=0
 }
 function finish(){
  recordGame((level===null?'atlas-'+category:'geolevel-'+level),points);
  let msg='';if(level!==null){const best=scores();best[level]=Math.max(best[level],points);try{localStorage.setItem(key,JSON.stringify(best))}catch{}msg=best[level]>=400?(level===3?'Campanha concluída.':'O próximo nível está disponível.'):'Acerte pelo menos quatro perguntas para concluir este nível.'}
  body.innerHTML='<div class="geoResult"><small>EXPEDIÇÃO CONCLUÍDA</small><h3>'+points+' pontos</h3><p>'+points/100+' de 6 acertos. '+msg+'</p></div>';body.append(button('Jogar novamente',start,'primary'),button(level===null?'Escolher categoria':'Ver campanha',()=>home(level===null?'categories':'campaign'),'small'));dlg.scrollTop=0
 }
 dlg.showModal();if(preferred===undefined)home();else start()
}
