const app=document.querySelector('#app'), done=new Set()
let group=window.liveDemo===true||location.hash==="#runde", second=0, compared=null, current=0, step=window.liveDemo===true?'choose':'home', pick, help=false
const arrow='<span aria-hidden="true">→</span>'
const btn=(a,t,c='btn')=>`<button data-a="${a}" class="${c}">${t}</button>`
const label=t=>`<div class="tag text-signal"><i class="h-[3px] w-7 bg-signal"></i>${t}</div>`
const photo=i=>`<img class="frame aspect-[3/2]" src="${pics[i]}" alt="${faelle[i][3]}">`
const groupBtn=()=>btn('group',group?'Gruppe beenden':'Gruppenmodus','text-sm md:text-base font-bold underline underline-offset-4')
const nav=()=>`<header class="border-b border-ink/15"><div class="wrap flex flex-wrap gap-y-3 items-center justify-between py-5">
${btn('home','<span class="text-signal italic mr-2 tracking-[-.08em]">DB</span>Courage','brand text-xl md:text-3xl max-[480px]:w-full max-[480px]:text-left')}
<div class="flex items-center gap-3 sm:gap-6">${groupBtn()}${btn('list','Alle Szenen','hidden sm:block font-bold hover:text-signal')}
${btn('help','<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M5 5l4 4m6 6 4 4M5 19l4-4m6-6 4-4"/></svg> Hilfe finden','flex items-center gap-2 text-sm sm:text-base font-bold border-2 border-ink hover:bg-ink hover:text-white px-4 py-2 rounded-full')}</div></div></header>`
function home(){
if(group)return `<section class="grid md:grid-cols-2 gap-10 mt-10 items-center"><div class="stack">${label('Gruppenmodus · 10 Minuten')}<h1>Eine Szene.<br>Viele Stimmen.</h1><p class="text-xl">Wir spielen erfundene Situationen zu Diskriminierung und Gewalt. Ihr könnt jederzeit aussetzen. Niemand muss persönliche Erlebnisse erzählen.</p><ol class="list-decimal pl-6 text-lg space-y-3"><li>Lest die Szene und überlegt kurz für euch.</li><li>Stimmt freiwillig mit einem, zwei oder drei Fingern ab. Eine Person klickt für die Gruppe.</li><li>Vergleicht zwei Wege. Welchen Satz würdet ihr selbst sagen?</li></ol>${btn('start0','In der Werkstatt starten '+arrow)}</div><div class="stack w-full">${faelle.map(([loc,t],i)=>btn('start'+i,'<span class="text-signal">0'+(i+1)+'</span><span>'+loc+' · '+t+'</span>','row')).join('')}</div></section>`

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
const [loc,title,story,,options,quote]=faelle[current]
const path=wege[current][pick]
const end=path?.[second+1]
const stages={choose:'1 / 2 · Deine erste Reaktion',result:'2 / 2 · Was jetzt?',finish:'Rückblick'}
const choices=(arr,prefix)=>`<div class="grid gap-3 w-full">${arr.map(([txt],i)=>btn(prefix+i,'<span class="text-signal">'+(group?i+1:'ABC'[i])+'</span>'+txt,'row')).join('')}</div>`
const outcome=(e)=>`<p class="text-lg">${e[2]}</p><div class="bg-white p-5 border-l-4 border-signal w-full"><b class="tag mb-2">Ein Satz für dich</b><blockquote class="text-xl font-bold">${e[1]}</blockquote></div>`
const next=faelle.findIndex((_,i)=>!done.has(i))
const right=step==='choose'?`<h1>${title}</h1><p class="text-lg">${story}</p><h2 class="text-xl">${group?'Was würdet ihr tun?':'Was würdest du tun?'}</h2>${choices(options,'pick')}`:
step==='result'?`<h1 class="text-3xl md:text-4xl">${options[pick][0]}</h1><p class="text-lg">${options[pick][1]}</p><h2 class="text-2xl">${path[0]}</h2>${choices(path.slice(1),'next')}${btn('retry','← Erste Wahl ändern','underline')}`:
`<h1 class="text-3xl md:text-4xl">${end[0]}</h1>${outcome(end)}
${compared?`<aside class="stack w-full border-t border-ink/20 pt-4">${label('Vorheriger Weg')}<b>${compared[0]} → ${compared[1][0]}</b><p>${compared[1][2]}</p></aside>`:''}
<h2 class="text-2xl">${fragen[current]}</h2>
<div class="flex flex-wrap gap-3">${btn('compare','Anderen Weg vergleichen','btn alt')}${group||next<0?btn('home',group?'Zur Szenenwahl':'Alle fünf geschafft'):btn('start'+next,'Nächste Szene '+arrow)}</div>`
return `<section class="grid md:grid-cols-[.9fr_1.1fr] gap-5 lg:gap-12 mt-5 md:mt-8"><div class="stack">${btn('home','← Alle Szenen','font-bold hover:text-signal')}<div class="w-full max-md:[&_img]:aspect-[2.4] ${step==='choose'?'':'max-md:hidden'}">${photo(current)}</div>${current===3?emergency():''}${step==='choose'?'':`<div class="stack gap-2">${label('Betroffene Person · fiktive Stimme')}<blockquote class="text-xl font-bold">${quote}</blockquote></div>`}</div><div class="stack ${group?'md:text-xl':''}">${label(loc+' · '+stages[step])}${right}</div></section>`
}
function emergency(){return `<a class="btn" href="tel:${polizei}">Akute Gefahr in Deutschland? Polizei ${polizei}</a>`}
function support(){return `<section class="stack max-w-2xl mx-auto mt-10">${btn('back','← Zurück','font-bold')}${label('Unterstützung')}<h1>Hilfe finden</h1><p>Bring dich zuerst in Sicherheit. Halte Abstand und hol Hilfe, ohne dich selbst zu gefährden.</p>${emergency()}<h2 class="mt-5">Mit jemandem sprechen</h2><p>Du kannst dich an deine Jugend- und Auszubildendenvertretung (JAV) oder den Betriebsrat wenden. Die Kontakte für deinen Standort sind hier noch nicht hinterlegt.</p><blockquote class="border-l-4 border-signal pl-4 text-lg font-bold">„Ich habe etwas erlebt, das mich beschäftigt. Können wir in Ruhe sprechen? Wer erfährt von unserem Gespräch?“</blockquote>${hilfen.map(([t,d,u])=>`<a class="row" href="${u}" target="_blank" rel="noopener noreferrer"><span>${t}<small class="block font-normal">${d}</small></span><span class="ml-auto">↗</span></a>`).join('')}<p>Externe Seiten benötigen Internet. Diese Übung verschickt keine Meldungen.</p></section>`}
function render(list=false){
app.innerHTML=nav()+'<main class="wrap" tabindex="-1" style="outline:none">'+(help?support():step==='home'?home():scene())+'</main><footer class="wrap border-t border-ink/15 mt-14 py-7 text-sm text-slate-600">DB Courage · Inoffizielles Azubi-Projekt · Erfundene Fallbeispiele und KI-Illustrationen · Fortschritt nur bis zum Neuladen</footer>'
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
if(a==='group'){group=!group;step='home';compared=null}
if(a==='home'||a==='list')step='home'
if(a.startsWith('start')){if(done.size===5)done.clear();compared=null;current=Number(a.slice(5));step='choose'}
if(a==='retry')step='choose'
if(a.startsWith('pick')){pick=Number(a.slice(4));step='result'}
if(a==='compare'){compared=[faelle[current][4][pick][0],wege[current][pick][second+1]];step='choose'}
if(a.startsWith('next')){second=Number(a.slice(4));done.add(current);step='finish'}
render(a==='list'&&!group)
}
document.onkeydown=e=>{if(e.key==='Escape'&&help){help=false;render()}}
render()
