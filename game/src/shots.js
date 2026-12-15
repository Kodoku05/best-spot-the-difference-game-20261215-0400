const frames={
  cover:[0,[0,1,2,3],72],market:[1,[0,1,2,3,5,6,8],26],observatory:[3,[0,6],85],clear:[2,[0,1,2,3,4,5,6,7,8,9],74]
}
export function prepareScreenshot(state,loadPlate,markDifferenceFound){
  const name=new URLSearchParams(location.search).get('shot')
  if(!Object.hasOwn(frames,name))return
  const [index,found,oil]=frames[name]
  state.unlocked=index;loadPlate(index);state.oil=oil;state.frozen=true
  for(const id of found)markDifferenceFound(id)
  state.pop=null;state.time=1
  if(name==='cover')Object.assign(state,{lens:true,pointer:{side:1,x:484,y:210}})
  if(name==='market'){state.hints=2;state.beacon={id:4,start:0}}
  if(name==='observatory')Object.assign(state,{keyboard:true,pointer:{side:1,x:454,y:130}})
}
