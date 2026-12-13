const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
const threshold=(x,y)=>bayer[(y%4)*4+x%4]/16
const tile=document.createElement('canvas')
tile.width=tile.height=4
const t=tile.getContext('2d')
for(let i=0;i<16;i++)if(bayer[i]<4){t.fillStyle='#484848';t.fillRect(i%4,i>>2,1,1)}
document.body.style.setProperty('--dots','url('+tile.toDataURL()+')')
export function paint(canvas,n){
 const w=256,h=148,c=canvas.getContext('2d')
 canvas.width=w;canvas.height=h
 let seed=777+n,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const {sin,cos,hypot,abs,max,floor}=Math
 const grey=v=>'rgb('+[v,v,v].join(',')+')'
 function box(x,y,a,b,v){c.fillStyle=grey(v);c.fillRect(x,y,a,b)}
 function path(d,v){c.fillStyle=grey(v);c.fill(new Path2D(d))}
 function dot(x,y,r,v){c.fillStyle=grey(v);c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 const scene=[0,3,5,7,9].includes(n)
 for(let y=0;y<h;y++)box(0,y,w,1,scene?25+y*1.25:22+y*.28)
 for(let i=0;i<130;i++)dot(rand()*w,rand()*h,rand()*.95,120+rand()*130)
 if(scene){
  if(n===0||n===9)dot(n?90:152,61,39,242)
  if(n===3)path('M128 92l-32 -32v-17h7v-7h17v7h16v-7h17v7h7v17z',248)
  if(n===5||n===7){
   dot(128,70,43,235);dot(128,70,37,55)
   path('M82 79 Q128 21 174 79Q128 120 82 79',223);dot(128,76,19,30);dot(133,70,6,224)
  }
  for(let k=0;k<4;k++){
   let f=0
   for(let x=0;x<w;x++){
    f=f*.94+rand()*5-2.5
    let y=95+k*15-abs(x-128)*.32+sin(x*.06+k*7+n)*11+f
    if(n===9)y=109+k*11-floor(x/15+2*k)%4*9
    box(x,y,1,h,118-k*34)
    if(k===3&&rand()<.16&&n!==9){let a=rand()*32;for(let j=0;j<a;j++)box(x-j*.16,y-a+j,1+j*.32,1,12)}
   }
  }
  if(n===0){box(60,73,4,46,16);box(56,67,12,12,18);box(58,70,3,3,240);box(64,70,3,3,240)}
  if(n===9){box(121,48,44,43,225);box(128,58,8,9,20);box(150,58,8,9,20);box(131,76,24,5,20);box(125,91,12,8,200);box(151,91,12,8,200)}
 }else if(n===1){
  for(let i=-8;i<9;i++)for(let j=0;j<5;j++)if((i+j)%2===0){let a=10*(1.55**j),b=a*1.55;path('M'+[128+i*a,86+a]+'L'+[128+i*b,86+b]+'L'+[128+(i+1)*b,86+b]+'L'+[128+(i+1)*a,86+a],151)}
  c.font='124px Georgia';c.textAlign='center';c.lineWidth=7;c.strokeStyle='#111';c.strokeText('♞',128,119);c.fillStyle='#eee';c.fillText('♞',128,119)
 }else if(n===2||n===6){
  const zbuffer=new Float32Array(w*h).fill(-999)
  for(let u=0;u<6.29;u+=.009)for(let v=0;v<6.29;v+=.025){
   let a=48+19*cos(v),x=a*cos(u),y=a*sin(u),z=19*sin(v)+(n===6?18*sin(3*u):0)
   let Y=y*.55-z*.835,Z=y*.835+z*.55,X=floor(128+x*.88+Y*.47),J=floor(74+Y*.88-x*.47),i=X+J*w
   if(Z>zbuffer[i]){zbuffer[i]=Z;box(X,J,1,1,46+190*max(0,-.55*cos(u)*cos(v)+.83*sin(v))+(u%.31<.023||v%.4<.04?48:0))}
  }
 }else if(n===4){
  c.font='bold 14px monospace'
  for(let i=0;i<300;i++){c.fillStyle=grey(45+rand()*70);c.fillText('01ABCDEF'[floor(rand()*8)],i%25*11,floor(i/25)*16)}
  box(67,39,122,73,14);c.fillStyle='white';c.font='bold 52px monospace';c.fillText('>_ ',94,88)
 }else if(n===8){
  for(let i=0;i<6;i++){dot(87+i*16,78,40,230-i*36)}
  dot(88,78,22,25);dot(88,78,15,235);dot(88,78,8,20)
 }else{
  for(let i=0;i<145;i++){let x=rand()*110+46,y=115-(x-46)*.43+rand()*36-18;box(x,y,rand()*47,rand()*4,rand()*212)}
  path('M93 100L108 66L179 13L201 37L126 89Z',245);path('M93 100L110 77L118 91Z',40);path('M126 89L116 78L190 25L201 37Z',140)
 }
 let d=c.getImageData(0,0,w,h)
 for(let i=0;i<w*h;i++){let v=max(0,(d.data[i*4]-14)/79),l=16+77*floor(v+threshold(i%w,i>>8));d.data.fill(l,i*4,i*4+3)}
 c.putImageData(d,0,0)
}
