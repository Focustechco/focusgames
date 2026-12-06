const worldDay=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Fortaleza'}).format(new Date());
const worldKey=id=>'focus-world-v2-'+(id||'visitante');
function readWorld(id){try{return JSON.parse(localStorage.getItem(worldKey(id)))||{}}catch{return {}}}
function worldXP(){return (readWorld(rankProfile?.id).runs||[]).reduce((sum,r)=>sum+r.xp,0)}
function worldSave(id,profile){localStorage.setItem(worldKey(id),JSON.stringify(profile))}
const worldSyncJobs=new Map();
function flushWorld(id){
 if(!id)return Promise.resolve();
 if(worldSyncJobs.has(id))return worldSyncJobs.get(id);
 const job=(async()=>{
  for(;;){const data=readWorld(id),run=data.runs?.find(r=>r.pending);
   if(run){await rankAPI('world/run',{player:id,run:{...run,pending:false}});const next=readWorld(id),stored=next.runs.find(r=>r.id===run.id);if(stored)stored.pending=false;worldSave(id,next);continue}
   if(data.draft?.dirty){await rankAPI('world/draft',{player:id,value:data.draft.value,updated:data.draft.updated});const next=readWorld(id);if(next.draft.updated===data.draft.updated)next.draft.dirty=false;worldSave(id,next);continue}
   break
  }
 })().catch(()=>{}).finally(()=>worldSyncJobs.delete(id));worldSyncJobs.set(id,job);return job
}
window.addEventListener('online',()=>flushWorld(rankProfile?.id));
async function hydrateWorld(id){
 if(!id)return;try{await flushWorld(id);const server=await rankAPI('world/profile'),p=readWorld(id),runs=new Map((p.runs||[]).map(r=>[r.id,r]));server.runs.forEach(r=>runs.set(r.id,r));p.runs=[...runs.values()].sort((a,b)=>b.time-a.time);if(server.draft&&server.draft.updated>(p.draft?.updated||0))p.draft=server.draft;worldSave(id,p)}catch{}
}
function worldLocalBest(id){try{return JSON.parse(localStorage.getItem('focus-geo-campaign-'+(id||'visitante')))||[]}catch{return []}}
function worldStats(id){
 const runs=readWorld(id).runs||[],xp=runs.reduce((a,r)=>a+r.xp,0),answers=runs.flatMap(r=>r.answers),hits=answers.filter(a=>a.ok).length,streak=Math.max(0,...runs.map(r=>r.combo)),best=Array(18).fill(0);
 for(const r of runs)if(Number.isInteger(r.stage)&&r.stage>=0&&r.stage<18)best[r.stage]=Math.max(best[r.stage],r.hits/r.total);
 const medals=[['Primeiro carimbo',runs.length>0],['Rota perfeita',runs.some(r=>r.total>=3&&r.hits===r.total)],['Combo de cinco',streak>=5],['Mestre do atlas',best.every(v=>v>=.6)]];
 return {runs,xp,answers,hits,streak,best,medals,level:Math.floor(xp/300)+1}
}
