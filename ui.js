import {paint} from './art.js'
const projects=[
 ['webcraft','WebCraft','Minecraft: Java Edition 26.3 в браузере','игра'],
 ['ascii','Baseplate','3D-мир в ASCII','игра'],
 ['chess','Шахматы и шашки','Против компьютера или друга','игра'],
 ['blender-real','Blender Real','3D-моделирование'],
 ['undertale-web','Undertale','Приключение в подземелье','игра'],
 ['cipherlab','CipherLab','Кодирование и хеширование'],
 ['the-browsing-of-isaac','The Browsing of Isaac','Порт TBOI в браузер','игра'],
 ['speedpaint','Speedpaint','Анимация рисунка по фото'],
 ['browsing-of-isaac-alt-site','Isaac · Alt','Альтернативный адрес TBOI','игра'],
 ['chameleon','Chameleon','Стикеры для двух тем'],
 ['super-meat-boy-web','Super Meat Boy','Скоростной платформер','игра'],
 ['draw','Draw','Общая доска для рисования']
]
const $=q=>document.querySelector(q),input=$('input'),grid=$('#grid')
const icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const star=icon('M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z')
let page=0,filter=0
const read=k=>JSON.parse(localStorage.getItem('pub.'+k)||'[]'),save=(k,a)=>localStorage.setItem('pub.'+k,JSON.stringify(a))
let fav=read('fav'),recent=read('recent')
const tabs=['Библиотека','Избранное','Недавние']
function buttons(q,items,icons,fn){
 items.forEach((s,i)=>{const b=document.createElement('button');b.innerHTML=(icons[i]||'')+s;b.onclick=()=>{fn(i);render()};$(q).append(b)})
}
buttons('nav',tabs,[icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'),star,icon('M3 12a9 9 0 1 0 2-6L3 8M3 3v5h5M12 6v6l4 2')],i=>{page=i;filter=0;input.value=''})
buttons('#filters',['Все','Игры','Инструменты'],[],i=>filter=i)
function render(){
 $('h1').textContent=tabs[page]
 for(const [q,i] of [['nav',page],['#filters',filter]])Array.from($(q).children).forEach((b,j)=>b.classList.toggle('on',i===j))
 grid.replaceChildren()
 const list=page===2?recent.map(id=>projects.find(p=>p[0]===id)).filter(Boolean):projects
 for(const p of list){
  const [id,name,desc,game]=p,liked=fav.includes(id)
  if(page===1&&!liked||filter&&filter!==(game?1:2)||!p.join(' ').toLowerCase().includes(input.value.toLowerCase().trim()))continue
  const a=document.createElement('article')
  a.innerHTML='<button class="launch" id="'+id+'"><span class="shot"><img></span><span class="tag">'+(game?'ИГРА':'ИНСТРУМЕНТ')+'</span><strong>'+name+'</strong><small>'+desc+'</small></button><button aria-label="Избранное · '+name+'" aria-pressed="'+liked+'" class="fav '+(liked?'on':'')+'">'+star+'</button>'
  grid.append(a);paint(a.querySelector('img'),id)
  a.lastChild.onclick=()=>{fav=liked?fav.filter(x=>x!==id):[id,...fav];save('fav',fav);render()}
  a.firstChild.onclick=async()=>{if(await (await import('./player.js')).openProject(id,name)){recent=[id,...recent.filter(x=>x!==id)];save('recent',recent)}}
 }
 $('sup').textContent=String(grid.children.length).padStart(2,'0')
 if(!grid.children.length)grid.innerHTML='<p>'+(input.value||filter?'Ничего не найдено':page===1?'Нажми на звезду на обложке, чтобы добавить проект.':'Здесь появятся запущенные проекты.')+'</p>'
}
input.oninput=render
$('#logo').onclick=()=>$('nav button').click()
document.onkeydown=e=>{if(e.key==='/'&&$('#player').hidden&&e.target!==input){e.preventDefault();input.focus()}}
for(const b of [$('#full'),$('#expand')]){
 b.innerHTML=icon('M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6')
 b.hidden=!document.fullscreenEnabled
 b.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
}
window.addEventListener('library',render)
if(!('serviceWorker' in navigator)||crossOriginIsolated||sessionStorage.pubBoot)render()
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{
  if(!crossOriginIsolated&&!sessionStorage.pubBoot){sessionStorage.pubBoot=1;location.reload()}
  if(crossOriginIsolated)sessionStorage.removeItem('pubBoot')
  }).catch(error=>{console.error(error);render()})
}

