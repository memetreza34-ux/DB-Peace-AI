const fs=require('node:fs')
const slides=[
[0,'Werkstatt · 07:15 Uhr','Alle lachen.<br><i>Und du?</i>','Ein Kollege macht Jamals Akzent nach. Zwei lachen. Jamal schaut auf seine Schuhe. Du stehst direkt daneben.'],
[0,'Abstimmung per Handzeichen','Was würdest<br>du tun?','<b>1</b> „Lass das. Das ist nicht lustig.“<br><br><b>2</b> Mitlachen, damit ich nicht auffalle.<br><br><b>3</b> Jamal in der Pause allein ansprechen.'],
[0,'Live-Demo · Werkstatt','„Ich will nicht, dass ihr in der ganzen Halle über mich diskutiert.“','Jamal, fiktive Stimme aus der Übung. Was würdet ihr ihn jetzt fragen?'],
[2,'Unsere Idee','DB <i>Courage</i>','In fünf kurzen Geschichten üben Azubis, wie sie bei Ausgrenzung oder Gewalt reagieren können. Zwei Entscheidungen führen zu einem von 30 Ausgängen. Am Ende steht ein Satz, den man selbst ausprobieren kann.'],
[1,'Vom Chat bis zum Bahnsteig','Was passt zur Situation?','Im Chat verhindern wir, dass ein Foto weiter kursiert. In der Werkstatt widersprechen wir einem Spruch. Bei akuter Gefahr halten wir Abstand und holen Hilfe.'],
[4,'Einsatz in der Ausbildung','Zehn Minuten in der Gruppe','Am Beamer per Handzeichen entscheiden, zwei Wege vergleichen und einen eigenen Satz ausprobieren. Die App läuft offline ohne Konto. Über „Hilfe finden“ geht es zu bestehenden Angeboten.'],
[3,'Pilotvorschlag · ein Standort','Wer macht mit?','Wir suchen eine Ausbildungsgruppe und eine Person aus der JAV für einen Test. Danach prüfen wir, wie viele einen sicheren nächsten Schritt und eine Anlaufstelle nennen können.']]
const pages=[
['01 / Projektsteckbrief','DB Courage','Zivilcourage im Ausbildungsalltag üben',
'Wenn in der Werkstatt ein abwertender Spruch fällt, bleibt oft nur ein kurzer Moment zum Reagieren. DB Courage lässt Azubis in Ruhe ausprobieren, was sie in diesem Moment sagen könnten.',
'Zielgruppe und Einsatz|Auszubildende ab dem ersten Lehrjahr. Zehn Minuten in der Einführungswoche, in einer Gruppenrunde oder als Einstieg in einen Workshop. Die Übung ist freiwillig. Zuschauen oder Aussetzen ist jederzeit möglich.',
'Was die App bietet|Fünf erfundene Situationen mit je drei Reaktionen, zwei Anschlussmöglichkeiten pro Reaktion, einer betroffenen Stimme und einem konkreten Satz. Die App hat kein Konto, speichert keine Antworten dauerhaft und nimmt keine Meldungen an. Externe Beratungsangebote brauchen Internet.',
'Was daran eigenständig ist|DB railbow macht Hilfsangebote bereits über QR-Codes zugänglich. Hier üben Azubis vor dem Kontakt mit einer Beratungsstelle, wie sie selbst reagieren können. Eine Gruppe kann denselben Moment aus mehreren Blickwinkeln besprechen.',
'Stand und Grenzen|Funktionsfähiger, inoffizieller Prototyp mit KI-Illustrationen. Eine Erprobung mit Azubis und eine Freigabe durch die DB stehen aus. Die Szenen sind keine dokumentierten Vorfälle.'],
['02 / Sprechtext','Pitch in drei Minuten','Live-Pitch im Browser öffnen. Mit Pfeiltasten oder Schaltflächen wechseln. Bei der PDF die App zusätzlich öffnen.',
'0:00–0:35 · Folien 1 und 2|„Es ist Viertel nach sieben in der Werkstatt. Wieder macht jemand Jamals Akzent nach. Ich stehe daneben. Ich möchte helfen, aber was sage ich jetzt? Wer möchte, stimmt mit einem, zwei oder drei Fingern ab. Welche Reaktion würdet ihr ausprobieren?“',
'0:35–1:25 · Live-Demo und Folie 3|In der Live-Präsentation „Jetzt ausprobieren“ wählen. Bei PDF-Nutzung die App im Gruppenmodus öffnen. Die gewählte Antwort anklicken. Auch die zweite Wahl abstimmen lassen. „Was verändert sich für Jamal?“ Kurz warten. „Er will selbst entscheiden, wie es weitergeht. Deshalb fragen wir ihn.“ Den Beispielsatz vorlesen.',
'1:25–2:05 · Folien 4 und 5|„Das ist DB Courage. Wir haben fünf Situationen aus der Ausbildung entwickelt. Im Chat hilft es, ein Bild nicht weiterzuschicken. Am Bahnsteig kann direktes Eingreifen gefährlich sein. Wir wollen üben, den Unterschied zu erkennen.“',
'2:05–2:35 · Folie 6|„Wir brauchen dafür zehn Minuten und ein Gerät. Niemand muss sich anmelden oder einen eigenen Vorfall erzählen. Wer Unterstützung möchte, findet über die App bestehende Anlaufstellen.“',
'2:35–3:00 · Folie 7|„Wir möchten die Übung mit einer Ausbildungsgruppe testen. Wer kann danach einen sicheren Schritt und eine Anlaufstelle nennen? Wir suchen dafür eine Gruppe und jemanden aus der JAV. Wer probiert es mit uns aus?“'],
['03 / Moderation','Zehn Minuten Praxis','Material für die Gruppenleitung',
'Vor dem Start|App lokal öffnen, Hilfe-Seite prüfen, eine erreichbare Vertrauensperson klären. Keine persönlichen Erlebnisse abfragen. Keine Namen oder Fotos sammeln. Bei einer Offenlegung die Gruppenrunde unterbrechen und einen geschützten Rahmen anbieten.',
'Minute 0 bis 2|„Wir sprechen über erfundene Situationen mit Diskriminierung und Gewalt. Ihr dürft jederzeit aussetzen. Bitte nennt keine echten Namen.“ Den Vorher-Teil des Bogens ausfüllen lassen.',
'Minute 2 bis 5|Werkstatt vorlesen. Jede Person überlegt still. Im Gruppenmodus zweimal per Handzeichen wählen. Folge und Perspektive lesen. Mit „Anderen Weg vergleichen“ eine Alternative zeigen.',
'Minute 5 bis 8|Zu zweit einen Satz ausprobieren. Fragen für die Runde – Was könnte Jamal helfen? Woher wissen wir, was er möchte? Was ändert sich, wenn ein Vorgesetzter beteiligt ist?',
'Minute 8 bis 10|„Hilfe finden“ öffnen und den Weg zur örtlichen JAV erklären, sofern bestätigt. Nachher-Teil ausfüllen und Bögen verdeckt einsammeln. Bei echter Gefahr hat Sicherheit Vorrang.'],
['04 / Kopiervorlage','Dein Testbogen','Freiwillig und ohne Namen. Bitte keine persönlichen Vorfälle aufschreiben. Du kannst jede Frage auslassen.',
'Vor der Übung|Beim Mittagessen wird jemand wegen seiner Aussprache ausgelacht. Was könntest du konkret sagen oder tun?',
'___','Welche Anlaufstelle könntest du bei Diskriminierung ansprechen?','___',
'Nach der Übung|In der Berufsschule imitiert jemand den Akzent eines Mitschülers. Was könntest du konkret sagen oder tun?',
'___','Welche Anlaufstelle könntest du bei Diskriminierung ansprechen?','___',
'Ich habe die Bedienung verstanden.   □ Ja   □ Teilweise   □ Nein',
'Welcher Satz oder welche Funktion sollte verständlicher sein?','___'],
['05 / Auswertung','Was hat sich verändert?','Leeres Arbeitsblatt für den Pilotversuch. Es liegen noch keine Ergebnisse vor.',
'Auswertung vorher festlegen|Als sicheren Schritt zählen zum Beispiel ein ruhiger Widerspruch, die betroffene Person nach ihren Wünschen fragen oder Unterstützung holen. Als Anlaufstelle zählen etwa JAV, Betriebsrat oder eine passende Beratungsstelle.',
'Nur paarweise vergleichen|Pro Frage nur Bögen mit Antworten zu beiden Zeitpunkten zählen. Unklare Antworten gemeinsam beurteilen. Leere Felder getrennt zählen. Keine Zuordnung zu Personen vornehmen.',
'Bögen insgesamt ______     Davon vollständig ______',
'Sicherer Schritt|Vorher ____ von ____     Nachher ____ von ____     Fehlend ____',
'Anlaufstelle|Vorher ____ von ____     Nachher ____ von ____     Fehlend ____',
'Bedienung|Ja ____     Teilweise ____     Nein ____     Fehlend ____',
'Was wir ändern möchten','___',
'Grenzen|Die Antworten zeigen, welche Handlung jemand direkt nach der Übung nennen kann. Sie belegen keine dauerhafte Verhaltensänderung. Nur Summen berichten und die Bögen gemäß vorheriger Absprache vernichten.'],
['06 / Umsetzung','Vom Test zum Einsatz','Vorschlag für vier Wochen an einem Standort',
'Woche 1 · Inhalte|Zwei Azubis lesen die Szenen mit JAV und Ausbildung gegen. Sind die Dialoge glaubwürdig? Wer pflegt die örtlichen Kontakte? Links und Notrufhinweise fachlich prüfen. Aktuelle Wettbewerbsunterlagen und Termine intern abgleichen.',
'Woche 2 · Vorbereitung|Verantwortung für Moderation, Technik und Auswertung verteilen. Raum, Bildschirm und freiwillige Testgruppe organisieren. Datenschutz und die Verwendung von Name, Bildern und Gestaltung vor einem offiziellen Einsatz klären.',
'Woche 3 · Pilot|Mit einer Gruppe offline testen. Pro Person einen Bogen mitbringen. Für die Demo genügt ein Laptop. Für einen QR-Code zur App wird eine freigegebene, erreichbare Webadresse benötigt.',
'Woche 4 · Überarbeitung|Bögen auszählen. Unklare Antworten und Bedienprobleme besprechen. Eine zweite Gruppe die Änderungen prüfen lassen. Eine Person für die regelmäßige Kontrolle der Links benennen.',
'Ressourcen|Vorhandener Rechner und Bildschirm, Papier und Druck. Für die Offline-App fallen keine laufenden Server- oder KI-Gebühren an. Hosting, interne Prüfung und Arbeitszeit sind gesondert einzuplanen.',
'Quellen für die Übung|railbow.deutschebahn.com/railbow/anlaufstellen · polizei-beratung.de/themen-und-tipps/zivilcourage · antidiskriminierungsstelle.de']]
const pic=i=>'data:image/jpeg;base64,'+fs.readFileSync('img/'+i+'.jpg').toString('base64')
const doc=(size,style,content)=>`<!doctype html><html lang="de"><meta charset="utf-8"><style>@page{size:${size};margin:0}*{box-sizing:border-box}body{margin:0;font:18px Arial;color:#101e37}section{page-break-after:always;position:relative;background:#faf8f2}section:last-child{page-break-after:auto}small,b,i{color:#c91e2c;font-weight:bold}small{text-transform:uppercase;letter-spacing:2px}h1{letter-spacing:-.055em;line-height:1;margin:24px 0}footer{position:absolute;bottom:4%;font-size:14px;color:#425066}p{line-height:1.45}${style}</style>${content}</html>`
fs.writeFileSync('Pitch.html',doc('1280px 720px','section{height:720px;padding:74px 0 0 70px}article{width:505px}img{position:absolute;right:0;top:0;width:620px;height:720px;object-fit:cover}section:nth-child(-n+3) img{object-position:83% center}h1{font-size:62px}p{font-size:27px}',slides.map(([i,l,t,p],j)=>`<section><article><small>${l}</small><h1>${t}</h1><p>${p}</p></article><img src="${pic(i)}"><footer>DB Courage　 /　 Azubi-Prototyp　 /　 0${j+1}　 ·　 KI-Illustration</footer></section>`).join('')))
fs.writeFileSync('Praxis.html',doc('A4','section{height:297mm;padding:18mm}h1{font-size:48px}p{font-size:17px;margin:17px 0}hr{border:none;border-bottom:1px solid #718095;margin:34px 0 18px}',pages.map(([l,t,d,...ps])=>`<section><small>${l}</small><h1>${t}</h1><strong>${d}</strong>${ps.map(p=>p==='___'?'<hr>':'<p>'+p.replace(/^(.*?)\|/,'<b>$1</b><br>')+'</p>').join('')}<footer>DB Courage　 /　 Projektunterlagen　 /　 Inoffizieller Prototyp</footer></section>`).join('')))
fs.writeFileSync('Plakat.html',doc('A4','section{height:297mm;padding:16mm}h1{font-size:87px}img{width:100%;border-radius:16px}p{font-size:25px}',`<section><small>DB Courage　 /　 Zivilcourage in der Ausbildung</small><h1>Alle lachen.<br><i>Und du?</i></h1><img src="${pic(0)}"><p>Ein Kollege macht Jamals Akzent nach. Jamal schaut auf seine Schuhe. Was sagst du jetzt?</p><p><b>Spielt die Szene in eurer nächsten Azubi-Runde.</b><br>Fünf Geschichten. Zehn Minuten. Eure Entscheidung.</p><footer>Inoffizielles Azubi-Projekt　 /　 KI-Illustration</footer></section>`))
const app=Buffer.from(fs.readFileSync('index.html','utf8').replace('<script>','<script>window.liveDemo=true;')).toString('base64')
const live=slides.map(([i,l,t,p],j)=>`<section hidden><article><small>${l}</small><h1>${t}</h1><p>${p}</p>${j===1?'<button id="demo">Jetzt ausprobieren →</button>':''}</article><img src="${pic(i)}" alt="" style="object-position:${j<3?'83%':'center'}"></section>`).join('')
fs.writeFileSync('Live-Pitch.html',`<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>DB Courage · Live-Pitch</title>
<style>*{box-sizing:border-box}body{margin:0;color:#101e37;background:#faf8f2;font:clamp(18px,2.1vw,36px)/1.34 Arial,sans-serif}
[hidden]{display:none!important}section{display:grid;grid-template-columns:52% 48%;min-height:calc(100dvh - 68px)}article{padding:4vw;align-self:center}img{height:calc(100dvh - 68px);width:100%;object-fit:cover}small,i,b{color:#bd1826;font-weight:bold}small{text-transform:uppercase;letter-spacing:2px;font-size:.6em}
h1{font-size:clamp(34px,4.7vw,88px);line-height:1;letter-spacing:-.05em;margin:.48em 0}button{font:bold 17px Arial;color:white;background:#bf1b2b;border:0;border-radius:9px;padding:14px 20px;cursor:pointer}nav{display:flex;align-items:center;justify-content:space-between;padding:8px 3vw;background:#101e37;color:white;font-size:16px;height:68px;position:sticky;bottom:0}nav button{background:transparent}button:hover{background:#971926}button:disabled{opacity:.5}iframe{display:block;width:100%;height:calc(100dvh - 68px);border:0}
@media(max-width:740px){section{display:flex;flex-direction:column-reverse;justify-content:start}img{height:33dvh}article{padding:6vw;width:100%}nav button{padding:8px;font-size:14px}nav{font-size:13px}}
</style>${live}<iframe title="Live-Übung" hidden sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"></iframe>
<nav><button id="prev">← Zurück</button><span id="counter"></span><button id="forward">Weiter →</button></nav>
<script>
const pages=[...document.querySelectorAll('section')],frame=document.querySelector('iframe')
let index=0,playing=false
function show(n){
index=n;playing=false;frame.hidden=true
pages.forEach((s,j)=>s.hidden=n!==j)
counter.textContent='DB Courage · '+(n+1)+' / 7'
prev.disabled=n===0
forward.textContent=n===6?'Von vorn ↺':'Weiter →'
scrollTo(0,0)
}
demo.onclick=()=>{
playing=true;pages[index].hidden=true
frame.srcdoc=new TextDecoder().decode(Uint8Array.from(atob('${app}'),x=>x.charCodeAt(0)))
frame.hidden=false;counter.textContent='Live-Übung';forward.textContent='Zum Pitch →';scrollTo(0,0)
}
prev.onclick=()=>show(playing?1:Math.max(index-1,0))
forward.onclick=()=>show((index+1)%7)
document.onkeydown=e=>{if(e.key==='ArrowRight')forward.click();if(e.key==='ArrowLeft')prev.click()}
show(0)
</script></html>`)
