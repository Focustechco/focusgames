let rankProfile=null,rankGame='all',boardRequest=0;
async function rankAPI(path,data){
 const options=data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{};
 const response=await fetch('/api/'+path,{...options,cache:'no-store'});
 if(!response.headers.get('content-type')?.includes('application/json'))throw Error('O ranking está indisponível. Tente atualizar.');
 const result=await response.json();if(!response.ok)throw Error(result.error||'Não foi possível conectar.');return result;
}
function applyProfile(profile){
 rankProfile=profile;const avatar=document.querySelector('.avatar');
 if(avatar){avatar.textContent=profile?profile.nickname.slice(0,2).toUpperCase():'P1';avatar.title=profile?profile.nickname:'Perfil de jogador'}
 sync();missionFlush(profile?.id);missionRefresh(profile?.id);
}
function rankKey(id){return 'focus-ranking-pending-'+id}
function pendingFor(id){try{return JSON.parse(localStorage.getItem(rankKey(id)))||{}}catch{return {}}}
async function syncScores(profile){
 if(!profile)return;const pending=pendingFor(profile.id);
 for(const [game,score] of Object.entries(pending)){
  await rankAPI('score',{player:profile.id,game,score});
  const current=pendingFor(profile.id);if(current[game]===score){delete current[game];localStorage.setItem(rankKey(profile.id),JSON.stringify(current))}
 }
}
async function recordGame(game,score){
 const profile=rankProfile;missionRecord(game,score,profile?.id);if(!profile)return;
 try{const pending=pendingFor(profile.id);pending[game]=Math.max(pending[game]??0,score);localStorage.setItem(rankKey(profile.id),JSON.stringify(pending));await syncScores(profile)}catch{ /* Retry saved scores on the next ranking visit or connection. */ }
}
window.addEventListener('online',()=>syncScores(rankProfile).catch(()=>{}));
function gameGroup(label,entries,prefix){
 const group=document.createElement('optgroup');group.label=label;
 entries.forEach((title,i)=>group.append(new Option(title,prefix+i)));return group
}
function rankingPage(){
 main.innerHTML=heading('Ranking dos jogadores')+'<section class="rankProfile panel" id="rankProfileBox" aria-live="polite">Carregando perfil…</section><section class="rankPanel"><div class="rankHead"><div><small>PLACAR DO FLIPERAMA</small><h2>Classificação</h2></div><label>Filtrar por jogo<select id="rankFilter"></select></label></div><p id="rankRule"></p><div id="rankRows" aria-live="polite"></div><button class="small" id="rankRefresh">Atualizar ranking</button></section>';
 const select=document.getElementById('rankFilter');select.append(new Option('Geral · jogos pontuados','all'),gameGroup('Máquinas de arcade',machines.map(m=>m.title),'cabinet-'),gameGroup('História, filosofia e empreendedorismo',discoveryGames.map(g=>g[0]),'discover-'),gameGroup('Robótica e lógica',robotWorlds.map(r=>r[0]),'robot-'),gameGroup('Campanha de geografia',['Bandeiras','Localização','Capitais','Volta ao mundo'],'geolevel-'),gameGroup('Focus Million',millionTopics.map(t=>t[0]),'million-'),gameGroup('Conhecimentos',expeditions.map(e=>e[0]),'atlas-'),gameGroup('Oficina de jogos',cartridges.map(c=>c[0]),'lab-'),gameGroup('Minijogos',arcade.map(m=>m[0]),'mini-'),gameGroup('Quizzes',tracks.map(m=>m[0]),'quiz-'),gameGroup('Desafios',tracks.map(m=>m[0]),'challenge-'));
 select.querySelector('[value="lab-0"]').parentElement.append(new Option(fusionTitleText,fusionGameId));
 select.querySelector('[value="lab-0"]').value="packet-"+packetDay();select.value=rankGame;select.onchange=()=>{rankGame=select.value;loadBoard()};rankRefresh.onclick=()=>{loadBoard();loadRankProfile()};loadRankProfile();loadBoard();
}
async function loadRankProfile(){
 const box=document.getElementById('rankProfileBox');if(!box)return;
 try{
 const {signedIn,profile}=await rankAPI('player');if(!box.isConnected)return;applyProfile(profile);
 if(profile){box.innerHTML='<div><small>PERFIL DE JOGADOR</small><h3></h3><p>Seu melhor resultado em cada jogo entra no ranking.</p></div>';box.querySelector('h3').textContent=profile.nickname;
 if(Object.keys(pendingFor(profile.id)).length){await syncScores(profile);if(box.isConnected)loadBoard()}return}
 if(!signedIn){box.innerHTML='<div><h3>Entre para competir</h3><p>Use sua conta ChatGPT e escolha um apelido de jogador.</p></div><a class="primary" target="_top" href="/signin-with-chatgpt?return_to=%2F%3Franking%3D1">Entrar com ChatGPT</a>';return}
 box.innerHTML='<div><small>PERFIL DE JOGADOR</small><h3>Escolha seu apelido</h3><p>Ele será exibido no placar junto aos seus recordes.</p></div><form><label>Apelido<input required minlength="3" maxlength="20" autocomplete="nickname" placeholder="Seu apelido"></label><button class="primary">Criar perfil</button><span role="status"></span></form>';
 box.querySelector('form').onsubmit=async e=>{e.preventDefault();const form=e.currentTarget,b=form.querySelector('button');b.disabled=true;try{const {profile}=await rankAPI('player',{nickname:form.querySelector('input').value.trim()});applyProfile(profile);await loadRankProfile();loadBoard()}catch(err){form.querySelector('[role=status]').textContent=err.message}finally{b.disabled=false}}
 }catch(err){if(box.isConnected)box.textContent=err.message}
}
async function loadBoard(){
 const target=document.getElementById('rankRows');if(!target)return;
 const serial=++boardRequest,filter=rankGame,general=filter==='all',daily=filter.startsWith('packet-');
 rankRule.textContent=general?'Cada jogo com pontuação positiva conta uma vez. Empates dividem a posição.':daily?'Mapa de hoje: mais entregas corretas e, em seguida, menor espera acumulada.':'Vale o melhor resultado de cada jogador. Empates dividem a posição.';
 target.textContent='Consultando placar…';
 try{const {rows,own}=await rankAPI('ranking?game='+encodeURIComponent(filter));if(!target.isConnected||serial!==boardRequest)return;
 if(!rows.length){target.innerHTML='<div class="rankEmpty"><img src="neon/cup.png" alt=""><h3>O primeiro lugar está livre</h3><p>Crie seu perfil e termine uma partida para entrar no placar.</p></div>';return}
 const table=document.createElement('table');const unit=daily?'Entregas · espera':general?'Jogos':filter.startsWith('quiz-')?'Acertos':filter.startsWith('challenge-')?'Etapas':'Pontos';
 table.innerHTML='<thead><tr><th>Posição</th><th>Jogador</th><th>'+unit+'</th></tr></thead><tbody></tbody>';const body=table.tBodies[0];
 for(const entry of rows.concat(own&&!rows.some(row=>row.id===own.id)?[own]:[])){const tr=body.insertRow(),mine=entry.id===own?.id;if(mine)tr.classList.add('rankMine');for(const v of ['#'+entry.place,entry.nickname+(mine?' · você':''),(daily?(Math.floor(entry.value/1000000)+' · '+(entry.value?((999999-entry.value%1000000)/1000).toFixed(1)+' s':'—')):entry.value)])tr.insertCell().textContent=v}
 target.replaceChildren(table)
 }catch(err){if(target.isConnected&&serial===boardRequest)target.textContent=err.message}
}
