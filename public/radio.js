// Original arrangements. Melody pitches are semitone offsets from each bar's root.
const radioTracks=[
 {title:'Asfalto de Neon',genre:'Synthwave · Corrida',art:'cabinet/cover0.png',color:'#ffa84e',bpm:108,wave:'triangle',bass:'sawtooth',key:45,roots:[0,-5,3,-2,0,5,3,-2],third:[3,3,4,4,3,3,4,4],a:[0,null,7,10,null,7,3,null],b:[12,10,null,7,5,null,3,7],drums:'road',arp:[0,7,12,7]},
 {title:'Órbita Fantasma',genre:'Space synth · Exploração',art:'cabinet/cover2.png',color:'#82dfff',bpm:82,wave:'sine',bass:'triangle',key:47,roots:[0,-2,-5,-7,0,3,-2,-7],third:[3,4,3,4,3,4,4,4],a:[7,null,null,12,10,null,3,null],b:[14,null,10,null,7,5,null,2],drums:'space',arp:[12,7,0,7]},
 {title:'Trilha de Âmbar',genre:'Chiptune · Plataforma',art:'cabinet/cover3.png',color:'#a4ea96',bpm:118,wave:'triangle',bass:'triangle',key:48,roots:[0,5,7,0,9,5,7,0],third:[4,4,4,4,3,4,4,4],a:[4,7,null,9,7,null,4,2],b:[12,null,9,7,4,2,null,7],drums:'grove',arp:[0,12,7,12]},
 {title:'Circuito de Íons',genre:'Electro · Arena',art:'cabinet/cover1.png',color:'#ee96ff',bpm:128,wave:'square',bass:'square',key:42,roots:[0,0,5,3,0,7,5,3],third:[3,3,3,4,3,3,3,4],a:[0,null,12,null,7,3,null,10],b:[7,10,null,12,null,15,12,7],drums:'club',arp:[0,7,3,12]},
 {title:'Depois da Última Ficha',genre:'Downtempo · Sala de jogos',art:'neon/city.webp',color:'#ffacb9',bpm:76,wave:'sine',bass:'sine',key:46,roots:[0,5,3,-2,0,3,5,-2],third:[3,3,4,4,3,4,3,4],a:[3,null,7,null,null,10,7,null],b:[12,null,null,7,5,null,3,null],drums:'lounge',arp:[7,12,0,3]},
 {title:'Fim de Tarde na Orla',genre:'Funk eletrônico · Vocal',art:'neon/city.webp',color:'#ffc16e',bpm:102,voice:'radio/orla.mp3',groove:'funk',
  chords:[[45,57,60,64,67],[43,55,59,62,65],[41,53,57,60,64],[40,52,56,59,62]],
  melody:[null,72,76,null,79,76,null,74,72,null,69,71,null,67,null,68]},
 {title:'Vias da Madrugada',genre:'Trap noturno · Vocal',art:'neon/district-arcade.webp',color:'#b9a4ff',bpm:144,voice:'radio/vias.mp3',groove:'trap',
  chords:[[42,54,57,61,64],[38,50,54,57,61],[45,57,60,64,67],[40,52,55,59,62]],
  melody:[null,73,null,69,null,76,null,null,74,null,71,null,64,null,66,null]},
 {title:'Onda Âmbar',genre:'Synthwave · Vocal',art:'neon/million-stage.webp',color:'#ff9377',bpm:116,voice:'radio/onda.mp3',groove:'drive',
  chords:[[48,60,64,67,71],[45,57,60,64,67],[41,53,57,60,64],[43,55,59,62,67]],
  melody:[76,null,79,null,83,79,76,null,72,74,null,76,null,67,71,null]}
];
const RADIO_STEPS=256;
function radioPercussion(when,kick,level){
 const env=engine.createGain();env.connect(musicBus);env.gain.setValueAtTime(level,when);
 const length=kick?.13:.055;env.gain.exponentialRampToValueAtTime(.0001,when+length);
 let source,filter;
 if(kick){source=engine.createOscillator();source.frequency.setValueAtTime(105,when);source.frequency.exponentialRampToValueAtTime(43,when+length);source.connect(env)}
 else{if(!radioPercussion.buffer){const buff=engine.createBuffer(1,Math.ceil(engine.sampleRate*.08),engine.sampleRate),samples=buff.getChannelData(0);let seed=31;for(let i=0;i<samples.length;i++){seed=(seed*16807)%2147483647;samples[i]=seed/1073741824-1}radioPercussion.buffer=buff}
 source=engine.createBufferSource();source.buffer=radioPercussion.buffer;filter=engine.createBiquadFilter();filter.type='highpass';filter.frequency.value=level>.035?1500:5200;source.connect(filter);filter.connect(env)}
 source.start(when);source.stop(when+length);source.onended=()=>{source.disconnect();env.disconnect();filter?.disconnect()};
}
function scoreRadioStep(track,step,when,unit){
 const bar=Math.floor(step/16),part=bar%8,k=step%16,root=track.key+track.roots[part],third=track.third[part],secondHalf=bar>=8;
 const play=(pitch,length,volume,type)=>tone(musicBus,toHz(pitch),when,length*unit,volume,type);
 if(k===0||k===8){const chord=[0,third,7];for(const n of chord)play(root+12+n,6.9,.019,'sine')}
 const soft=track.drums==='space'||track.drums==='lounge';
 if((soft?[0,10]:[0,6,8,14]).includes(k))play(root+(k===14?7:0),soft?4.5:2.4,track.bass==='square'?.028:.062,track.bass);
 if(k%2===0){const motif=secondHalf!== (part%4===3)?track.b:track.a;const n=motif[k/2];
 if(n!==null){const n2=n===3||n===4?third:n;play(root+24+n2,soft?2.7:1.55,track.wave==='square'?.027:.068,track.wave);
 if(soft&&k%4===0)tone(musicBus,toHz(root+24+n2),when+unit*1.5,unit*1.4,.016,'sine')}}
 if((secondHalf||part%4>=2)&&k%2===1){const offset=track.arp[(k>>1)%4];play(root+12+(offset===3?third:offset),.82,.022,'triangle')}
 if(k===0||(!soft&&k===8)||(track.drums==='club'&&k%4===0))radioPercussion(when,true,.12);
 if(k===12||(!soft&&k===4))radioPercussion(when,false,.055);
 else if(k%(soft?8:4)===2||(secondHalf&&k>=13&&part%4===3))radioPercussion(when,false,.020);
}

const radioVoiceBuffers=new Map();
let radioVoiceSource=null;

function prepareRadioVoice(track){
 if(!engine||!track.voice||radioVoiceBuffers.has(track.voice))return;
 radioVoiceBuffers.set(track.voice,null);
 fetch(track.voice)
  .then(response=>{if(!response.ok)throw Error('Áudio indisponível');return response.arrayBuffer()})
  .then(bytes=>engine.decodeAudioData(bytes))
  .then(buffer=>radioVoiceBuffers.set(track.voice,buffer))
  .catch(()=>radioVoiceBuffers.set(track.voice,false));
}

function stopRadioVoice(){
 if(!radioVoiceSource)return;
 const source=radioVoiceSource;
 radioVoiceSource=null;
 source.stop();
}

function playRadioVoice(track,when){
 const buffer=radioVoiceBuffers.get(track.voice);
 if(!buffer)return;
 stopRadioVoice();
 const source=engine.createBufferSource(),level=engine.createGain();
 source.buffer=buffer;level.gain.value=.32;
 source.connect(level);level.connect(musicBus);radioVoiceSource=source;
 source.onended=()=>{
  if(radioVoiceSource===source)radioVoiceSource=null;
  source.disconnect();level.disconnect();
 };
 source.start(when);
}

const streetRhythms={
 funk:{bass:[0,3,6,9,14],chord:[2,7,10,15],kick:[0,6,8,14],snare:[4,12],hat:[2,5,8,11,14]},
 trap:{bass:[0,6,10,13],chord:[0,8],kick:[0,7,10,14],snare:[8],hat:[2,4,6,10,12,14]},
 drive:{bass:[0,2,4,6,8,10,12,14],chord:[0,6,12],kick:[0,4,8,12],snare:[4,12],hat:[2,6,10,14]}
};

function scoreStreetStep(track,step,when,unit){
 const bar=Math.floor(step/16),tick=step%16,chorusStart=track.groove==='trap'?8:4;
 const hook=bar>=chorusStart&&bar<chorusStart*2;
 const [root,...chord]=track.chords[Math.floor(bar/(track.groove==='trap'?2:1))%4];
 const pattern=streetRhythms[track.groove];
 const play=(pitch,length,volume,wave,delay=0)=>tone(musicBus,toHz(pitch),when+delay,length*unit,volume,wave);
 if(step===chorusStart*16)playRadioVoice(track,when);
 if(pattern.chord.includes(tick)){
  const sustain=track.groove==='trap'?5:1.85;
  chord.forEach((note,i)=>play(note,sustain+i*.09,i===0?.031:.023,i%2?'triangle':'sine',i*.009));
 }
 if(pattern.bass.includes(tick)){
  const pitch=root-12+(tick===14?7:track.groove==='drive'&&tick%4===2?12:0);
  const hold=track.groove==='trap'?3.2:1.7;
  play(pitch,hold,.15,'sine');play(pitch+12,hold*.67,.053,'triangle');
 }
 const note=track.melody[(bar%2)*8+Math.floor(tick/2)];
 if(tick%2===0&&note!==null&&(!hook||tick===6||tick===14)){
  play(note,1.66,.085,track.groove==='drive'?'triangle':'sine');
  play(note+12,1.08,.025,'triangle',.008);
  play(note,1.25,.022,'sine',unit*2.5);
 }
 if(!hook&&bar%4===3&&tick%2===1)play(chord[Math.floor(tick/2)%chord.length]+12,.7,.030,'triangle');
 if(pattern.kick.includes(tick))radioPercussion(when,true,.17);
 if(pattern.snare.includes(tick)){
  radioPercussion(when,false,.090);play(42,.54,.038,'triangle');
 }else if(pattern.hat.includes(tick)||bar%4===3&&tick>12)radioPercussion(when,false,tick%4===2?.031:.020);
}
