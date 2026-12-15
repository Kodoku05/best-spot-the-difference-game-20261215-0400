import {brushes,plate,ink,cream,gold,wood,teal,red} from './paint-primitives.js'

export const greenhouse=plate('The Glass Greenhouse','Glasshouse',drawGlassGreenhouse,[[109,95,21,'Butterfly'],[293,81,18,'Skylight'],[486,144,21,'Mercury'],[203,205,19,'Orchid'],[414,278,21,'Pot band'],[92,338,21,'Leaf'],[262,411,21,'Watering can'],[525,390,18,'Flower center'],[342,506,20,'Seed packet'],[74,485,20,'Pot number']])
function drawGlassGreenhouse(ctx,variant){
  const {sky,glow,rect,oval,line,curve,poly,random,gradient,planks,text,star,lantern}=brushes(ctx)
  sky(550,'#1c5570','#83d2bc','#ffdfa0','#215552');glow(300,215,235)
  for(let index=0;index<140;index++)oval(random()*600,215+random()*180,random()*40,random()*64,'#175a5666')
  for(let x=0;x<=600;x+=75){line(ink,7,x,410,x,129,300+(x-300)*.25,-4);line('#ffe9a0',1,x+3,410,x+3,129,303+(x-300)*.25,-4)}
  for(const y of [35,129,240,332])line(ink,8,0,y,600,y)
  for(let x=0;x<600;x+=75)line('#dbfff84d',8,x+16,190,x+39,148)
  star(293,81,15,variant?red:cream,6);planks(316);rect(0,301,600,21,'#bc7548',3,ink)
  function leaf(x,y,angle,color){oval(x,y,12,32,color,ink,1.5,angle);line('#c6d87599',2,x-24*Math.sin(angle),y+24*Math.cos(angle),x+20*Math.sin(angle),y-20*Math.cos(angle))}
  for(const x of [8,52,402,557,599]){const length=80+random()*160;curve(ink,3,x,0,x+24,80,x,length);for(let y=0;y<length;y+=22)leaf(x+Math.cos(y)*17,y,Math.cos(y),y%4?teal:'#579342')}
  function orchid(x,y,color,center=gold){for(let petal=0;petal<5;petal++){const angle=petal*1.257;oval(x+14*Math.sin(angle),y-14*Math.cos(angle),10,16,color,wood,1.5,angle)}oval(x,y,7,7,center,wood)}
  function pot(x,y,color){poly(gradient(y-60,y,color,wood),[x-40,y-60,x+40,y-60,x+29,y,x-29,y],ink,3);rect(x-45,y-66,90,14,color,4,ink);line(x===414&&variant?teal:gold,6,x-34,y-25,x+34,y-25);for(let side=-1;side<=1;side++)leaf(x+side*27,y-88,side*.9,side?teal:'#80aa47')}
  for(const x of [65,181,300,414]){pot(x,303,'#d96748');curve(ink,3,x,238,x-28,153,x+10,158);orchid(x+8,159,x===300?cream:'#f47592');orchid(x+22,205,x===181&&variant?cream:'#df4381')}
  rect(473,83,26,128,cream,13,ink);line(ink,6,486,102,486,193);line(red,5,486,variant?158:131,486,192);oval(486,194,8,8,red)
  for(const x of [109,359,565]){const y=x===109?95:240;for(const side of [-1,1])oval(x+side*10,y,9,15,variant&&x===109?red:gold,ink,2,.55*side);line(ink,4,x,y-9,x,y+11)}
  lantern(212,81,.8);line(ink,2,212,0,212,62)
  for(const x of [74,165,419,525]){pot(x,513,x===419?teal:'#d9663b');line(ink,4,x,441,x+18,338);leaf(x+18,338,.6,x===74&&variant?'#bed75a':teal);orchid(x,390,'#ff909c',x===525&&variant?ink:gold)}
  text(variant?'9':'6',74,485,21,ink);oval(318,440,33,36,null,cream,8);poly(teal,[236,446,175,376,221,461],ink);rect(222,397,91,95,teal,12,ink,3);oval(267,399,45,12,ink,cream);star(262,420,11,variant?red:cream);rect(313,470,58,68,cream,3,wood);text('SEED',342,484,14,ink);star(342,509,17,red,variant?5:8)
}

export function celestialGlobe(ctx,x,y,radius,variant){
  const {oval,line,gradient,star}=brushes(ctx)
  line(gold,7,x,y,x,y+radius+14);oval(x,y+radius+16,radius*.65,6,wood,gold)
  oval(x,y,radius+6,radius+6,null,gold,3);oval(x,y,radius,radius,gradient(y-radius,y+radius,'#30b6b0','#27518a',ink),ink,3)
  for(let index=1;index<=3;index++){oval(x,y,radius*index/4,radius,null,'#fff6ac77',1,index*.3);oval(x,y,radius,radius*index/4,null,'#fff6ac77',1,.3)}
  line(gold,4,x-radius*.5,y+radius*1.1,x+radius*.5,y-radius*1.1);star(x-15,y-12,variant?5:13,cream)
}
export const observatory=plate('The Observatory Roof','Observatory',drawObservatoryRoof,[[98,109,22,'Moon crater'],[451,89,23,'Comet tail'],[280,154,18,'Constellation'],[527,259,20,'Dome slit'],[170,239,19,'Lens band'],[329,359,20,'Pivot'],[86,361,19,'Owl beak'],[477,436,19,'Globe star'],[194,489,20,'Chart route'],[381,511,19,'Tripod foot']])
function drawObservatoryRoof(ctx,variant){
  const {sky,oval,line,curve,star,stars,glow,rect,poly,gradient,tree,random,planks,lantern}=brushes(ctx)
  sky(550,'#0e1035','#2f2876','#934c97','#ff915e','#231b42');for(let index=0;index<85;index++){const x=random()*600;glow(x,300-x*.51+random()*120-60,53,'#4eb4ff1a')}stars(336,278)
  glow(104,111,120,'#ffe19288');oval(104,111,54,54,'#ffedb2',cream,3);for(const [x,y,radius] of [[72,99,10],[130,138,12],[80,133,7],[123,80,6],[98,109,14]])if(!variant||x!==98)oval(x,y,radius,radius,'#e8bc79')
  for(let row=0;row<3;row++)if(row!==1||!variant)curve(['#8bdcff',cream,'#ed94fa'][row],3,392,112,456,88+row*4,532,39+row*10)
  glow(392,112,40);star(392,112,17)
  const points=[181,53,221,105,280,154,336,112,321,54,236,68,221,105];line('#8ec6e8',1.5,...points);for(let pos=0;pos<points.length;pos+=2)star(points[pos],points[pos+1],variant&&pos===4?3:10)
  for(let x=0;x<=600;x+=20)tree(x,405,70+random()*95,'#191c42');oval(520,301,105,103,gradient(198,300,'#67b4c4','#364377',ink),ink,4)
  for(let x=426;x<=615;x+=32)curve('#b8c3cc',2,510,201,x,224,x,301)
  line(ink,23,506,205,527,258,527,305);if(variant)rect(518,244,17,32,gold)
  rect(410,300,201,105,'#514574',0,ink);rect(402,298,210,14,wood,0,gold);for(let x=433;x<600;x+=34)rect(x,337,14,35,gold,7,ink,3)
  planks(415,'#944a59');for(let x=0;x<600;x+=44)line(ink,6,x,374,x,422);line(ink,12,0,380,600,380);line(gold,2,0,374,600,374)
  oval(86,349,33,44,'#8b4e50',ink,3);poly(wood,[54,339,49,300,87,321,122,300,117,340],ink);for(const x of [71,101]){oval(x,341,16,18,cream,ink);oval(x,341,9,11,ink);oval(x-3,337,3,3,cream);line(gold,5,x,388,x,394)}poly(variant?red:gold,[78,354,94,354,86,370],ink)
  for(const x of [249,320,381]){line(ink,19,329,359,x,514);line('#d77a42',9,329,359,x,511);rect(x-10,503,22,14,variant&&x===381?red:gold,3,ink)}
  ctx.save();ctx.translate(329,341);ctx.rotate(.58);rect(-212,-31,235,62,gradient(-31,31,'#ffe884','#c57a3e','#663547'),6,ink,4);rect(-28,-18,117,36,'#3e5075',5,ink,3);rect(83,-25,17,50,gold,4,ink)
  for(const x of [-210,-190,-84,-40,9,55])rect(x-6,-34,13,68,x===-190&&variant?red:ink,3,gold,2)
  oval(-215,0,16,36,'#62dcd1',ink,5);oval(-217,-9,6,15,cream);ctx.restore();oval(329,359,32,32,wood,gold,4);star(329,359,22,cream,variant?5:8)
  celestialGlobe(ctx,492,448,62,variant);lantern(37,491,1.24)
  poly('#f6cd8e',[94,450,225,443,256,526,69,532],wood,3);for(let row=0;row<4;row++)line(wood,1,104,463+row*13,143,461+row*13);oval(194,489,32,32,null,wood);star(194,489,26,variant?teal:wood,8);line(cream,6,86,532,253,527)
}
