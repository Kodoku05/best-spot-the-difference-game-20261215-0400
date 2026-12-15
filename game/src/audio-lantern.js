let audio,master
export function startAudio(){
  if(audio||!window.AudioContext)return
  audio=new AudioContext();master=audio.createGain();master.connect(audio.destination)
  function dusk(){
    for(const note of [146.83,220,293.66])tone(note,0,8,.018,2)
    tone(880,4,3,.018)
  }
  dusk();setInterval(dusk,8700)
}
export function muteSound(muted){if(master)master.gain.value=muted?0:1}
function tone(frequency,delay,length,volume=.09,attack=.015){
  if(!audio)return
  const wave=audio.createOscillator(),level=audio.createGain(),start=audio.currentTime+delay
  wave.frequency.value=frequency;wave.connect(level);level.connect(master)
  level.gain.setValueAtTime(0,start);level.gain.linearRampToValueAtTime(volume,start+attack);level.gain.exponentialRampToValueAtTime(.0001,start+length)
  wave.start(start);wave.stop(start+length)
}
export function playCue(event,combo=0){
  const notes={find:[523,659,784],miss:[104,65],hint:[880,1320,1760,1320],clear:[523,659,784,1047,1319,1568],sputter:[82,121,78],click:[490]}
  notes[event].forEach((note,index)=>tone(note*2**(combo/24),index*.09,event==='click'?.1:event==='sputter'?.08:.65))
}
