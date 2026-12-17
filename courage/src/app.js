const app=document.querySelector('#app'), done=new Set()
let current=0, step='home', pick, help=false
const arrow='<span aria-hidden="true">→</span>'
const btn=(a,t,c='btn')=>`<button data-a="${a}" class="${c}">${t}</button>`
const label=t=>`<div class="tag text-signal"><i class="h-[3px] w-7 bg-signal"></i>${t}</div>`
const photo=i=>`<img class="frame aspect-[3/2]" src="${pics[i]}" alt="${faelle[i][3]}">`
const nav=()=>`<header class="border-b border-ink/15"><div class="wrap flex items-center justify-between py-5">
${btn('home','<span class="text-signal italic mr-2 tracking-[-.08em]">DB</span>Courage','brand text-[1.55rem] md:text-3xl')}
<div class="flex items-center gap-8">${btn('list','Alle Szenen','hidden sm:block font-bold hover:text-signal')}
${btn('help','<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M5 5l4 4m6 6 4 4M5 19l4-4m6-6 4-4"/></svg> Hilfe finden','flex items-center gap-2 text-sm sm:text-base font-bold border-2 border-ink hover:bg-ink hover:text-white px-4 py-2 rounded-full')}</div></div></header>`
function home(){
let next=faelle.findIndex((_,i)=>!done.has(i))
if(next<0)next=0
return `<section class="grid md:grid-cols-[.9fr_1.1fr] items-center gap-7 md:gap-10 pt-8 md:pt-14">
<div class="stack md:gap-7">${label('Zivilcourage für Azubis')}
<h1 class="hero">Was würdest<br><em class="text-signal">du tun?</em></h1>
<p class="text-lg md:text-xl max-w-md">Fünf Szenen aus dem Bahnalltag. Du entscheidest, wie du reagierst, und erlebst, was das für andere bedeutet.</p>
<div class="flex gap-4 items-center flex-wrap">${btn('start'+next,(done.size===5?'Nochmal starten':done.size?'Weiterüben':'Training starten')+' '+arrow)}<span class="text-sm text-slate-600">ca. 2 Min. pro Szene</span></div></div>
<button data-a="start0" class="relative group text-left overflow-hidden rounded-2xl">${photo(0)}<span class="absolute bottom-0 inset-x-0 bg-gradient-to-t from-ink via-ink/60 to-transparent pt-14 p-5 md:p-8 text-white flex items-end justify-between"><span><span class="tag mb-2">01 / Werkstatt</span><strong class="text-xl md:text-3xl tracking-tight">Alle lachen. Und du?</strong></span><span class="bg-white text-ink rounded-full grid place-items-center w-11 h-11 group-hover:bg-signal group-hover:text-white text-xl">▶</span></span></button></section>
<section id="list" class="mt-12 md:mt-16 border-t border-ink/20 pt-7"><div class="flex justify-between items-center mb-5"><h2>Alle Szenen</h2><span class="text-sm font-bold">${done.size} von 5 gespielt</span></div>
<div class="grid grid-cols-2 md:grid-cols-5 gap-4">${faelle.map(([loc,title],i)=>btn('start'+i,`${photo(i)}<span class="tag mt-3 mb-1 text-signal">${done.has(i)?'✓':'0'+(i+1)} / ${loc}</span><strong class="text-lg leading-tight">${title}</strong>`,'text-left self-start hover:text-signal')).join('')}</div></section>`
}
function scene(){
const [loc,title,story,,options,quote,sentence,wish,action]=faelle[current]
let next=faelle.findIndex((_,i)=>!done.has(i))
const right=step==='choose'?`<h1>${title}</h1><p class="text-lg">${story}</p><h2 class="text-xl">Was würdest du tun?</h2><div class="grid gap-3 w-full">${options.map(([txt],i)=>btn('pick'+i,'<span class="text-signal">'+ 'ABC'[i]+'</span>'+txt,'row')).join('')}</div>`:
step==='result'?`<h1>Was jetzt passiert</h1><b>Du hast gewählt</b><p class="-mt-3">${options[pick][0]}</p><p class="text-lg">${options[pick][1]}</p><blockquote class="border-l-4 border-signal pl-5 text-2xl font-bold tracking-tight">${quote}</blockquote>${btn('finish','Was du sagen kannst '+arrow)}${btn('retry','Andere Antwort ausprobieren','underline')}`:
`<h1>Ein Satz für dich</h1><blockquote class="text-2xl font-bold text-signal">${sentence}</blockquote><p class="text-lg">${wish}</p><p>${action}</p><div class="flex flex-wrap gap-3">${next<0?btn('home','Alle fünf geschafft '+arrow):btn('start'+next,'Nächste Szene '+arrow)}${btn('retry','Noch mal spielen','btn alt')}</div>`
return `<section class="grid md:grid-cols-2 gap-6 lg:gap-14 mt-7 md:mt-12"><div class="stack">${btn('home','← Alle Szenen','font-bold hover:text-signal')}<div class="w-full max-md:[&_img]:aspect-[2.4]">${photo(current)}</div>${current===3?emergency():''}</div><div class="stack md:pt-10">${label('0'+(current+1)+' / '+loc+' · '+({choose:'Entscheidung',result:'Folge',finish:'Transfer'})[step])}${right}</div></section>`
}
function emergency(){return `<a class="btn" href="tel:${polizei}">Akute Gefahr in Deutschland? Polizei ${polizei}</a>`}
function support(){return `<section class="stack max-w-2xl mx-auto mt-10">${btn('back','← Zurück','font-bold')}${label('Unterstützung')}<h1>Hilfe finden</h1><p>Bring dich zuerst in Sicherheit. Halte Abstand und hol Hilfe, ohne dich selbst zu gefährden.</p>${emergency()}<h2 class="mt-5">Mit jemandem sprechen</h2><p>Du kannst dich an deine Jugend- und Auszubildendenvertretung (JAV) oder den Betriebsrat wenden. Die Kontakte für deinen Standort sind hier noch nicht hinterlegt.</p><blockquote class="border-l-4 border-signal pl-4 text-lg font-bold">„Ich habe etwas erlebt, das mich beschäftigt. Können wir in Ruhe sprechen? Wer erfährt von unserem Gespräch?“</blockquote>${hilfen.map(([t,d,u])=>`<a class="row" href="${u}" target="_blank" rel="noopener noreferrer"><span>${t}<small class="block font-normal">${d}</small></span><span class="ml-auto">↗</span></a>`).join('')}<p>Externe Seiten benötigen Internet. Diese Übung verschickt keine Meldungen.</p></section>`}
function render(list=false){
app.innerHTML=nav()+'<main class="wrap" tabindex="-1" style="outline:none">'+(help?support():step==='home'?home():scene())+'</main><footer class="wrap border-t border-ink/15 mt-14 py-7 text-sm text-slate-600">DB Courage · Inoffizielles Azubi-Projekt · Erfundenes Fallbeispiel und KI-Illustrationen · Fortschritt nur bis zum Neuladen</footer>'
const target=document.querySelector(list?'#list':'main')
target.tabIndex=-1
target.focus({preventScroll:true})
if(list)target.scrollIntoView()
else scrollTo(0,0)
}
app.onclick=e=>{
const a=e.target.closest('button')?.dataset.a
if(!a)return
help=a==='help'
if(a==='home'||a==='list')step='home'
if(a.startsWith('start')){current=Number(a.slice(5));step='choose'}
if(a==='retry')step='choose'
if(a.startsWith('pick')){pick=Number(a.slice(4));step='result'}
if(a==='finish'){done.add(current);step='finish'}
render(a==='list')
}
document.onkeydown=e=>{if(e.key==='Escape'&&help){help=false;render()}}
render()
