const prefs={music:true,fx:true,mute:false,station:0,volume:48,auto:true};
try{Object.assign(prefs,JSON.parse(localStorage.getItem('focus-audio'))||{})}catch{}
let engine,master,musicBus,effectBus,loop,beat=0,nextBeat=0;
if(!Number.isInteger(prefs.station)||!radioTracks[prefs.station])prefs.station=0;
if(!Number.isFinite(prefs.volume))prefs.volume=48;
prefs.volume=Math.max(0,Math.min(100,prefs.volume));
function saveAudio(){try{localStorage.setItem('focus-audio',JSON.stringify(prefs))}catch{}}
function tone(bus,hz,when,length,volume,type){
 const osc=engine.createOscillator(),gain=engine.createGain();
 osc.type=type;osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(volume,when+.009);gain.gain.exponentialRampToValueAtTime(.0001,when+length);osc.connect(gain);gain.connect(bus);osc.start(when);osc.stop(when+length+.01);osc.onended=()=>{osc.disconnect();gain.disconnect()};
}
function toHz(note){return 440*Math.pow(2,(note-69)/12)}
function musicTick(){
 if(engine.state!=='running')return;
 if(engine.currentTime<phraseUntil){stopRadioVoice();return}
 if(typeof millionMusicActive==='function'&&millionMusicActive()){stopRadioVoice();millionMusicTick();return}
 if(nextBeat<engine.currentTime)nextBeat=engine.currentTime+.015;
 while(nextBeat<engine.currentTime+.14){
  const track=radioTracks[prefs.station],unit=60/track.bpm/4;
  if(track.groove){prepareRadioVoice(track);scoreStreetStep(track,beat,nextBeat,unit)}
  else scoreRadioStep(track,beat,nextBeat,unit);
  beat++;nextBeat+=unit;
  if(beat===RADIO_STEPS){beat=0;if(prefs.auto){prefs.station=(prefs.station+1)%radioTracks.length;saveAudio();soundUI()}}

 }
}
function mix(){
 if(!engine)return;
 const audible=!prefs.mute&&!document.hidden;
 master.gain.setTargetAtTime(audible?1:0,engine.currentTime,.012);
 musicBus.gain.setTargetAtTime(prefs.music?prefs.volume/100:0,engine.currentTime,.012);
 effectBus.gain.setTargetAtTime(prefs.fx?1:0,engine.currentTime,.012);
 if(!audible||!prefs.music)stopRadioVoice();
 clearInterval(loop);if(audible&&prefs.music){nextBeat=engine.currentTime+.02;musicTick();loop=setInterval(musicTick,90)}
}
function unlock(){
 try{if(!engine){engine=new (window.AudioContext||window.webkitAudioContext)();master=engine.createGain();musicBus=engine.createGain();effectBus=engine.createGain();musicBus.connect(master);effectBus.connect(master);master.connect(engine.destination);mix()}if(engine.state==='suspended')engine.resume().catch(()=>{})}catch{}
}
function beep(f){if(engine&&prefs.fx&&!prefs.mute)tone(effectBus,f,engine.currentTime,.13,.06,'square')}
function jingle(correct){if(!engine||!prefs.fx||prefs.mute)return;const notes=correct?[72,76,79,84]:[59,55,50];notes.forEach((n,i)=>tone(effectBus,toHz(n),engine.currentTime+.01+i*.105,i===notes.length-1?.28:.12,.08,correct?'triangle':'sine'))}
function soundUI(){
 const track=radioTracks[prefs.station];fxSwitch.checked=prefs.fx;muteSwitch.checked=prefs.mute;radioAuto.checked=prefs.auto;
 radioVolume.value=prefs.volume;radioPct.textContent=prefs.volume+'%';radioName.textContent=track.title;radioGenre.textContent=track.genre+' · '+track.bpm+' BPM';
 radioArt.src=track.art;audioPanel.style.setProperty('--dial',track.color);radioStatus.textContent=prefs.mute?'MODO MUDO':!prefs.music?'PAUSADA':prefs.volume===0?'VOLUME ZERO':'NO AR';
 radioPlay.textContent=prefs.music?'Ⅱ  Pausar música':'▶  Tocar música';sound.textContent=prefs.mute?'♫ ×':'♫';sound.setAttribute('aria-label','Abrir Rádio Fliperama');sound.title='Rádio Fliperama';
 [...radioList.children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===prefs.station)));
 audioState.textContent=prefs.mute?'Todo o áudio está silenciado.':'';
}
function tune(index){stopRadioVoice();prefs.station=(index+radioTracks.length)%radioTracks.length;const voice=radioTracks[prefs.station].voice;if(radioVoiceBuffers.get(voice)===false)radioVoiceBuffers.delete(voice);beat=0;prefs.music=true;unlock();mix();saveAudio();soundUI()}
radioTracks.forEach((track,i)=>{const button=document.createElement('button');button.innerHTML='<small></small><strong></strong>';button.querySelector('small').textContent=track.genre.split(' · ')[0];button.querySelector('strong').textContent=track.title;button.onclick=()=>tune(i);radioList.append(button)});
function openAudio(){unlock();soundUI();audioPanel.showModal()}
sound.onclick=openAudio;radioPrev.onclick=()=>tune(prefs.station-1);radioNext.onclick=()=>tune(prefs.station+1);
radioPlay.onclick=()=>{prefs.music=!prefs.music;unlock();mix();saveAudio();soundUI()};
radioVolume.oninput=()=>{prefs.volume=Number(radioVolume.value);if(engine)musicBus.gain.setTargetAtTime(prefs.music?prefs.volume/100:0,engine.currentTime,.025);saveAudio();soundUI()};
for(const [node,key] of [[radioAuto,'auto'],[fxSwitch,'fx'],[muteSwitch,'mute']])node.onchange=()=>{prefs[key]=node.checked;unlock();mix();soundUI();saveAudio();if(key==='fx'&&prefs.fx)jingle(true)};
document.addEventListener('click',unlock,{once:true,capture:true});document.addEventListener('keydown',unlock,{once:true,capture:true});document.addEventListener('visibilitychange',mix);soundUI();
