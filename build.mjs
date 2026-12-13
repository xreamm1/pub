import {cpSync,existsSync,mkdirSync} from 'node:fs'
mkdirSync('dist',{recursive:true})
for(const name of ['ascii','chess','draw','speedpaint','chameleon','cipherlab']){
 if(!existsSync('apps/'+name+'/index.html'))throw Error(name)
}
for(const file of ['index.html','ui.js','art.js','player.js','session.js','style.css','sw.js','covers','apps']){
 cpSync(file,'dist/'+file,{recursive:true,filter:path=>!path.split(/[\\/]/).some(s=>s.startsWith('.')||s==='tests')})
}
