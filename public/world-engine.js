const worldCats=['Bandeiras dos países','Capitais do mundo','Localização de países','Formatos territoriais','Continentes','Estados e capitais brasileiras','Países e fronteiras','Moedas nacionais','Idiomas oficiais','Pontos turísticos','Oceanos e mares','Rios e lagos','Montanhas e desertos','População mundial','Extensão territorial','Geografia econômica','Geografia física','Geopolítica mundial'];
const worldLevels=['Explorador','Viajante','Cartógrafo','Geógrafo','Especialista Mundial','Mestre da Geografia'];
const worldMissions=[[0,4,1],[2,5,9],[3,6,10],[11,12,16],[7,8,15],[13,14,17]];
const worldDiff=['Iniciante','Intermediário','Avançado'];
const worldFmt=n=>Number(n).toLocaleString('pt-BR');
const worldEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const worldFold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/[’']/g,'').replace(/\s+/g,' ');
let worldAssets,worldLoading;
async function loadWorld(){
 if(worldAssets)return worldAssets;
 if(!worldLoading)worldLoading=Promise.all(['world/countries.json','world/geography.geojson'].map(async url=>{const r=await fetch(url);if(!r.ok)throw Error('Falha ao carregar o atlas.');return r.json()})).then(([countries,map])=>{
  const byIso=Object.fromEntries(countries.map(c=>[c.iso,c])),shapes={};
  for(const f of map.features){const id=f.properties.iso;if(!id||!f.geometry)continue;const polys=f.geometry.type==='MultiPolygon'?f.geometry.coordinates:[f.geometry.coordinates];(shapes[id]??=[]).push(...polys)}
  return worldAssets={countries,byIso,shapes}
 }).catch(e=>{worldLoading=null;throw e});return worldLoading
}
const countryList=()=>worldAssets.countries.filter(c=>c.status==='member'||c.status==='observer');
function worldShape(iso){
 const shape=worldAssets.shapes[iso];if(!shape?.length)return '';
 // Choose the largest landmass as the camera anchor so remote islands and the date line do not flatten a silhouette.
 const rings=shape.map(p=>p[0]).filter(r=>r?.length>2).map(r=>{let prev=r[0][0];return r.map(([lng,lat])=>{while(lng-prev>180)lng-=360;while(lng-prev< -180)lng+=360;prev=lng;return [lng,-lat]})});
 if(!rings.length)return '';const area=r=>Math.abs(r.reduce((a,[x,y],i)=>{const [u,v]=r[(i+1)%r.length];return a+x*v-u*y},0));
 const main=rings.reduce((a,b)=>area(a)>area(b)?a:b),xs=main.map(p=>p[0]),ys=main.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(.01,Math.max(...xs)-x),h=Math.max(.01,Math.max(...ys)-y);
 const pad=Math.max(w,h)*.17,body=rings.map(r=>'<path d="M'+r.map(p=>p.map(n=>n.toFixed(3)).join(',')).join('L')+'Z"/>').join('');
 return '<svg class="worldOutline" viewBox="'+[x-pad,y-pad,w+pad*2,h+pad*2].join(' ')+'" role="img" aria-label="Contorno territorial"><g fill="currentColor">'+body+'</g></svg>'
}
function countryDetail(c){return [c.capital&&'Capital: '+c.capital,c.continent,c.region,c.currency&&'Moeda: '+c.currency].filter(Boolean).join(' · ')}
const langOf=c=>Array.isArray(c.officialLanguages)?c.officialLanguages:c.officialLanguages?[c.officialLanguages]:[];
function worldPool(cat,filter){
 const all=countryList(),base=all.filter(c=>(!filter.continent||filter.continent===c.continent)&&(!filter.region||filter.region===c.region));
 if([5,9,10,11,12,15,16,17].includes(cat))return worldTopics.filter(t=>t.cat===cat&&base.some(c=>c.iso===t.iso)).map(t=>({c:worldAssets.byIso[t.iso],t}));
 return base.filter(c=>cat===0?c.flag:cat===1?c.capital:cat===2?c.coordinates:cat===3?worldAssets.shapes[c.iso]:cat===6?c.borders?.some(id=>worldAssets.byIso[id]):cat===7?c.currency:cat===8?langOf(c).length:cat===13?c.population>0&&c.populationYear:cat===14?c.area>0:true).map(c=>({c}))
}
function worldQuestion(cat,{c,t},ordinal,difficulty){
 const all=countryList(),others=atlasShuffle(all.filter(v=>v.iso!==c.iso)),pick=(arr,n)=>atlasShuffle([...new Set(arr.filter(Boolean))]).slice(0,n);
 const q={id:cat+'/'+c.iso+'/'+(t?.prompt||''),cat,iso:c.iso,kind:'choice',visual:'',fact:c.fact||'Este país está na região '+c.region+'.',detail:countryDetail(c),hint:'Procure na região '+c.region+'.'};
 let choices=others.map(v=>v.name),right=c.name;
 if(t){Object.assign(q,{prompt:t.prompt,fact:t.fact,hint:t.hint});right=t.right;choices=t.wrong}
 else switch(cat){
 case 0:q.prompt='A qual país pertence esta bandeira?';q.visual='flag';if(ordinal%4===1)q.kind='drag';if(ordinal%5===3)q.kind='memory';break;
 case 1:q.prompt='Qual é a capital de '+c.name+'?';right=c.capital;choices=others.map(v=>v.capital);q.hint='A resposta começa com '+right[0]+'.';if(ordinal%4===1)q.kind='pair';else if(difficulty>0&&ordinal%3===2)q.kind='type';break;
 case 2:q.kind='map';q.prompt='Selecione '+c.name+' no mapa.';break;
 case 3:q.visual='outline';q.prompt='De qual país é este contorno?';if(ordinal%3===1){q.kind='puzzle';q.prompt='Recomponha o mapa de '+c.name+'.'}break;
 case 4:q.prompt='Em qual continente fica '+c.name+'?';right=c.continent;choices=all.map(v=>v.continent);q.hint='A capital é '+c.capital+'.';break;
 case 6:{const neighbors=c.borders.map(id=>worldAssets.byIso[id]?.name).filter(Boolean);right=pick(neighbors,1)[0];choices=others.map(v=>v.name).filter(v=>!neighbors.includes(v));q.prompt='Qual país faz fronteira terrestre com '+c.name+'?';break}
 case 7:q.prompt='Qual moeda é utilizada em '+c.name+'?';right=c.currency;choices=others.map(v=>v.currency);break;
 case 8:q.prompt='Qual destes idiomas tem estatuto oficial em '+c.name+'?';right=langOf(c)[0];choices=others.flatMap(langOf).filter(l=>!langOf(c).includes(l));break;
 case 13:case 14:{const pop=cat===13,field=pop?'population':'area',s=[c];for(const v of others){if(v[field]>0&&(!pop||v.populationYear===c.populationYear)&&s.every(u=>u[field]!==v[field]))s.push(v);if(s.length===3)break}
 if(s.length===3){s.sort((a,b)=>a[field]-b[field]);q.kind='order';q.sequence=s.map(v=>v.name);right=q.sequence.join(' → ');q.prompt='Ordene do menor para o maior valor de '+(pop?'população ('+c.populationYear+')':'área total')+'.';q.fact=s.map(v=>v.name+' · '+worldFmt(v[field])+(pop?' hab.':' km²')).join(' / ')}
 else{q.prompt='Qual a '+(pop?'população de referência':'área total')+' de '+c.name+(pop?' em '+c.populationYear:'')+'?';right=worldFmt(c[field]);choices=others.filter(v=>v[field]>0).map(v=>worldFmt(v[field]))}break}
 }
 if(q.kind==='pair'||q.kind==='memory'){
  const group=[c];for(const v of others){if(v.capital&&v.flag&&!group.some(o=>o.capital===v.capital))group.push(v);if(group.length===3)break}
  q.group=group.map(v=>v.iso);q.prompt=q.kind==='pair'?'Associe cada país à sua capital.':'Encontre os pares de bandeira e país.';q.fact=group.map(v=>v.name+' · '+v.capital).join(' / ');right=q.kind==='pair'?q.fact:group.map(v=>v.name).join(', ')
 }
 if(q.kind==='map'){
  const group=[c];for(const v of others){if(v.coordinates&&group.every(u=>Math.hypot(v.coordinates[0]-u.coordinates[0],v.coordinates[1]-u.coordinates[1])>34))group.push(v);if(group.length===4)break}
  q.pins=atlasShuffle(group).map(v=>v.iso);right='Sinal '+('ABCD'[q.pins.indexOf(c.iso)]);choices=['Sinal A','Sinal B','Sinal C','Sinal D'];q.hint='Procure perto de '+c.coordinates.map(n=>Number(n).toFixed(0)+'°').join(', ')+' (longitude, latitude).'
 }
 if(q.kind==='choice'&&ordinal%5===4){const expected=right,truth=Math.random()<.5,claim=truth?expected:choices.find(v=>v&&v!==right);q.prompt+=' Resposta proposta: '+claim+'.';q.kind='bool';q.fact='A resposta à pergunta é '+expected+'. '+q.fact;right=truth?'Verdadeiro':'Falso';choices=['Verdadeiro','Falso']}
 q.right=right;q.options=q.kind==='order'?atlasShuffle(q.sequence):q.kind==='bool'?choices:atlasShuffle([right,...pick(choices.filter(v=>v!==right),3)]);
 if(q.kind==='puzzle'){q.right=c.name;q.tiles=atlasShuffle([0,1,2,3]);if(q.tiles.every((v,i)=>v===i))q.tiles.reverse()}
 if(q.kind==='pair'||q.kind==='memory')q.cards=atlasShuffle(q.group.flatMap(id=>['a'+id,'b'+id]));
 return q
}
function worldMakeDeck(cat,filters,diff,seen=[],count=11){
 const pool=atlasShuffle(worldPool(cat,filters)),old=new Set(seen);pool.sort((a,b)=>Number(old.has(cat+'/'+a.c.iso+'/'+(a.t?.prompt||'')))-Number(old.has(cat+'/'+b.c.iso+'/'+(b.t?.prompt||''))));
 return pool.slice(0,count).map((entry,i)=>worldQuestion(cat,entry,i,diff))
}
