// The parent service worker owns the entire PUB scope, including nested runtimes.
(()=>{
 if(navigator.serviceWorker?.controller)navigator.serviceWorker.register=()=>navigator.serviceWorker.ready
 let asleep=false,sequence=0
 const pending=new Map(),audio=new Set(),playing=new Set(),contexts=new Set()
 const raf=requestAnimationFrame.bind(window)
 function schedule(id,callback){
  pending.set(id,callback)
  if(!asleep)raf(t=>{if(!asleep&&pending.delete(id))callback(t)})
 }
 window.requestAnimationFrame=fn=>{schedule(++sequence,fn);return sequence}
 window.cancelAnimationFrame=id=>pending.delete(id)
 if(window.AudioContext)window.AudioContext=class extends AudioContext{
  constructor(...a){super(...a);audio.add(this);if(asleep)this.suspend()}
 }
 window.pubPause=value=>{
  if(value===asleep)return
  asleep=value
  if(value){
   document.querySelectorAll('audio,video').forEach(m=>{if(!m.paused){playing.add(m);m.pause()}})
   for(const a of audio)if(a.state==='running'){contexts.add(a);a.suspend().catch(()=>{})}
  }else{
   for(const [id,fn] of pending)schedule(id,fn)
   for(const m of playing)m.play().catch(()=>{})
   playing.clear()
   for(const a of contexts)a.resume().catch(()=>{})
   contexts.clear()
  }
  for(const frame of document.querySelectorAll('iframe'))try{frame.contentWindow.pubPause?.(value)}catch{}
 }
})()
