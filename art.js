const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
const threshold=(x,y)=>bayer[(y%4)*4+x%4]/16
const tile=document.createElement('canvas')
tile.width=tile.height=4
const t=tile.getContext('2d')
for(let i=0;i<16;i++)if(threshold(i%4,i>>2)<.25){t.fillStyle='#484848';t.fillRect(i%4,i>>2,1,1)}
document.body.style.setProperty('--dots','url('+tile.toDataURL()+')')

export function paint(element,id){
 element.src='./covers/'+id+(id==='webcraft'?'.png':'.jpg')+'?v=4'
 element.alt=''
 element.loading='lazy'
}
