import {brushes,plate,ink,cream,gold,wood,teal,red} from './paint-primitives.js'
import {celestialGlobe} from './scenes-greenhouse-observatory.js'

export const cable=plate('The Mountain Cable Car','Cable Car',drawMountainCableCar,[[100,83,17,'Cloudlet'],[321,125,17,'Snow shelf'],[471,91,18,'Flag seam'],[151,198,19,'Cab number'],[370,230,18,'Cab light'],[510,296,18,'Station pane'],[92,352,18,'Tree tip'],[239,400,17,'Route'],[430,422,17,'Goat bell'],[329,504,17,'Trail mark']])
function drawMountainCableCar(ctx,variant){
  const {sky,oval,glow,poly,line,curve,rect,random,tree,building,sign,star,text,gradient}=brushes(ctx)
  sky(550,'#367db0','#9de0df','#ffe3ab','#b090ad');glow(393,85,100);oval(393,85,42,42,cream)
  for(const x of [74,223,524]){const y=x===74?90:54;oval(x,y,67,10,cream);oval(x-9,y-10,24,16,cream);if(x!==74||!variant)oval(x+26,y-9,19,13,cream)}
  for(const [x,y] of [[40,130],[190,69],[330,90],[513,163]]){
    poly('#6678a2',[x-193,392,x,y,x+187,392]);poly('#39517b',[x,y,x+187,392,x-20,310,x+22,y+98]);poly('#ffefda',[x-64,y+92,x,y,x+60,y+88,x+15,y+61,x-4,y+80,x-26,y+63]);if(x===330&&variant)poly('#7782ab',[310,137,324,114,333,135])
  }
  for(let x=0;x<640;x+=13)tree(x,422,random()*147+43,x%2?'#196063':'#183958');tree(92,444,variant?77:102,teal)
  line(ink,5,451,80,451,268);poly(red,[451,79,497,89,451,105],ink);if(!variant)line(cream,3,470,85,470,97)
  building(400,245,200,134,'#dd7c48',wood);rect(498,281,25,32,variant?gold:ink,2,wood);line(cream,2,510,281,510,313);sign(535,242,118,'SUMMIT');
  for(let row=0;row<2;row++)curve(ink,3,0,59+row*9,289,186+row*9,600,158+row*9)
  for(const x of [151,370]){const y=x===151?179:230;line(ink,6,x,y-71,x,y-27);rect(x-54,y-32,108,74,red,18,ink,4);rect(x-56,y-35,112,12,wood,5,ink);for(let pos=-1;pos<=1;pos++)rect(x+pos*31-13,y-19,26,28,'#79c6dd',5,ink);line(cream,3,x-50,y+11,x+50,y+11);text(x===151?(variant?'03':'08'):'12',x,y+25,19);oval(x+8,y,5,5,x===370&&variant?red:cream)}
  poly(gradient(370,550,'#fff3ce','#90b6c9'),[0,437,137,445,305,416,600,343,600,550,0,550]);for(let index=0;index<80;index++){const x=random()*600,y=random()*101+450;line('#537fa86b',2,x,y,x+random()*18,y-3)}
  for(const x of [7,62,560,604])tree(x,531,154,ink);line(wood,10,215,370,215,515);sign(215,400,137,variant?'TRAIL 5':'TRAIL 6',18)
  oval(390,431,42,25,cream,ink);for(const x of [365,412])line(ink,6,x,442,x+4,471);curve(wood,6,430,397,424,368,408,370);oval(433,401,22,21,cream,ink);oval(441,397,3,4,ink);line(red,6,418,416,442,416);oval(430,425,6,7,variant?teal:gold,ink);star(329,504,12,wood,variant?4:6)
}

export const mapRoom=plate('The Map Room','Map Room',drawMapRoom,[[98,101,17,'Plate motif'],[272,106,16,'Island'],[387,179,17,'Compass'],[497,86,17,'Ladder rung'],[209,247,17,'Route stop'],[78,331,17,'Globe star'],[314,366,17,'Wick'],[459,414,17,'Wax seal'],[183,474,17,'Cat whiskers'],[366,507,16,'Scroll ribbon']])
function drawMapRoom(ctx,variant){
  const {sky,rect,oval,line,curve,poly,star,glow,planks,random,gradient,text,cat,lantern}=brushes(ctx)
  sky(550,'#272038','#853f3a','#372035');for(let x=0;x<600;x+=24)line('#ffbe692e',2,x,0,x,390)
  for(let y=26;y<390;y+=88){for(let x=0;x<600;x+=17){const height=39+random()*39;rect(x,y+78-height,16,height,[red,wood,teal,'#704265'][Math.floor(random()*4)],3,ink);line(gold,2,x+3,y+88-height,x+12,y+88-height);line(gold,2,x+3,y+69,x+12,y+69)}rect(0,y+78,600,10,wood,2,ink)}
  rect(130,27,323,281,wood,5,ink,4);rect(141,38,301,258,gradient(38,296,'#eeac57','#ffe29d','#cd7545'),4,gold,4)
  for(let x=153;x<440;x+=20)line('#7d442955',1,x,42,x,290);for(let y=51;y<296;y+=20)line('#7d442955',1,146,y,440,y)
  for(const [x,y,size] of [[205,132,47],[323,202,42],[355,102,30],[254,211,23]]){const points=[];for(let angle=0;angle<6.25;angle+=.34){const radius=size*(.5+random()*.7);points.push(x+Math.sin(angle)*radius,y+Math.cos(angle)*radius*1.35)}poly('#67896a',points,wood)}
  if(!variant)oval(272,106,7,11,teal,wood);curve(wood,2,176,159,150,255,209,247,290,241,310,172);for(const x of [186,209,232])oval(x,247,5,5,variant&&x===209?gold:red,wood)
  for(const x of [98,387]){const y=x===98?101:179;oval(x,y,x===98?47:33,x===98?47:33,x===98?teal:cream,wood,5);oval(x,y,29,29,null,gold,2);star(x,y,28,x===98?cream:wood,variant?6:8);star(x,y,16,red);text('N',x,y-34,12)}
  for(let row=0;row<9;row++){const x=497+row*6,y=86+row*48;if(row||!variant)line(gold,8,x-32,y,x+32,y)}for(const x of [461,521])line('#b9703e',13,x,30,x+62,508)
  planks(389);celestialGlobe(ctx,93,343,70,variant);lantern(34,193,.78);line(ink,3,34,0,34,173)
  for(const x of [277,314,351]){const y=x===314?366:340;oval(x,433,22,7,wood,gold);rect(x-12,y+11,24,420-y,cream,4,wood);if(!variant||x!==314){glow(x,y,82);oval(x,y,7,16,gold);oval(x,y+4,4,9,'#fffed1')}}
  for(const [x,y] of [[459,414],[366,507],[497,478],[104,525]]){rect(x-70,y-15,140,30,cream,4,wood);oval(x-70,y,8,15,gold,wood);oval(x-70,y,3,8,wood);rect(x-8,y-16,16,32,variant&&x===366?teal:red);oval(x,y,11,11,red,wood);star(x,y,8,gold,variant&&x===459?4:6)}
  oval(226,493,88,18,red,ink);cat(203,466,true);for(let row=0;row<(variant?1:3);row++)line(cream,1,190,469+row*3,170,466+row*6)
}
