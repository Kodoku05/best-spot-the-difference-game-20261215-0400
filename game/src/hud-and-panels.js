import {brushes,cream,gold,ink} from './paint-primitives.js'
import {panelLeft,panelTop,buttons} from './input-keyboard-mouse.js'

const mint='#59ffd4',paper='#fff3ce',brass='#bc8b50',navy='#091928',muted='#92b1bf'
export function renderAtlas(ctx,state){
  const paint=brushes(ctx),{rect,gradient,line,star}=paint
  rect(0,0,1280,800,gradient(0,800,'#102c3a','#07111e','#0e2833'))
  for(const x of [14,640,1266]){line(brass,1,x,153,x,666);for(const y of [143,411,676])star(x,y,8,gold)}
  drawStatus(paint,state)
  panelLeft.forEach((left,side)=>{
    ctx.save();ctx.translate(left,panelTop)
    rect(-5,-5,610,560,navy,5,brass,2);ctx.drawImage(state.pictures[side],0,0,600,550)
    rect(0,0,600,550,null,0,cream,1.5)
    for(const x of [0,600])for(const y of [0,550]){
      ctx.save();ctx.translate(x,y);ctx.scale(x?-1:1,y?-1:1)
      paint.poly(navy,[-3,-3,31,-3,-3,31],gold,2);star(6,6,6,gold);ctx.restore()
    }
    rect(212,-13,176,29,navy,13,brass,2);paint.text(side?'T H E   C O P Y':'O R I G I N A L',300,2,14,paper,'sans-serif');star(225,2,5,gold);star(375,2,5,gold)
    drawMarks(ctx,paint,state,side);ctx.restore()
  })
  if(state.phase==='won')drawVictory(paint,state)
  else drawPlateSelector(paint,state)
  if(['paused','help','lost'].includes(state.phase))drawOverlay(paint,state)
}
function drawStatus(paint,state){
  const {rect,text,oval,lantern,gradient,line,poly,glow}=paint
  lantern(48,41,.94);text('LANTERN ATLAS',84,37,33,cream,'serif','left');text(`PLATE ${state.index+1}/8   ·   ${state.plate.name.toUpperCase()}`,28,82,15,paper,'sans-serif','left')
  for(const x of [392,636,771,910])line('#47616a',1,x,18,x,79)
  text(`${10-state.found.size} LEFT`,514,41,51,mint,'sans-serif');for(let pos=0;pos<10;pos++)oval(429+pos*19,82,6,6,pos<state.found.size?mint:navy,pos<state.found.size?mint:'#739198',1.5)
  text('S C O R E',704,25,14,gold,'sans-serif');text(state.score.toLocaleString('en-US'),704,58,32,paper,'sans-serif')
  text('C O M B O',839,25,14,gold,'sans-serif');text(`×${state.combo}`,859,58,32,'#ffad53','sans-serif');glow(811,60,21,'#ff772371');poly('#ff853d',[811,76,798,66,798,53,805,57,812,37,824,58,822,69]);poly(cream,[812,74,806,66,813,54,818,67])
  for(const [action,label] of [['hint',`HINT (${state.hints})`],['sound',state.muted?'OFF':'ON'],['pause','Ⅱ']]){
    const [x,y,w,h]=buttons[action],bright=action==='hint'&&state.hints
    rect(x,y+3,w,h,navy,12);rect(x,y,w,h,bright?gradient(y,y+h,'#ffdc86','#eea641'):'#173847',11,bright?cream:brass,2)
    if(action==='sound'){poly(paper,[1099,46,1105,46,1114,39,1114,60,1105,54,1099,54]);paint.curve(paper,2,1119,43,1126,49,1119,56)}
    text(label,x+w/2+(action==='sound'?15:0),y+28,action==='pause'?28:action==='hint'?22:16,bright?navy:paper,'sans-serif')
  }
  const oil=Math.ceil(state.oil),danger=oil<30,color=danger?'#ff6955':gold
  text('LANTERN OIL',27,108,14,color,'sans-serif','left');rect(147,101,1020,14,navy,8,'#47616a',1)
  const length=1016*state.oil/state.limit
  rect(149,103,length,10,danger?'#ff483b':gradient(103,113,cream,'#ffa831'),6);glow(149+length,108,danger?30+12*Math.sin(state.time*9):16,danger?'#ff372ada':'#ffcf6788')
  for(let pos=1;pos<20;pos++)line('#12253199',2,149+50.8*pos,103,149+50.8*pos,113)
  text(`${Math.floor(oil/60)}:${String(oil%60).padStart(2,'0')}`,1213,105,26,color,'sans-serif')
}
function drawMarks(ctx,paint,state,side){
  const {oval,line,star,text,glow}=paint
  for(const id of state.found){
    const {x,y,radius}=state.plate.differences[id],age=state.pop?.id===id?state.time-state.pop.start:5
    const size=radius+5+10*Math.sin(Math.min(age*5,1)*Math.PI)
    ctx.save();ctx.shadowColor=mint;ctx.shadowBlur=12;oval(x,y,size,size,null,navy,7);oval(x,y,size,size,null,mint,4);ctx.restore()
    oval(x,y,size-5,size-5,null,'#faffe9',1.5);const badge=x+size*.75,top=y-size*.72
    oval(badge,top,11,11,mint,navy,2);line(navy,3,badge-5,top,badge-1,top+4,badge+5,top-4)
    if(age<.8){ctx.save();ctx.globalAlpha=1-age/.8;for(let angle=0;angle<6.27;angle+=.79)star(x+Math.cos(angle)*(30+age*58),y+Math.sin(angle)*(30+age*58),6,gold);ctx.shadowColor=navy;ctx.shadowBlur=5;text(`+${state.pop.points}`,x,y-35-age*58,23,cream,'sans-serif');ctx.restore()}
  }
  if(state.beacon&&state.time-state.beacon.start<2){const {x,y}=state.plate.differences[state.beacon.id],size=48+Math.sin(state.time*5)*9;glow(x,y,70);ctx.save();ctx.setLineDash([9,6]);oval(x,y,size,size,null,cream,5);ctx.restore();star(x,y-size,11)}
  if(state.miss?.side===side&&state.time-state.miss.start<.5){
    const {x,y,start}=state.miss,age=state.time-start
    ctx.save();ctx.globalAlpha=1-2*age;ctx.shadowBlur=25;ctx.shadowColor='red';paint.rect(0,0,600,550,null,0,'#ff4055',9);oval(x,y,20+age*66,20+age*66,null,'#ff4559',4);for(const sign of [-1,1])line('#ff4559',6,x-11,y+sign*11,x+11,y-sign*11);text('−5s',x,y-34,21,paper);ctx.restore()
  }
  if(state.phase!=='play'||state.pointer?.side!==side)return
  const {x,y}=state.pointer
  if(state.lens||state.holdLens){
    ctx.save();ctx.beginPath();ctx.arc(x,y,76,0,Math.PI*2);ctx.clip();paint.rect(x-76,y-76,152,152,navy);ctx.drawImage(state.pictures[side],2*x-76,2*y-76,152,152,x-76,y-76,152,152);ctx.restore()
    line(ink,19,x+53,y+53,x+93,y+93);line(brass,12,x+53,y+53,x+93,y+93);line(cream,3,x+55,y+51,x+93,y+89)
    oval(x,y,76,76,null,navy,12);oval(x,y,76,76,null,gold,7);oval(x,y,72,72,null,cream,2);paint.curve('#ffffffaa',4,x-59,y-19,x-51,y-47,x-23,y-58)
  }
  if(state.keyboard){oval(x,y,21,21,null,ink,6);oval(x,y,21,21,null,gold,3);for(const sign of [-1,1]){line(cream,3,x+sign*10,y,x+sign*31,y);line(cream,3,x,y+sign*10,x,y+sign*31)}star(x,y,5)}
}
function drawPlateSelector(paint,state){
  const {rect,oval,text}=paint
  state.plates.forEach(({chip},index)=>{
    const x=26+130*index,locked=index>state.unlocked,current=index===state.index
    rect(x,709,123,47,current?'#205451':navy,9,current?mint:'#416072',current?2:1)
    if(locked){oval(x+15,729,4,6,null,muted,2);rect(x+9,729,12,10,muted,2)}
    else text(state.best[index]?'✓':index+1,x+15,733,16,mint,'sans-serif')
    text(chip,x+71,733,chip.length>9?14:16,locked?muted:paper,'sans-serif')
  })
  rect(...buttons.lens,'#193e4a',9,gold,2);oval(1099,729,9,9,null,gold,3);paint.line(gold,4,1106,736,1114,744);text(`2× LENS  ${state.lens||state.holdLens?'ON':'OFF'}`,1181,733,16,cream,'sans-serif')
  text('CLICK EITHER PRINT   ·   WASD / ARROWS  Move    TAB  Swap    ENTER  Mark    M  Lens    H  Hint −10s    P  Pause    R  Retry    ·   Miss −5s',640,779,15,'#b4cbd1','sans-serif')
}
function drawVictory(paint,state){
  paint.rect(25,704,1230,81,'#153c40',12,gold,2);paint.text('PLATE TRUE — 10/10',248,746,34,cream)
  for(let index=0;index<3;index++)paint.star(505+index*53,745,24,index<state.rating?gold:ink,5)
  paint.text(`TIME BONUS   +${state.bonus}`,785,730,18,mint,'sans-serif');paint.text(`SCORE   ${state.score}`,785,758,21,paper,'sans-serif')
  paint.rect(928,717,307,55,gold,9);paint.text(state.index===7?'ATLAS TRUE   ·   PLAY AGAIN':'NEXT PLATE   →   ENTER',1082,745,19,ink,'sans-serif')
}
function drawOverlay(paint,state){
  const lost=state.phase==='lost',paused=state.phase==='paused'
  paint.rect(0,0,1280,800,'#04101ac4');paint.rect(261,222,758,356,navy,20,gold,3);paint.rect(271,232,738,336,null,14,brass,1)
  paint.text(lost?'THE LANTERN DIES':paused?'LANTERN PAUSED':'Eight Plates, Eighty Lies',640,291,41,cream)
  paint.text(lost?`${state.found.size} of 10 found   ·   ${state.score} points`:'Find 10 changes in either print before the oil runs out.',640,354,23,paper,'sans-serif')
  paint.text('Click to mark   ·   Miss −5s   ·   H for a hint −10s   ·   Hold M to zoom',640,400,18,mint,'sans-serif')
  paint.text('WASD / arrows to aim   ·   Tab to swap   ·   Enter to mark   ·   P to pause',640,437,17,paper,'sans-serif')
  paint.rect(458,476,364,58,gold,10);paint.text(lost?'RETRY   ·   ENTER':paused?'RESUME   ·   ENTER':'BEGIN THE HUNT   →',640,505,21,navy,'sans-serif')
}
