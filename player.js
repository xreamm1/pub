const $=q=>document.querySelector(q),stage=$('#stage'),player=$('#player')
let current,frame,active=false,serial=0
const tools={chameleon:'script.js',cipherlab:'app.js',speedpaint:'app.mjs'}
const sessions=new Map()
async function mount(id){
 const host=document.createElement('div'),root=host.attachShadow({mode:'open'})
 const path='./apps/'+id+'/'
 const html=await (await fetch(path+'index.html')).text()
 const doc=new DOMParser().parseFromString(html,'text/html')
 doc.querySelectorAll('script').forEach(s=>s.remove())
 for(const attr of ['src','poster','href'])for(const el of doc.body.querySelectorAll('['+attr+']'))el.setAttribute(attr,new URL(el.getAttribute(attr),new URL(path,location.href)))
 root.innerHTML='<link rel="stylesheet" href="'+path+'style.css"><style>:host{overflow:auto;contain:paint;background:var(--bg,#191919)}.pub-body{min-height:100%}</style><div class="pub-body">'+doc.body.innerHTML+'</div>'
 host.hidden=true;stage.append(host)
 window.pubRoots??={}
 window.pubRoots[id]=root
 try{await import(path+tools[id])}catch(error){host.remove();throw error}
 return host
}
function freeze(target,value){
 try{target?.contentWindow?.pubPause?.(value)}catch{}
}
function pause(){
 const asleep=!active||document.hidden
 if(current===frame)freeze(frame,asleep)
 else current?.shadowRoot?.dispatchEvent(new CustomEvent('pubvisibility',{detail:asleep}))
}
function home(){
 if(!active)return
 serial++;active=false;pause()
 if(current)current.hidden=true
 player.hidden=true
 window.dispatchEvent(new Event('library'))
}
$('#back').onclick=()=>{home();history.back()}
window.addEventListener('popstate',home)
document.addEventListener('visibilitychange',pause)
export async function openProject(id,name){
 if(active)return
 if(frame&&frame.id!==id+'-session'&&!tools[id]){
  if(!confirm('Закрыть «'+frame.title+'»? Сохрани прогресс в самом проекте перед переключением.'))return
  frame.remove();frame=null
 }
 const ticket=++serial
 history.pushState({id},'')
 active=true;player.hidden=false;$('#bar b').textContent=name
 try{
  if(tools[id]){
   if(!sessions.has(id))sessions.set(id,mount(id))
   const ready=await sessions.get(id)
   if(ticket!==serial)return false
   current=ready
  }else{
   if(!frame){
    frame=document.createElement('iframe')
    frame.id=id+'-session';frame.title=name
    frame.allow='autoplay; fullscreen; clipboard-read; clipboard-write; gamepad; cross-origin-isolated; camera'
    frame.src=(['ascii','chess','draw'].includes(id)?'apps/':'runtime/')+id+'/'
    const target=frame
    frame.onload=()=>freeze(target,!active||document.hidden||current!==target)
    stage.append(frame)
   }
   current=frame
  }
  current.hidden=!active;pause()
  if(active)current.focus()
  return true
 }catch(e){console.error(e);sessions.delete(id);if(ticket!==serial)return false;alert('Ошибка запуска: '+e.message);history.back()}
}
