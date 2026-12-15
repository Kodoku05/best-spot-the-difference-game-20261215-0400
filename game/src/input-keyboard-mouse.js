import {startAudio} from './audio-lantern.js'
export const panelLeft=[26,654],panelTop=136
export const buttons={hint:[934,23,139,54],sound:[1086,23,94,54],pause:[1192,23,62,54],lens:[1074,709,180,47]}
export function bindControls(canvas,state,act){
  const held=new Set(),directions={arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]}
  function point(event){
    const box=canvas.getBoundingClientRect(),x=(event.clientX-box.left)*1280/box.width,y=(event.clientY-box.top)*800/box.height
    const side=panelLeft.findIndex(left=>x>=left&&x<left+600&&y>=panelTop&&y<panelTop+550)
    state.keyboard=false;state.pointer=side<0?null:{side,x:x-panelLeft[side],y:y-panelTop}
    canvas.style.cursor=side<0||state.phase!=='play'?'pointer':'crosshair'
    return {x,y}
  }
  canvas.onpointermove=event=>{if(!state.frozen)point(event)}
  canvas.onpointerdown=event=>{
    if(state.frozen)return
    startAudio();const {x,y}=point(event)
    if(state.phase!=='play')return act('advance')
    for(const [action,[left,top,width,height]] of Object.entries(buttons))if(x>=left&&x<=left+width&&y>=top&&y<=top+height)return act(action)
    if(y>=709&&y<=756&&x>=26&&x<1066)return act(Math.floor((x-26)/130))
    if(state.pointer)act('mark')
  }
  window.onkeydown=event=>{
    if(state.frozen||event.ctrlKey||event.metaKey||event.altKey)return
    const key=event.key.toLowerCase();startAudio()
    if(key==='tab'||key===' ')event.preventDefault()
    if(event.repeat)return
    if(key==='enter'||key===' '){if(state.phase!=='play')return act('advance');state.pointer??={side:0,x:300,y:275};state.keyboard=true;return act('mark')}
    if(key==='m')state.holdLens=true
    if(key==='p'||key==='escape')act('pause')
    if(key==='r')act('restart')
    if(key==='h')act('hint')
    if(/^[1-8]$/.test(key))act(Number(key)-1)
    if(key==='tab'||Object.hasOwn(directions,key)){
      state.pointer??={side:0,x:300,y:275};state.keyboard=true
      if(key==='tab')state.pointer.side=1-state.pointer.side
      else{held.add(key);move(.03)}
    }
  }
  window.onkeyup=event=>{const key=event.key.toLowerCase();held.delete(key);if(key==='m')state.holdLens=false}
  window.onblur=()=>{held.clear();state.holdLens=false;if(state.phase==='play')act('pause')}
  function move(elapsed){
    if(!state.keyboard||!state.pointer)return
    for(const key of held){const [dx,dy]=directions[key];state.pointer.x=Math.max(0,Math.min(600,state.pointer.x+dx*elapsed*240));state.pointer.y=Math.max(0,Math.min(550,state.pointer.y+dy*elapsed*240))}
  }
  return move
}
