const maximum=Object.fromEntries([
 ['lab-fusion',260000],
 ...Array.from({length:6},(_,i)=>['million-'+i,1000000]),
 ...Array.from({length:4},(_,i)=>['geolevel-'+i,600]),
 ...[400,400,400,400,400,114].map((max,i)=>['discover-'+i,max]),
 ...Array.from({length:4},(_,i)=>['robot-'+i,800]),
 ...Array.from({length:4},(_,i)=>['atlas-'+i,600]),
 ...Array.from({length:11},(_,i)=>['quiz-'+i,6]),
 ...Array.from({length:11},(_,i)=>['challenge-'+i,3]),
 ...[0,300,300,600,270,800,300,660,36000].map((n,i)=>['lab-'+i,n]),
 ...[600,1000000,1080,1500,660,975,1130,850].map((n,i)=>['cabinet-'+i,n]),
 ...[6,3,3].map((n,i)=>['mini-'+i,n])
]);
function scoreLimit(game){
 if(typeof game!=='string')return -1;
 if(/^packet-20[0-9]{6}$/.test(game)){
  const day=game.slice(7),now=Date.now();
  for(let offset=0;offset<=7;offset++){
   const allowed=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Fortaleza'}).format(now-offset*86400000).replaceAll('-','');
   if(day===allowed)return 12999999;
  }
 }
 return maximum[game]??-1;
}
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}});
export default {async fetch(req,env){
 const url=new URL(req.url),path=url.pathname;
 if(!path.startsWith('/api/')){
  const item=assets[path==='/'?'/index.html':path];if(!Array.isArray(item))return new Response('Não encontrado',{status:404});
  const bytes=Uint8Array.from(atob(item[1]),c=>c.charCodeAt(0));const data=item[2]?new Response(bytes).body.pipeThrough(new DecompressionStream('gzip')):bytes;return new Response(data,{headers:{'Content-Type':item[0],'Cache-Control':'no-cache'}});
 }
 try{
 const db=env.DB,user=req.headers.get('oai-authenticated-user-id');
 if(req.method==='POST'&&(req.headers.get('Origin')!==url.origin||!req.headers.get('content-type')?.startsWith('application/json')))return json({error:'Solicitação inválida.'},403);
 const me=async()=>user?await db.prepare('SELECT public_id AS id,nickname FROM players WHERE owner=?').bind(user).first():null;
 if(path==='/api/missions'&&req.method==='GET'){
  const player=(await me())?.id;if(!player)return json({error:'Entre com um perfil de jogador.'},401);
  const [records,cards,atlas]=await Promise.all([
   db.prepare('SELECT game,score FROM records WHERE player=?').bind(player).all(),
   db.prepare('SELECT table_id FROM mission_casino_tables WHERE player=?').bind(player).all(),
   db.prepare(`SELECT DISTINCT json_extract(payload,'$.cat') AS cat, CASE WHEN json_extract(payload,'$.mode')='campaign' THEN json_extract(payload,'$.stage') END AS stage, json_extract(payload,'$.hits')>=3 AS enough FROM world_runs WHERE player=? AND json_extract(payload,'$.mode')!='review' AND json_extract(payload,'$.hits')*5>=json_extract(payload,'$.total')*3`).bind(player).all()
  ]);
  const geoTopics=[...new Set(atlas.results.filter(r=>r.enough).map(r=>r.cat))];
  const geoPhases=[...new Set(atlas.results.filter(r=>Number.isInteger(r.stage)).map(r=>r.stage))];
  return json({records:records.results,casino:cards.results.map(r=>r.table_id),geoTopics,geoPhases})
 }
 if(path==='/api/missions/casino'&&req.method==='POST'){
  const player=(await me())?.id;if(!player)return json({error:'Entre com um perfil de jogador.'},401);
  const body=await req.json();if(body.player!==player)return json({error:'Perfil diferente da partida.'},403);
  if(!Number.isInteger(body.table)||body.table<0||body.table>4)return json({error:'Mesa inválida.'},400);
  await db.prepare('INSERT OR IGNORE INTO mission_casino_tables(player,table_id) VALUES(?,?)').bind(player,body.table).run();
  return json({saved:true})
 }
 if(path==='/api/world/board' && req.method==='GET'){
  const now=new Date(Date.now()-3*3600000);now.setUTCHours(0,0,0,0);now.setUTCDate(now.getUTCDate()-(now.getUTCDay()+6)%7);
  const since=url.searchParams.get('week')==='1'?now.getTime()+3*3600000:0;
  const rows=await db.prepare('WITH totals AS (SELECT player,SUM(xp) AS score FROM world_runs WHERE finished>=? GROUP BY player HAVING SUM(xp)>0) SELECT p.nickname,t.score,RANK() OVER(ORDER BY t.score DESC) AS place FROM totals t JOIN players p ON p.public_id=t.player ORDER BY t.score DESC,p.nickname LIMIT 100').bind(since).all();
  return json({rows:rows.results})
 }
 if(path.startsWith('/api/world/')){
  const player=(await me())?.id;if(!player)return json({error:'Entre com um perfil de jogador.'},401);
  if(req.method==='GET'&&path==='/api/world/profile'){
   const draft=await db.prepare('SELECT updated,payload FROM world_drafts WHERE player=?').bind(player).first();
   const runs=await db.prepare('SELECT payload FROM world_runs WHERE player=? ORDER BY finished DESC').bind(player).all();
   return json({draft:draft?{updated:draft.updated,value:JSON.parse(draft.payload)}:null,runs:runs.results.map(r=>JSON.parse(r.payload))})
  }
  if(req.method==='POST'){
   const body=await req.json();if(body.player!==player)return json({error:'Perfil diferente da partida.'},403);
   if(path==='/api/world/draft'){
    const payload=JSON.stringify(body.value??null);if(payload.length>300000||!Number.isSafeInteger(body.updated)||body.updated>Date.now()+300000)return json({error:'Progresso inválido.'},400);
    await db.prepare('INSERT INTO world_drafts VALUES(?,?,?) ON CONFLICT(player) DO UPDATE SET updated=excluded.updated,payload=excluded.payload WHERE excluded.updated>world_drafts.updated').bind(player,body.updated,payload).run();
    return json({saved:true})
   }
   if(path==='/api/world/run'){
    const r=body.run;if(!r||!/^[-a-zA-Z0-9]{12,64}$/.test(r.id)||!Number.isSafeInteger(r.time)||r.time<0||r.time>Date.now()+300000||!Array.isArray(r.answers)||r.answers.length>11||!Number.isInteger(r.xp)||r.xp<0||r.xp>1000||JSON.stringify(r).length>260000)return json({error:'Partida inválida.'},400);
    if(!['campaign','category','review'].includes(r.mode)||!Number.isInteger(r.cat)||r.cat<0||r.cat>17||!Number.isInteger(r.total)||r.total<1||r.total>11||!r.answers.length||r.answers.length>r.total||typeof r.day!=='string'||!/^20\d{2}-\d{2}-\d{2}$/.test(r.day)||r.answers.some(a=>!a||typeof a.ok!=='boolean'||typeof a.id!=='string')||!(r.mode==='campaign'?Number.isInteger(r.stage)&&r.stage>=0&&r.stage<18:r.stage===null))return json({error:'Resultado inválido.'},400);
    let hits=0,combo=0,maxCombo=0,xp=0;
    for(const a of r.answers){combo=a.ok?combo+1:0;if(a.ok){hits++;xp+=20+Math.min(5,combo-1)*2}maxCombo=Math.max(maxCombo,combo)}
    if(r.hits!==hits||r.combo!==maxCombo||(r.xp!==xp&&r.xp!==xp+40))return json({error:'Pontuação inconsistente.'},400);
    await db.prepare('INSERT OR IGNORE INTO world_runs VALUES(?,?,?,?,?)').bind(player,r.id,r.time,r.xp,JSON.stringify(r)).run();return json({saved:true})
   }
  }
 }
 if(path==='/api/player'&&req.method==='GET')return json({signedIn:!!user,profile:await me()});
 if(path==='/api/player'&&req.method==='POST'){
  if(!user)return json({error:'Entre para criar um perfil.'},401);
  const {nickname}=await req.json();if(typeof nickname!=='string'||!/^([\p{L}\p{N}][\p{L}\p{N} _-]{1,18}[\p{L}\p{N}])$/u.test(nickname))return json({error:'Use um apelido de 3 a 20 caracteres com letras, números, espaços, hífen ou sublinhado.'},400);
  await db.prepare('INSERT OR IGNORE INTO players(owner,public_id,nickname) VALUES(?,?,?)').bind(user,crypto.randomUUID(),nickname).run();
  const profile=await me();return profile?json({profile}):json({error:'Esse apelido já está em uso.'},409)
 }
 if(path==='/api/score'&&req.method==='POST'){
  const profile=await me();if(!profile)return json({error:'Crie seu perfil de jogador.'},401);
  const {player,game,score}=await req.json();if(player!==profile.id)return json({error:'Perfil diferente da partida.'},403);
  if(!Number.isInteger(score)||score<0||!Number.isInteger(scoreLimit(game))||score>scoreLimit(game))return json({error:'Pontuação inválida.'},400);
  await db.prepare('INSERT INTO records(player,game,score) VALUES(?,?,?) ON CONFLICT(player,game) DO UPDATE SET score=excluded.score WHERE excluded.score>records.score').bind(player,game,score).run();return json({saved:true})
 }
 if(path==='/api/ranking'&&req.method==='GET'){
  const game=url.searchParams.get('game')||'all';if(game!=='all'&&!(scoreLimit(game)>=0))return json({error:'Jogo inválido.'},400);
  const general=game==='all',base=general?"SELECT player,COUNT(DISTINCT CASE WHEN game LIKE 'packet-%' THEN 'daily-packets' ELSE game END) AS value FROM records WHERE score>0 GROUP BY player":'SELECT player,score AS value FROM records WHERE game=?';
  const sql='WITH scores AS ('+base+'), positions AS (SELECT player,value,RANK() OVER (ORDER BY value DESC) AS place FROM scores) SELECT p.public_id AS id,p.nickname,s.value,s.place FROM positions s JOIN players p ON p.public_id=s.player ';
  const profile=await me();const query=(suffix,args=[])=>db.prepare(sql+suffix).bind(...(general?[]:[game]),...args);
  const rows=(await query('ORDER BY s.place,p.nickname LIMIT 100').all()).results;
  const own=profile?await query('WHERE p.public_id=?',[profile.id]).first():null;return json({rows,own})
 }
 return json({error:'Recurso indisponível.'},404);
 }catch(error){if(error instanceof SyntaxError)return json({error:'Dados inválidos.'},400);console.error('Ranking request failed',path);return json({error:'Ranking temporariamente indisponível. Tente novamente.'},503)}
}};
