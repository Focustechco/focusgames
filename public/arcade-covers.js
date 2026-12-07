const arcadeCoverSheets=['neon/arcade-classics.webp','neon/arcade-workshop.webp','neon/arcade-challenges.webp'];
const arcadeCoverStyles={
 'cabinet-4':[0,0,'#ff8b56','#57191a',1],
 'cabinet-5':[0,1,'#66d8ff','#142f63',1],
 'cabinet-6':[0,2,'#ff89f6','#4a176b',2],
 'cabinet-7':[0,3,'#aafe75','#173f35',2],
 'cabinet-0':[0,4,'#ffbe56','#582a17',1],
 'cabinet-1':[0,5,'#f49cff','#4f1b65',2],
 'cabinet-2':[0,6,'#78dfff','#193363',1],
 'cabinet-3':[0,7,'#d4ed76','#22452b',1],
 'arcade-chess':[1,0,'#ffc17c','#572b2a',1],
 'lab-fusion':[1,1,'#ffac8e','#5b2148',2],
 'lab-0':[1,2,'#84f2fd','#153a56',1],
 'lab-1':[1,3,'#ffb4f0','#592453',1],
 'lab-2':[1,4,'#bdf975','#243e37',1],
 'lab-3':[1,5,'#91c8ff','#273359',1],
 'lab-4':[1,6,'#ffc885','#5d2b3a',1],
 'lab-5':[1,7,'#ffd19b','#553c2d',1],
 'lab-6':[2,0,'#97ecb7','#194145',1],
 'lab-7':[2,1,'#d3adff','#382452',1],
 'lab-8':[2,2,'#8deaff','#153c61',1],
 'mini-0':[2,3,'#ff99d6','#4f2460',1],
 'mini-1':[2,4,'#b9a4ff','#3a285d',1],
 'mini-2':[2,5,'#baee69','#2e422f',1]
};

function arcadeCoverCard(item,game){
 const style=arcadeCoverStyles[game.id];
 if(!style)return false;
 const [sheet,index,accent,surface,line]=style;
 for(const [name,value] of Object.entries({
  '--arcade-cover':'url("'+arcadeCoverSheets[sheet]+'")',
  '--arcade-cover-x':(index%4)*100/3+'%',
  '--arcade-cover-y':(index>=4?100:0)+'%',
  '--arcade-accent':accent,
  '--arcade-surface':surface
 }))item.style.setProperty(name,value);
 item.classList.add('arcadeRelease');
 const art=document.createElement('div');
 art.className='arcadeReleaseArt';
 art.setAttribute('aria-hidden','true');
 const badge=document.createElement('span');
 badge.className='arcadeFocusEmblem';badge.textContent='F';badge.setAttribute('aria-hidden','true');
 item.querySelector('.districtCover').prepend(art,badge);
 const title=item.querySelector('h2'),words=game.title.split(' ');
 const first=document.createElement('span'),second=document.createElement('span');
 first.textContent=words.slice(0,line).join(' ');
 second.textContent=words.slice(line).join(' ');
 title.className='arcadeReleaseTitle';
 title.append(first,document.createTextNode(' '),second);
 return true;
}
