import {harbor,market} from './scenes-harbor-market.js'
import {greenhouse,observatory} from './scenes-greenhouse-observatory.js'
import {bakery,aquarium} from './scenes-bakery-aquarium.js'
import {cable,mapRoom} from './scenes-cablecar-maproom.js'
import {renderAtlas} from './hud-and-panels.js'
import {bindControls} from './input-keyboard-mouse.js'
import {playCue,muteSound} from './audio-lantern.js'
import {prepareScreenshot} from './shots.js'

const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const state={plates:[harbor,market,greenhouse,observatory,bakery,aquarium,cable,mapRoom],unlocked:0,best:[],time:0,muted:false,lens:false}
function loadPlate(index){
  if(index>state.unlocked)return
  const plate=state.plates[index],limit=150-index*10
  const pictures=[false,true].map(variant=>{
    const picture=document.createElement('canvas');picture.width=1200;picture.height=1100
    const brush=picture.getContext('2d');brush.scale(2,2);plate.paint(brush,variant);return picture
  })
  Object.assign(state,{plate,index,limit,pictures,oil:limit,phase:'play',found:new Set(),score:0,combo:0,hints:3,mistakes:0,beacon:null,pop:null,miss:null,keyboard:false,pointer:null})
}
function drainLanternOil(seconds){
  const before=state.oil
  state.oil=Math.max(0,before-seconds)
  if(!state.oil){state.phase='lost';playCue('miss')}
  else if(state.oil<30&&Math.ceil(before)!==Math.ceil(state.oil))playCue('sputter')
}
function markDifferenceFound(id){
  if(state.found.has(id))return
  state.found.add(id);state.combo++
  const points=100+25*(state.combo-1)
  state.score+=points;state.pop={id,points,start:state.time};playCue('find',state.combo)
  if(state.beacon?.id===id)state.beacon=null
  if(state.found.size===state.plate.differences.length){
    state.phase='won';state.bonus=Math.ceil(state.oil)*10;state.score+=state.bonus
    state.rating=1+Number(state.oil>state.limit*.2&&state.mistakes<5)+Number(state.oil>state.limit*.45&&state.mistakes<2)
    state.best[state.index]=Math.max(state.best[state.index]||0,state.rating)
    state.unlocked=Math.max(state.unlocked,Math.min(7,state.index+1));playCue('clear')
  }
}
function touchesChangedArtwork(x,y){
  const [original,copy]=state.pictures.map(picture=>picture.getContext('2d').getImageData(Math.floor(2*x)-8,Math.floor(2*y)-8,16,16).data)
  let changed=0
  for(let pos=0;pos<original.length;pos+=4){
    const contrast=Math.abs(original[pos]-copy[pos])+Math.abs(original[pos+1]-copy[pos+1])+Math.abs(original[pos+2]-copy[pos+2])
    if(contrast>60&&++changed>=5)return true
  }
  return false
}
function markAtPointer(){
  const {x,y}=state.pointer
  const distances=state.plate.differences.map(point=>Math.hypot(x-point.x,y-point.y))
  const nearest=distances.indexOf(Math.min(...distances))
  const id=distances[nearest]<=state.plate.differences[nearest].radius+10||touchesChangedArtwork(x,y)?nearest:-1
  if(id>=0)return markDifferenceFound(id)
  state.mistakes++;state.combo=0;state.miss={...state.pointer,start:state.time};playCue('miss');drainLanternOil(5)
}
function spendHintBeacon(){
  if(!state.hints||state.time-state.beacon?.start<2)return
  const id=state.plate.differences.findIndex((point,index)=>!state.found.has(index))
  state.hints--;state.beacon={id,start:state.time};playCue('hint');drainLanternOil(10)
}
function act(action){
  if(state.frozen)return
  if(action==='sound'){state.muted=!state.muted;muteSound(state.muted);playCue('click');return}
  if(action==='restart')return loadPlate(state.index)
  if(action==='advance'){
    playCue('click')
    if(state.phase==='won')loadPlate((state.index+1)%8)
    else if(state.phase==='lost')loadPlate(state.index)
    else state.phase='play'
    return
  }
  if(action==='pause'&&['play','paused'].includes(state.phase)){state.phase=state.phase==='play'?'paused':'play';playCue('click');return}
  if(typeof action==='number'){loadPlate(action);playCue('click');return}
  if(state.phase!=='play')return
  if(action==='hint')spendHintBeacon()
  if(action==='mark')markAtPointer()
  if(action==='lens'){state.lens=!state.lens;playCue('click')}
}
loadPlate(0);state.phase='help';prepareScreenshot(state,loadPlate,markDifferenceFound)
const move=bindControls(canvas,state,act)
let previous=performance.now()
function frame(now){
  const elapsed=Math.max(0,(now-previous)/1000);previous=now
  if(!state.frozen&&state.phase!=='paused'){
    state.time+=elapsed
    if(state.phase==='play'){drainLanternOil(elapsed);move(Math.min(.05,elapsed))}
  }
  renderAtlas(ctx,state);requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
