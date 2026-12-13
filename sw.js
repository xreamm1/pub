const root=self.registration.scope
self.oninstall=()=>self.skipWaiting()
self.onactivate=e=>e.waitUntil(clients.claim())
const cdn=new Set(['undertale-web','super-meat-boy-web','the-browsing-of-isaac','browsing-of-isaac-alt-site','blender-real'])
self.onfetch=e=>{
 const r=e.request
 if(!r.url.startsWith(root)||r.method!=='GET')return
 const [folder,id,...parts]=r.url.slice(root.length).split('/')
 const remote=folder==='runtime'&&cdn.has(id)
 if(!remote&&r.mode!=='navigate')return
 e.respondWith(load(r,remote,id,parts.join('/')))
}
async function load(r,remote,id,file){
 let response
 if(remote){
  const u=new URL(file||'index.html','https://xreamm1.github.io/'+id+'/')
  if(u.origin!=='https://xreamm1.github.io'||!u.pathname.startsWith('/'+id+'/'))return Response.error()
  const cache=await caches.open('pub-runtime-1')
  const staticFile=/\.(wasm|data|ogg|zip|ttf|woff|gz|bin|pak|png|jpg)(\?|$)/i.test(file)
  if(staticFile)response=await cache.match(r)
  if(!response){
   try{
    for(let attempt=0;attempt<3;attempt++){
     try{response=await fetch(u,{credentials:'omit'});if(response.ok||response.status<500)break}
     catch(err){if(attempt===2)throw err}
    }
    if(response.ok&&(staticFile||id.endsWith('-web')))cache.put(r,response.clone()).catch(()=>{})
   }catch(error){response=await cache.match(r);if(!response)throw error}
  }
 }else response=await fetch(r)
 const headers=new Headers(response.headers)
 headers.set('Cross-Origin-Opener-Policy','same-origin')
 headers.set('Cross-Origin-Embedder-Policy','credentialless')
 headers.delete('content-encoding');headers.delete('content-length')
 let body=response.body
 if(r.mode==='navigate'&&headers.get('content-type')?.includes('text/html')&&r.url.match(/\/(apps|runtime)\//)){
  const script='<script src="'+root+'session.js"></script>'
  body=(await response.text()).replace(/<head[^>]*>/i,m=>m+script)
 }
 return new Response(body,{status:response.status,headers})
}
