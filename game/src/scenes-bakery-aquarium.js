import {brushes,plate,ink,cream,gold,wood,teal,red} from './paint-primitives.js'

export const bakery=plate('Bakery Street, Morning','Bakery',drawBakeryStreet,[[97,91,18,'Curtain'],[292,89,18,'Minute hand'],[480,117,19,'Shutter'],[234,177,19,'Shop name'],[385,241,19,'Awning trim'],[130,335,18,'Baguette score'],[321,374,18,'Bun seeds'],[482,341,19,'Door knob'],[214,478,18,'Wheel hub'],[536,482,18,'Pigeon wing']])
function drawBakeryStreet(ctx,variant){
  const {sky,gradient,rect,oval,line,poly,sign,text,star,windows,lantern,curve}=brushes(ctx)
  sky(550,'#f4ad77','#ffe4a8','#ef9964');for(let y=0;y<440;y+=24)for(let x=-y%48;x<600;x+=58)rect(x,y,56,22,'#c6613930',4)
  rect(0,0,600,22,teal,0,ink);for(const x of [97,480]){
    rect(x-53,37,106,104,wood,7,ink);windows(x-43,46,3,2,30);rect(x-66,131,132,13,cream,3,ink)
    for(const side of [-1,1]){const left=x+side*72-15;rect(left,42,30,87,teal,3,ink);for(let y=49;y<129;y+=10)line(ink,2,left+4,y,left+25,y)}
    if(x===97)poly(variant?red:cream,[76,40,111,40,102,90,116,124,75,124,88,93]);else if(variant)rect(465,93,30,34,teal,2,ink)
  }
  oval(292,88,51,51,wood,ink,4);oval(292,88,43,43,cream,gold,4);for(let step=0;step<12;step++)oval(292+35*Math.cos(step*.524),88+35*Math.sin(step*.524),2,2,wood);line(ink,4,278,76,292,88,variant?314:302,variant?91:64)
  sign(238,177,292,'',26);text('BUN',177,177,26);text(variant?'&':'+',234,177,26);text('TEA',292,177,26)
  rect(0,256,600,195,teal,0,ink);rect(47,272,370,133,'#532a3c',5,ink,4);rect(441,270,117,182,wood,4,ink);rect(452,284,95,113,'#385066',4,gold);sign(499,315,83,'OPEN');oval(variant?497:482,350,7,7,gold,ink)
  for(let x=-20;x<620;x+=35){const color=x%70===-20||x%70===50?red:cream;poly(color,[x+10,204,x+45,204,x+35,246,x,246],wood);oval(x+17,246,17,17,color,wood);if(variant&&x===365)star(385,241,11,wood)}
  for(let x=70;x<240;x+=30){oval(x,344,16,57,'#dc822d',ink,2,.26);for(let y=307;y<380;y+=15)if(!variant||x!==130||y!==337)line(cream,5,x-6+(344-y)*.25,y,x+7+(344-y)*.25,y+5)}
  for(let y=307;y<400;y+=33)for(let x=265;x<413;x+=55){oval(x,y,28,19,gradient(y-18,y+17,cream,'#d36421'),wood);if(!variant||x!==320||y!==373)for(let pos=-1;pos<=1;pos++)oval(x+pos*8,y-4,2,4,wood)}
  rect(28,401,405,16,cream,3,wood);for(const x of [25,575])lantern(x,314,1)
  rect(0,452,600,110,gradient(452,550,'#db8762','#704158'));for(let row=459;row<550;row+=20)for(let x=-row%52;x<600;x+=52)rect(x,row,50,19,'#ffc88755',6,wood,1)
  for(const x of [85,214]){oval(x,478,49,49,null,ink,7);for(let angle=0;angle<6.26;angle+=.524)line(cream,1,x,478,x+47*Math.cos(angle),478+47*Math.sin(angle))}
  line(red,7,85,478,118,428,185,428,145,478,85,478,118,428,110,411);line(ink,6,100,412,125,412);line(teal,7,118,428,145,478,187,428,214,478,171,392,189,383);oval(214,478,9,9,variant?cream:ink);rect(198,393,50,32,'#c17a32',6,wood)
  for(const x of [342,402,536]){const y=483+18*Math.sin(x);oval(x,y,22,16,'#577084',ink);oval(x+13,y-18,11,12,teal,ink);oval(x+16,y-21,2,2,cream);poly(gold,[x+23,y-19,x+33,y-14,x+21,y-13]);curve(variant&&x===536?cream:ink,6,x-24,y-2,x,y+11,x+3,y-5);line(wood,3,x,y+16,x,y+24,x+6,y+24)}
}

export const aquarium=plate('The Coral Aquarium','Aquarium',drawCoralAquarium,[[118,93,18,'Fin'],[327,74,17,'Bubble pair'],[467,162,18,'Stripe'],[228,211,19,'Eye'],[72,264,19,'Branch'],[342,313,18,'Tail spot'],[472,360,18,'Helmet bolt'],[130,412,18,'Latch'],[272,475,19,'Starfish'],[540,483,18,'Pearl']])
function drawCoralAquarium(ctx,variant){
  const {sky,rect,oval,poly,line,curve,random,gradient,glow,star}=brushes(ctx)
  sky(550,'#37d8cf','#137fa3','#124375','#19274f');for(let x=-100;x<800;x+=112)poly('#aaffed20',[x,0,x+45,0,x-120,425,x-225,425]);for(let index=0;index<92;index++){const x=random()*600,y=random()*455,radius=2+random()*7;oval(x,y,radius,radius,null,'#c2ffff77',1);oval(x-2,y-2,1,1,cream)}
  for(let x=0;x<620;x+=18){const y=299+random()*170;curve('#135467',10,x,518,x-42,y+30,x,y);for(let row=y;row<455;row+=28)oval(x-12,row,9,28,random()<.5?'#188984':'#12726f',ink,1,Math.sin(row))}
  for(let x=0;x<600;x+=96)oval(x,550,128,78+random()*60,gradient(435,550,'#ffc378','#c16858'),wood)
  for(let index=0;index<144;index++)oval(random()*600,472+random()*78,random()*6,2,'#87455088')
  function coral(x,y,size,depth){if(depth===0)return;for(const side of [-1,1]){line('#ff6662',depth*3,x,y,x+side*size,y-size*1.3);coral(x+side*size,y-size*1.3,size*.55,depth-1)}}
  coral(22,410,55,4);coral(566,456,47,4);coral(236,467,34,4);if(!variant)line('#ff8371',7,68,279,72,253,86,244)
  function fish(x,y,size,color){ctx.save();ctx.translate(x,y);ctx.scale(size,size);poly(color,[-37,0,-74,-33,-68,0,-74,33],ink,3);poly(variant&&x===118?teal:gold,[-21,-17,0,-43,20,-18],ink);oval(0,0,53,28,color,ink,3);for(const pos of [-27,-6,14])if(!variant||x!==474||pos!==-6)curve(cream,7,pos,-22,pos+12,0,pos,22);oval(32,-4,9,9,cream,ink);oval(variant&&x===196?36:31,-4,5,5,ink);oval(-12,8,20,8,gold,wood,2,-.32);if(x===395&&!variant)oval(-58,0,7,7,cream);ctx.restore()}
  fish(118,113,.96,red);fish(474,162,1.18,'#ff8a31');fish(196,215,1,'#d95183');fish(395,313,.91,teal);fish(257,133,.48,red);fish(394,64,.56,red);fish(295,262,.45,gold)
  for(const y of [71,94,115])if(!variant||y!==71)oval(327,y,10,10,null,cream,2)
  rect(56,397,150,86,wood,7,ink,4);rect(56,354,150,57,'#aa4f32',19,ink,4);for(const x of [70,180])rect(x,354,12,128,gold,4,ink);rect(55,400,153,12,gold,2,ink);rect(119,395,23,31,variant?teal:gold,4,ink);oval(130,409,4,6,ink);glow(130,397,62)
  oval(441,412,70,70,gradient(342,490,gold,'#ae5130'),ink,4);rect(365,463,155,23,gold,7,ink);oval(441,412,47,47,ink,cream,6);oval(441,412,35,35,teal,gold,3);for(let x=420;x<=462;x+=14)line(ink,4,x,385,x,439);for(let step=0;step<12;step++)if(!variant||step!==10)oval(441+60*Math.cos(step*.524),412+60*Math.sin(step*.524),5,5,ink,cream)
  for(const x of [56,272,380])star(x,x===272?475:512,29,'#f04b3a',variant&&x===272?6:5);oval(540,498,31,11,'#a96193',ink);if(!variant)oval(540,483,10,10,cream,wood)
}
