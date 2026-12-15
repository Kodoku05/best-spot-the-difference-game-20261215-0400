import {brushes,plate,ink,cream,gold,wood,teal,red} from './paint-primitives.js'

export const harbor=plate('Lantern Harbor at Dusk','Harbor',drawLanternHarbor,[
  [103,204,23,'Tower window'],[390,92,23,'Gull'],[290,337,26,'Sail emblem'],[520,462,24,'Crate stamp'],[271,205,24,'Pennant'],[484,215,21,'Clock face'],[118,456,21,'Port number'],[420,392,22,'Buoy stripe'],[177,379,19,'Porthole'],[544,100,23,'Lantern tassel']])

function drawLanternHarbor(ctx,variant){
  const {sky,stars,glow,oval,rect,line,curve,poly,random,gradient,building,tree,star,lantern,sign,text}=brushes(ctx)
  sky(320,'#142553','#534487','#df617c','#ffb454','#fff099');stars(145,72)
  glow(278,115,130,'#ffba5aaa');oval(278,115,47,47,'#fff1ab');oval(269,101,38,38,'#ffefaa');
  for(let band=0;band<14;band++){
    const x=random()*670-50,y=58+random()*146,w=24+random()*80
    oval(x,y,w,3,'#ffb08797');oval(x-12,y-4,w*.56,6,'#ffad9599');line('#ffe49d99',1,x-w,y+5,x+w,y+5)
  }
  for(const [x,y,size] of [[190,108,13],[220,83,10],[390,92,16],[346,142,10],[424,124,8],[164,149,8]]){
    if(variant&&x===390)continue
    curve(ink,3,x-size,y-6,x-5,y-7,x,y+2,x+5,y-7,x+size,y-6)
  }
  for(let ridge=0;ridge<3;ridge++){
    const peaks=[-20,310];for(let x=-20;x<=640;x+=30)peaks.push(x,166+ridge*28+random()*42+52*Math.sin(x/180))
    poly(['#aa5072','#68487a','#343764'][ridge],[...peaks,640,324])
  }
  for(let x=318;x<610;x+=32)building(x,241-random()*63,34,108,'#a26574','#443152')
  for(let x=365;x<610;x+=46)building(x,241-random()*24,49,88,['#f59850','#da6c59','#77969a'][Math.floor(random()*3)],wood)
  rect(463,187,43,115,'#ce7857',0,ink);poly(ink,[455,190,484,130,515,190]);line(gold,2,484,131,484,115);star(484,115,7);oval(484,215,15,15,variant?teal:cream,ink,3);line(ink,2,484,205,484,215,491,219)
  rect(327,288,285,29,ink);for(let x=346;x<610;x+=32){oval(x,314,11,18,'#65425a');line(gold,2,x-6,287,x+6,287)}
  for(let x=0;x<185;x+=19)tree(x,303,46+random()*90,'#243354')
  building(2,240,78,62,'#ed9f64',red)
  poly(gradient(153,300,cream,'#dc856c'),[80,148,124,148,141,301,61,301],ink,3)
  for(const y of [163,228])poly(red,[80-(y-149)/8,y,124+(y-149)/9,y,128+(y-149)/9,y+29,76-(y-149)/8,y+29])
  poly('#42265055',[112,150,124,150,141,300,112,300]);rect(96,194,14,21,variant?gold:ink,6,ink);rect(92,267,21,33,ink,9);oval(107,284,2,2,gold)
  rect(77,100,50,46,gradient(100,146,gold,'#fffba5'),2,ink,4);poly(red,[67,101,102,69,137,101],ink,4);line(ink,3,102,69,102,54);oval(102,55,5,5,gold,ink)
  poly('#ffe47d42',[102,122,350,96,350,149]);glow(102,121,79);oval(102,122,10,17,'#ffffcc');for(let x=72;x<=132;x+=15)line(ink,3,x,131,x,148);rect(65,145,74,9,ink,3);line(ink,3,68,131,136,131)
  for(let x=-10;x<200;x+=22)oval(x,316,31,15+random()*12,'#252642','#48354d')
  rect(0,317,600,235,gradient(317,550,'#e47967','#27739a','#13446a','#101f40'))
  for(let index=0;index<530;index++){
    const x=random()*600,y=318+random()*223
    line(Math.abs(x-280)<random()*93||Math.abs(x-103)<random()*35?['#ffd473','#ffab59','#f88258'][index%3]:['#ffb97699','#5bfcea66','#18295199'][index%3],1+random()*3,x,y,x+random()*23,y)
  }
  function sailboat(x,y,scale){
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale)
    line(ink,5,0,0,0,-174);line(wood,2,-94,-1,0,-162,118,1)
    poly(variant&&scale===1?teal:red,[0,-174,39,-164,0,-155],ink)
    poly(gradient(-155,0,cream,'#ffb968'),[-7,-146,-13,-17,-86,-9],ink,3)
    poly(gradient(-135,0,'#ff9863','#e44138','#a52542'),[7,-139,104,-16,8,-9],ink,3)
    for(let row=0;row<4;row++)line('#ffe38899',2,10,-108+row*25,27+row*20,-108+row*25)
    line(cream,4,13,-119,89,-22);star(37,-32,15,cream,variant&&scale===1?4:5)
    poly(ink,[-113,-6,126,-6,94,27,-84,27]);line(gold,4,-107,-1,117,-1);line(red,5,-83,21,94,21)
    for(let col=-76;col<100;col+=25)if(!variant||col!==-76||scale!==1)oval(col,10,5,5,cream,wood)
    curve(cream,2,-114,28,-68,32,8,29,90,28,123,26);ctx.restore()
  }
  sailboat(520,346,.45);sailboat(253,369,1)
  for(const x of [40,420,572]){const y=x===420?392:371;line(ink,3,x,y,x,y-22);oval(x,y,14,13,red,ink);line(variant&&x===420?ink:cream,6,x-12,y,x+12,y);line(cream,2,x-20,y+12,x+19,y+12)}
  for(const side of [0,1]){
    ctx.save();ctx.translate(side*600,0);ctx.scale(side?-1:1,1)
    for(let row=0;row<6;row++){const y=429+row*24,w=111+row*30;poly(gradient(y,y+24,'#c37748','#643745'),[0,y,w,y,w+29,y+24,0,y+24],ink,3);line('#ffbc77',1,0,y+4,w,y+4);for(let x=10;x<w;x+=47)line(wood,2,x,y+12,x+24,y+12)}
    for(const x of [28,151]){const y=394+x*.41;rect(x-15,y,30,117,wood,4,ink,3);oval(x,y,15,6,'#eea05a',ink);for(let row=0;row<4;row++)curve(gold,3,x-16,y+9+row*5,x,y+16+row*5,x+16,y+9+row*5)}
    curve('#efae63',5,28,424,62,507,151,472);ctx.restore()
  }
  sign(83,456,132,variant?'PIER 8':'PIER 3',22)
  for(let row=0;row<5;row++)oval(93,530-row*5,43-row*3,10,null,'#eda75e',4)
  rect(477,422,88,85,'#a95736',3,ink,4);for(let x=484;x<565;x+=18)line(wood,2,x,427,x,502);line(gold,6,484,429,558,499);line(gold,6,484,499,558,429);oval(520,462,16,16,wood,cream);star(520,462,12,gold,variant?4:6)
  curve(ink,4,368,-10,454,67,612,29);for(const [x,y,size] of [[440,43,.57],[544,62,1.1],[593,55,.6]]){line(ink,3,x,20,x,y);lantern(x,y,size);if(x===544&&!variant)line(red,8,x,95,x,112)}
}

export const market=plate('The Night Market','Market',drawNightMarket,[[74,117,21,'Paper light'],[270,89,20,'Moon star'],[461,180,24,'Tea sign'],[151,234,29,'Stripe'],[321,291,19,'Banner crest'],[219,375,21,'Jar lid'],[518,340,20,'Cat collar'],[99,424,20,'Price'],[378,463,21,'Spice jar'],[488,504,20,'Crate nail']])
function drawNightMarket(ctx,variant){
  const {sky,stars,oval,line,curve,poly,rect,glow,star,building,lantern,sign,cat,text,gradient,planks}=brushes(ctx)
  sky(550,'#191942','#654689','#ef7371','#ffcc68');stars(230);glow(320,110,84);oval(320,110,32,32,cream);if(!variant)star(270,89,12)
  for(let x=-10;x<600;x+=60)building(x,174+55*Math.sin(x/103),61,240,'#b35655',ink)
  planks(361);for(let x=0;x<620;x+=33)line('#ff9d6a66',2,298,361,x*2-310,550)
  for(const x of [0,365]){
    rect(x,208,232,240,'#55223b',0,ink);for(let col=0;col<7;col++){
      const left=x+col*33,color=variant&&left===132?teal:col%2?cream:x?teal:red
      poly(color,[left+15,203,left+42,203,left+33,249,left,249],ink);oval(left+16,250,16,16,color,ink)
    }
    for(let pos=x+15;pos<x+232;pos+=94)rect(pos,268,10,158,wood,1,ink)
    for(let pos=x+46;pos<x+230;pos+=68){line(gold,2,pos,267,pos,297);lantern(pos,303,.78)}
    sign(x+112,180,159,x?(variant?'SEA':'TEA'):'SPICES',24)
  }
  for(let row=0;row<2;row++){
    curve(ink,4,-5,12+row*62,300,105+row*62,610,0+row*62)
    for(let x=28+row*46;x<600;x+=93){const y=14+row*62+42*Math.sin(x/192);line(ink,2,x,y,x,y+21);lantern(x,y+25,.69,variant&&x===74?teal:red)}
  }
  for(const x of [255,321]){line(ink,3,x,170,x,259);poly(x===255?red:teal,[x-19,246,x+19,246,x+19,333,x,321,x-19,333],gold);star(x,291,14,cream,x===321&&variant?4:6)}
  function jar(x,y,color){oval(x,y,18,23,color,ink,3);rect(x-15,y-24,30,7,x===219&&variant?teal:gold,2,ink);line(cream,2,x-11,y-9,x-13,y);rect(x-15,y-3,30,13,cream,2);star(x,y+3,6,wood)}
  for(let x=19;x<=219;x+=40)jar(x,395,[red,teal,'#ad4882'][(x-19)/40%3]);
  rect(0,416,249,144,wood,2,ink);rect(0,418,250,12,gold,2,ink);sign(94,424,83,variant?'$6':'$8',22)
  for(let x=0;x<236;x+=49){oval(x,512,35,42,'#b76539',ink);for(let row=0;row<5;row++)for(let col=0;col<=row;col++)oval(x+col*10-row*5,462+row*8,6,6,x%2?gold:'#ed5942',wood,1);curve(cream,3,x-24,499,x,508,x+24,499)}
  rect(345,391,267,166,'#b86540',1,ink);for(let x=350;x<600;x+=22)line(wood,3,x,396,x,550)
  rect(462,363,113,163,'#944437',2,ink,4);line(gold,6,469,373,565,515);line(gold,6,565,373,469,515);if(!variant)oval(488,504,6,6,ink,gold)
  cat(518,334);line(variant?red:gold,5,503,340,532,340);oval(518,346,4,4,cream)
  for(let x=378;x<460;x+=42)jar(x,463,variant&&x===378?red:teal)
  for(let x=360;x<460;x+=35)jar(x,521,x%2?red:'#d78036')
}
