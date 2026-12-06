const maximum=Object.fromEntries([
 ...Array.from({length:4},(_,i)=>['geolevel-'+i,600]),
 ...[400,400,400,400,400,114].map((max,i)=>['discover-'+i,max]),
 ...Array.from({length:4},(_,i)=>['robot-'+i,800]),
 ...Array.from({length:4},(_,i)=>['atlas-'+i,600]),
 ...Array.from({length:11},(_,i)=>['quiz-'+i,6]),
 ...Array.from({length:11},(_,i)=>['challenge-'+i,3]),
 ...[0,300,300,600,270,800,300,660,36000].map((n,i)=>['lab-'+i,n]),
 ...[600,1000000,1080,1500].map((n,i)=>['cabinet-'+i,n]),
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
  const bytes=Uint8Array.from(atob(item[1]),c=>c.charCodeAt(0));return new Response(bytes,{headers:{'Content-Type':item[0],'Cache-Control':'no-cache'}});
 }
 try{
 const db=env.DB,user=req.headers.get('oai-authenticated-user-id');
 if(req.method==='POST'&&(req.headers.get('Origin')!==url.origin||!req.headers.get('content-type')?.startsWith('application/json')))return json({error:'Solicitação inválida.'},403);
 const me=async()=>user?await db.prepare('SELECT public_id AS id,nickname FROM players WHERE owner=?').bind(user).first():null;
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
