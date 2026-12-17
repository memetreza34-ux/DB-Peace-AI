const fs=require('node:fs'),read=p=>fs.readFileSync(p,'utf8')
const tw=require('tailwindcss')
require('postcss')([tw({content:['./src/*.js'],theme:{extend:{colors:{ink:'#101e37',signal:'#ce242b',paper:'#faf8f2'}}},plugins:[]})]).process(read('src/style.css'),{from:'src/style.css'}).then(({css})=>{
const pics=[0,1,2,3,4].map(i=>'data:image/jpeg;base64,'+fs.readFileSync('img/'+i+'.jpg').toString('base64'))
fs.writeFileSync('index.html',`<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DB Courage · Zivilcourage üben</title><style>${css}</style><body><div id="app"></div><script>const pics=${JSON.stringify(pics)};\n${['config/kontakte','faelle','wege','app'].map(n=>read('src/'+n+'.js')).join(';\n')}</script></body></html>`)
})
