const prefs={music:true,fx:true,mute:false};
try{Object.assign(prefs,JSON.parse(localStorage.getItem('focus-audio'))||{})}catch{}
let engine,master,musicBus,effectBus,loop,beat=0,nextBeat=0;
const melody=[64,0,67,71,0,67,74,0,72,0,67,64,67,0,62,0,62,0,66,69,0,66,74,0,71,0,66,62,0,59,0,0];
const bass=[40,48,38,43];
function tone(bus,hz,when,length,volume,type){
 const osc=engine.createOscillator(),gain=engine.createGain();
 osc.type=type;osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(volume,when+.009);gain.gain.exponentialRampToValueAtTime(.0001,when+length);osc.connect(gain);gain.connect(bus);osc.start(when);osc.stop(when+length+.01);osc.onended=()=>{osc.disconnect();gain.disconnect()};
}
function toHz(note){return 440*Math.pow(2,(note-69)/12)}
function musicTick(){
 if(engine.state!=='running'||engine.currentTime<phraseUntil)return;
 if(nextBeat<engine.currentTime)nextBeat=engine.currentTime+.015;
 while(nextBeat<engine.currentTime+.14){
  let n=melody[beat%32];if(n)tone(musicBus,toHz(n),nextBeat,.16,.035,'square');
  if(beat%4===0)tone(musicBus,toHz(bass[Math.floor(beat/8)%4]),nextBeat,.34,.09,'triangle');
  beat++;nextBeat+=.205;
 }
}
function mix(){
 if(!engine)return;
 const audible=!prefs.mute&&!document.hidden;
 master.gain.setTargetAtTime(audible?1:0,engine.currentTime,.012);
 musicBus.gain.setTargetAtTime(prefs.music?1:0,engine.currentTime,.012);
 effectBus.gain.setTargetAtTime(prefs.fx?1:0,engine.currentTime,.012);
 clearInterval(loop);if(audible&&prefs.music){nextBeat=engine.currentTime+.02;musicTick();loop=setInterval(musicTick,90)}
}
function unlock(){
 try{if(!engine){engine=new (window.AudioContext||window.webkitAudioContext)();master=engine.createGain();musicBus=engine.createGain();effectBus=engine.createGain();musicBus.connect(master);effectBus.connect(master);master.connect(engine.destination);mix()}if(engine.state==='suspended')engine.resume().catch(()=>{})}catch{}
}
function beep(f){if(engine&&prefs.fx&&!prefs.mute)tone(effectBus,f,engine.currentTime,.13,.06,'square')}
function jingle(correct){if(!engine||!prefs.fx||prefs.mute)return;const notes=correct?[72,76,79,84]:[59,55,50];notes.forEach((n,i)=>tone(effectBus,toHz(n),engine.currentTime+.01+i*.105,i===notes.length-1?.28:.12,.08,correct?'triangle':'sine'))}
function soundUI(){musicSwitch.checked=prefs.music;fxSwitch.checked=prefs.fx;muteSwitch.checked=prefs.mute;sound.textContent=prefs.mute?'♫ ×':'♫';audioState.textContent=prefs.mute?'Todo o áudio está silenciado.':'As preferências ficam salvas neste navegador.'}
function openAudio(){soundUI();audioPanel.showModal()}
sound.onclick=openAudio;
for(const [node,key] of [[musicSwitch,'music'],[fxSwitch,'fx'],[muteSwitch,'mute']])node.onchange=()=>{prefs[key]=node.checked;unlock();mix();soundUI();try{localStorage.setItem('focus-audio',JSON.stringify(prefs))}catch{}if(key==='fx'&&prefs.fx)jingle(true)};
document.addEventListener('click',unlock,{once:true,capture:true});document.addEventListener('keydown',unlock,{once:true,capture:true});document.addEventListener('visibilitychange',mix);soundUI();
