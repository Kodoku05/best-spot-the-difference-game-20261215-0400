export const ink='#172039', gold='#ffbf58', cream='#ffecac', teal='#248f91', red='#df5041', wood='#753944'
export function plate(name,chip,paint,points){
  return {name,chip,paint,differences:points.map(([x,y,radius,label])=>({x,y,radius,label}))}
}
export function brushes(ctx){
  let seed=Number(new URLSearchParams(location.search).get('seed')||718)>>>0
  function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  ctx.lineCap=ctx.lineJoin='round'
  function finish(fill,stroke,width){
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
  }
  function rect(x,y,w,h,fill,rad=0,stroke,width=2){ctx.beginPath();ctx.roundRect(x,y,w,h,rad);finish(fill,stroke,width)}
  function oval(x,y,rx,ry,fill,stroke,width=2,angle=0){ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,Math.PI*2);finish(fill,stroke,width)}
  function poly(fill,points,stroke,width=2){ctx.beginPath();for(let pos=0;pos<points.length;pos+=2)ctx.lineTo(points[pos],points[pos+1]);if(fill)ctx.closePath();finish(fill,stroke,width)}
  function line(color,width,...points){poly(null,points,color,width)}
  function curve(color,width,...points){ctx.beginPath();ctx.moveTo(...points.slice(0,2));for(let pos=2;pos<points.length;pos+=4)ctx.quadraticCurveTo(...points.slice(pos,pos+4));finish(null,color,width)}
  function text(value,x,y,size,color=cream,font='serif',align='center',weight=700){ctx.font=`${weight} ${size}px ${font}`;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(value,x,y)}
  function gradient(top,bottom,...colors){const paint=ctx.createLinearGradient(0,top,0,bottom);colors.forEach((color,index)=>paint.addColorStop(index/(colors.length-1),color));return paint}
  function sky(height,...colors){rect(0,0,600,height,gradient(0,height,...colors))}
  function glow(x,y,radius,color='#ffd453aa'){const paint=ctx.createRadialGradient(x,y,0,x,y,radius);paint.addColorStop(0,color);paint.addColorStop(1,color.slice(0,7)+'00');oval(x,y,radius,radius,paint)}
  function star(x,y,size,color=cream,count=4){const points=[];for(let step=0;step<count*2;step++){const angle=step*Math.PI/count,rad=step%2?size*.36:size;points.push(x+rad*Math.sin(angle),y-rad*Math.cos(angle))}poly(color,points)}
  function stars(height,count=100){for(let index=0;index<count;index++)star(random()*600,random()*height,index%10?random()*2+1:5,'#fff4c6db')}
  function lantern(x,y,size=1,color=red){
    ctx.save();ctx.translate(x,y);ctx.scale(size,size);glow(0,0,63,'#ff9b38aa');oval(0,0,19,24,color,ink,2);oval(0,0,13,23,'#ff9b34');oval(0,0,6,22,cream);for(let row=-14;row<=14;row+=7)line('#af301958',1,-16,row,16,row);rect(-11,-26,22,6,ink,2);rect(-11,20,22,6,ink,2);line(gold,3,0,26,0,34);star(0,36,5);ctx.restore()
  }
  function sign(x,y,w,label,size=16){rect(x-w/2-3,y-19,w+6,40,ink,6);rect(x-w/2,y-17,w,33,wood,4,gold);text(label,x,y,size);for(const side of [-1,1])oval(x+side*(w/2-6),y,2,2,gold)}
  function windows(x,y,cols,rows,step=20){for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
    const left=x+step*col,top=y+step*1.45*row,lit=(col+row*2)%4!==1
    rect(left,top,step*.55,step*.88,lit?gradient(top,top+step,cream,'#ff852e'):ink,3,ink);line(wood,1,left,top+step*.36,left+step*.55,top+step*.36);if(lit)glow(left+step*.3,top+step*.4,step,'#ffbd4238')
  }}
  function building(x,y,w,h,wall,roof){rect(x,y,w,h,gradient(y,y+h,wall,'#303050'),0,ink);rect(x+w*.73,y,w*.27,h,'#23214055');rect(x+9,y-22,10,24,wall,0,ink);poly(roof,[x-6,y+3,x+w*.4,y-w*.4,x+w+6,y+3],ink);line('#ffb774',2,x-5,y+1,x+w*.4,y-w*.4);windows(x+7,y+10,Math.floor(w/17),Math.floor(h/24),16)}
  function tree(x,y,h,color=ink){line(wood,4,x,y,x,y-h);for(let tier=0;tier<4;tier++){const top=y-h+tier*h*.17,w=h*(.12+.03*tier);poly(color,[x,top,x-w,top+h*.37,x,top+h*.31,x+w,top+h*.37])}}
  function planks(y,hue='#a2563c'){rect(0,y,600,550-y,gradient(y,550,hue,ink));for(let row=y;row<550;row+=24){line(ink,3,0,row,600,row);line('#ffbb7366',2,0,row+3,600,row+3);for(let left=-20;left<610;left+=54){line('#27193966',2,left,row+12,left+34,row+11);oval(left,row+6,2,1,ink)}}}
  function cat(x,y,sleep=false){curve(ink,11,x+12,y+22,x+51,y+27,x+39,y+5);oval(x+6,y+12,sleep?34:22,sleep?16:29,ink);const top=y-(sleep?0:18);poly(ink,[x-21,top,x-20,top-23,x-6,top-15,x+7,top-15,x+19,top-23,x+21,top]);oval(x,top,22,17,ink);for(const side of [-1,1])oval(x+side*9,top,4,sleep?1:5,gold);oval(x,top+5,2,2,'#ff9774')}
  return {random,rect,oval,poly,line,curve,text,gradient,sky,glow,stars,star,lantern,windows,building,tree,sign,planks,cat}
}
