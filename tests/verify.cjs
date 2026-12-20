// Playwright. Isolierte Browserkontexte, ausschließlich synthetische Daten.
const assert=require('node:assert/strict'),pw=require('playwright'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{pathToFileURL}=require('node:url')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'offline-test-')),src=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8'),file=path.join(dir,'index.html'),url=pathToFileURL(file).href
const errors=[],requests=[]
const hooks='mergeVaults,openNote,saveVault,get vault(){return vault},revise,candidates,findNoteByTitle,rebuildGraph,get edges(){return gEdges},get nodes(){return gNodes},get zoom(){return gZoom},mergeVaults,attach:bindDC,persistAndSync'
const cut=src.lastIndexOf('})();',src.indexOf('// Native Schaltflächen')-1)
assert.ok(cut>0)
fs.writeFileSync(file,src.slice(0,cut)+'\nwindow.testApi={'+hooks+'};\n'+src.slice(cut))
async function twoWindows(browser,localFile,source,action){
 for(const web of [false,true]){
  const context=await browser.newContext({viewport:{width:1280,height:940}})
  try{
   const target=web?'https://offline.invalid/example/index.html':localFile
   await context.route(/^https?:/,route=>route.request().url().split('?')[0]===target?route.fulfill({contentType:'text/html',body:source}):route.abort())
   const a=await context.newPage(),b=await context.newPage()
   for(const p of [a,b]){
    p.setDefaultTimeout(5800)
    p.on('dialog',d=>d.accept())
    await p.goto(target);await p.waitForTimeout(325)
   }
   const token='Synchronprobe841'
   const [menu,control]=await action(a,b,token)
   await b.bringToFront()
   await b.waitForFunction(t=>document.body.innerText.includes(t)||[...document.querySelectorAll('input,textarea')].some(e=>e.value===t),token)
   if(control==='#btnExpMd')await b.locator('[data-rec]').filter({hasText:token}).click()
   if(menu)await b.click(menu)
   const [file]=await Promise.all([b.waitForEvent('download'),b.click(control)])
   const data=fs.readFileSync(await file.path(),'utf8')
   assert.ok(data.includes(token),'Empfangener Inhalt fehlt im Export')
   if(control==='#io-exp')assert.doesNotMatch(data,/secretNote|secretIniBonus|SL-Detail/)
   console.log(web?'Gemeinsamer Testursprung OK':'Lokale Datei OK')
  }finally{await context.close()}
 }
}

const fileAction=async(a,b,token)=>{
  await a.click('#btn-new-note');await a.fill('#note-title',token);await a.press('#note-title','Tab')
  return ['#btn-io','#io-exp-json']
}
async function main(engine){
 const browser=await pw[engine].launch(engine==='chromium'?{executablePath:process.env.CHROMIUM_PATH}:{})
 async function page(profile='',context){
  const c=context||await browser.newContext({offline:engine==='chromium'&&profile!=='rtc',timezoneId:'Europe/Berlin'})
  await c.route(/^https?:/,r=>r.abort())
  const p=await c.newPage();p.setDefaultTimeout(12000)
  p.on('pageerror',e=>errors.push(String(e)))
  p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())})
  p.on('dialog',d=>d.dismiss())
  if(profile==='absent')await p.addInitScript(()=>{
    Object.defineProperty(window,'toolManager',{value:undefined})
    Object.defineProperty(document,'modelContext',{value:undefined})
  })
  if(['draft','chrome','both'].includes(profile))await p.addInitScript(mode=>{
    // Testdoubles für die beiden Plattformprofile, niemals in der Anwendung
    window.registered=[]
    if(mode!=='chrome')Object.defineProperty(window,'toolManager',{value:{registerTool:t=>registered.push(['draft',t])}})
    if(mode!=='draft')Object.defineProperty(document,'modelContext',{value:{registerTool:t=>registered.push(['chrome',t])}})
  },profile)
  await p.goto(url);await p.waitForTimeout(150)
  assert.ok(await p.evaluate(()=>!!window.testApi),errors.join('\n'))
  return p
 }
 try{
 await twoWindows(browser,url,src,fileAction)
 {
  const leader=await page('rtc'),visitor=await page('rtc')

  for(const tab of [leader,visitor]){
   await tab.setViewportSize({width:320,height:820})
   await tab.click('#btn-collab');await tab.fill('#c-ice','')
   assert.match(await tab.textContent('#rtcProgress'),/Nicht verbunden/)
   assert.ok(await tab.isDisabled('#rtcDisconnect'))
  }
  const local=async tab=>assert.match(await tab.innerText("#c-status"),/^Lokaler Raum/)
  for(const tab of [leader,visitor])await local(tab)
  await visitor.fill('#rtc-sdp','{}');await visitor.click('#rtc-answer')
  await visitor.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.includes('vollständige Angebot'))
  for(let i=0;i<2;i++){
   await leader.click('#rtc-offer');await leader.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Angebot bereit'))
   await visitor.fill('#rtc-sdp',await leader.inputValue('#rtc-sdp'))
   await visitor.click('#rtc-answer');await visitor.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Antwort bereit'))
   for(const tab of [leader,visitor])await local(tab)
   await leader.fill('#rtc-sdp',await visitor.inputValue('#rtc-sdp'));await leader.click('#rtc-accept')
   await leader.waitForFunction(()=>/aufgebaut|Nachrichtenkanal offen/.test(document.querySelector('#rtcProgress').innerText))
   for(const tab of [leader,visitor]){
    await local(tab)
    if(engine==='chromium')await tab.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Nachrichtenkanal offen'))
    assert.equal(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true)
   }
   await leader.click('#rtcDisconnect')
   if(engine==='webkit'&&await visitor.isEnabled('#rtcDisconnect'))await visitor.click('#rtcDisconnect')
   for(const tab of [leader,visitor]){
    await tab.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Nicht verbunden'))
    await local(tab)
   }
  }
  console.log('Lokaler Raum und zwei Verbindungsversuche OK')
  await visitor.context().close();await leader.context().close()
 }
 const p=await page(),click=s=>p.locator(s).click(),fill=(s,v)=>p.locator(s).fill(v),val=s=>p.inputValue(s),txt=s=>p.locator(s).textContent()
 const localDay=await page()
 await localDay.clock.setFixedTime(new Date('2027-01-01T00:01:00+01:00'))
 await localDay.setViewportSize({width:320,height:820})
 await localDay.click('[data-view=graph]')
 assert.ok(await localDay.locator('#graph-canvas').evaluate(el=>el.getBoundingClientRect().bottom<=document.querySelector('.graph-hint').getBoundingClientRect().top+1))
 assert.match(await localDay.locator('#graph-canvas').ariaSnapshot(),/Notiznetz/)
 await localDay.context().close()
 for(const width of [320,390]){
  const context=await browser.newContext({hasTouch:true,viewport:{width,height:840},offline:engine==='chromium',colorScheme:width===320?'dark':'light'})
  const net=await page('',context)
  const openNet=()=>net.locator('[data-view=graph]').press('Enter')
  const rows=net.locator('#graph-list button'),search=net.locator('#graph-search')
  const title=net.locator('#note-title'),content=net.locator('#md-input')
  assert.match(await content.inputValue(),/Notiznetz erkunden/)
  const ids=await net.evaluate(()=>testApi.vault.notes.map(n=>n.id))
  await openNet()
  await net.locator('#graph-notes summary').press('Enter')
  assert.equal(await rows.count(),5)
  assert.deepEqual(await rows.evaluateAll(rr=>rr.map(r=>r.dataset.node)),ids)
  assert.match(await rows.first().ariaSnapshot(),/button "Notiz öffnen .*Aktuelle Notiz/)
  assert.match(await rows.nth(1).ariaSnapshot(),/Gegenseitig verlinkt/)
  await rows.first().focus()
  await rows.first().evaluate(async el=>{
   for(let i=0;i<6;i++)await new Promise(r=>requestAnimationFrame(r))
   if(document.activeElement!==el||!el.isConnected)throw Error('Fokus im Notiznetz verloren')
  })
  for(const [index,id] of ids.entries()){
   if(index%2)await rows.nth(index).tap()
   else await rows.nth(index).press(index?'Space':'Enter')
   assert.equal(await title.getAttribute('data-note'),id)
   assert.ok(await title.evaluate(el=>document.activeElement===el))
   await openNet()
  }
  await search.fill('Ohne Fundstelle')
  assert.equal(await rows.count(),0)
  assert.match(await net.innerText('#graph-list'),/Keine Treffer/)
  await search.fill('Artikel-Workflow');await search.press('Enter')
  assert.equal(await title.getAttribute('data-note'),'n4')
  await net.selectOption('#split-mode','preview')
  const original=await content.inputValue()
  const check=net.locator('#md-preview [data-cb-line]').nth(1)
  const label=net.locator('label.task-toggle').nth(1)
  const link=net.locator('.checklist [data-wikilink]')
  assert.match(await check.ariaSnapshot(),/checkbox "Quellen in Local-First Software verlinken Aufgabe in Zeile 6"/)
  const rect=await label.boundingBox()
  assert.ok(rect.width>=44&&rect.height>=44)
  assert.equal(await link.locator('xpath=ancestor::label').count(),0)
  await label.tap({position:{x:4,y:4}})
  assert.equal(await content.inputValue(),original.replace('[x] Quellen','[ ] Quellen'))
  assert.equal(await title.getAttribute('data-note'),'n4')
  await check.press('Space')
  assert.equal(await content.inputValue(),original)
  assert.ok(await check.evaluate(el=>el===document.activeElement))
  await link.press('Enter')
  assert.equal(await title.getAttribute('data-note'),'n2')
  await net.tap('#backlinks-list [data-open-id=n4]')
  assert.equal(await content.inputValue(),original)
  await net.emulateMedia({reducedMotion:'reduce'})
  await openNet()
  await search.fill('')
  await net.locator('#graph-notes summary').tap()
  await net.click('#graph-reset')
  const canvas=net.locator('#graph-canvas')
  const position=await canvas.evaluate(el=>{
   const n=testApi.nodes.find(n=>n.id==='n3')
   return {x:el.clientWidth/2+n.x*testApi.zoom,y:el.clientHeight/2+n.y*testApi.zoom}
  })
  await canvas.tap({position})
  assert.equal(await title.getAttribute('data-note'),'n3')
  await openNet()
  // Gleich benannte Notizen im selben und in verschiedenen Ordnern.
  await net.evaluate(()=>{
   const {vault}=testApi
   for(const id of ['kopie-a','kopie-b','kopie-c']){
    vault.notes.push({...vault.notes[0],id,title:'Zwilling',folder:id==='kopie-c'?'Artikel':'Start',content:id})
   }
   testApi.rebuildGraph()
  })
  await search.fill('zwilling');await search.press('Enter')
  assert.equal(await rows.count(),3)
  assert.match(await rows.nth(0).ariaSnapshot(),/Kennung kopie-a/)
  assert.match(await rows.nth(1).ariaSnapshot(),/Kennung kopie-b/)
  assert.match(await rows.nth(2).ariaSnapshot(),/Artikel/)
  await rows.nth(1).press('Enter')
  assert.equal(await content.inputValue(),'kopie-b')
  const long='Unverwechselbar '+ 'Ö'.repeat(160)
  await title.fill(long);await title.press('Tab')
  await openNet()
  assert.equal(await rows.count(),2)
  await search.fill('unverwechselbar')
  assert.equal(await rows.count(),1)
  assert.ok((await rows.first().innerText()).includes(long))
  assert.ok(await rows.first().evaluate(el=>el.scrollWidth<=el.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1))
  await rows.first().tap()
  assert.equal(await title.getAttribute('data-note'),'kopie-b')
  await openNet()
  await net.evaluate(()=>{testApi.vault.notes=[];testApi.rebuildGraph()})
  await search.fill('')
  assert.equal(await rows.count(),0)
  assert.match(await net.innerText('#graph-list'),/Noch keine Notizen/)
  await context.close()
 }
 for(const width of [320,390,768,1280]){
  await p.setViewportSize({width,height:860});await p.emulateMedia({colorScheme:width%3?'dark':'light'})
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Breite '+width)
 }
 await p.setViewportSize({width:320,height:840})
 assert.ok(await p.evaluate(()=>document.querySelector('.nav').offsetHeight<210))
 await p.setViewportSize({width:1280,height:840})
 await p.keyboard.press('Tab');assert.notEqual(await p.evaluate(()=>document.activeElement.tagName),'BODY')
 const expected={"count_notes": ["notes", "links"]}
 const absent=await page('absent')
 assert.equal(await absent.evaluate(()=>!!window.toolManager||!!document.modelContext),false)
 await absent.context().close()
 for(const profile of ['both','draft','chrome']){
  const t=await page(profile),results=await t.evaluate(async()=>{
    const data=[]
    for(const [kind,x] of registered){
      const props=kind==='draft'?x.naturalLanguageProperties:x
      const input=x.name==='check_json'?{json:'{"private":"SYNTHETIC_1729"}'}:{}
      const value=await x.execute(input)
      data.push({kind,name:x.name,props:JSON.parse(JSON.stringify(props)),value})
      if(x.name==='check_json'&&(await x.execute({json:'{'})).valid!==false)throw Error('JSON')
    }
    return data
  })
  assert.deepEqual(results.map(x=>x.name).sort(),Object.keys(expected).sort())
  for(const {kind,name,props,value} of results){
   assert.equal(kind,profile==='chrome'?'chrome':'draft')
   assert.ok(props.description.length)
   const {inputSchema:input,outputSchema:output}=props
   assert.equal(input.type,'object');assert.equal(input.additionalProperties,false)
   assert.deepEqual(input.required,name==='check_json'?['json']:[])
   assert.deepEqual(Object.keys(input.properties),input.required)
   assert.equal(output.type,'object');assert.equal(output.additionalProperties,false)
   assert.deepEqual(Object.keys(output.properties).sort(),[...expected[name]].sort())
   assert.deepEqual(output.required.sort(),[...expected[name]].sort())
   assert.deepEqual(Object.keys(value).sort(),[...expected[name]].sort())
   for(const key of expected[name]){
    const flag=key==='requested'||key==='valid'
    assert.equal(output.properties[key].type,flag?'boolean':'integer')
    if(flag)assert.equal(value[key],key==='valid')
    else assert.ok(Number.isSafeInteger(value[key])&&value[key]>=0)
   }
   assert.equal(props.annotations.readOnlyHint,!('requested' in value))
  }
  await t.context().close()
 }
 await p.emulateMedia({colorScheme:'light'})
 assert.deepEqual(await p.evaluate(()=>{
   const a=testApi,{vault:v}=a
   v.folders.push('A','B')
   const n={id:'a',title:'Gleich',folder:'A',content:'Wort',updatedAt:1}
   v.notes.push(n,{...n,id:'b',folder:'B'},{...n,id:'c',title:'Quelle',content:'[[A/Gleich|Alias]] [[Gleich]] [[Fehlt]]'})
   const ambiguity=a.findNoteByTitle('Gleich')
   a.revise(n,'Ziel','B');a.rebuildGraph()
   a.mergeVaults({notes:[{...n,content:'Konflikt',updatedAt:n.updatedAt+1}]})
   return [ambiguity,v.notes.find(x=>x.id==='c').content,a.edges.some(x=>x.b.id==='a'),v.notes.some(x=>x.title.includes('(Konflikt)'))]
 }),[null,'[[B/Ziel|Alias]] [[Gleich]] [[Fehlt]]',true,true])
 const link=await page()
 await link.evaluate(()=>{
  const v=testApi.vault
  v.notes.push(...['Start','Artikel'].map((folder,i)=>({id:'s'+i,title:'Zwilling',folder,content:'Text',updatedAt:10})),
    {id:'src',title:'Quelle',folder:'Start',content:'[[Zwilling]] [[Zwilling|Ziel]]',updatedAt:10})
  testApi.openNote('src')
 })
 const ambiguous=link.locator('#outlinks-list [data-open-title]').first()
 assert.match(await ambiguous.innerText(),/mehrere Treffer/)
 assert.match(await link.innerText('#md-preview'),/mehrere Treffer/)
 link.removeAllListeners('dialog')
 link.on('dialog',d=>d.type()==='prompt'?d.accept('1'):d.accept())
 await ambiguous.press('Enter')
 await link.waitForFunction(()=>document.querySelector('#note-title').value==='Zwilling')
 await link.evaluate(()=>testApi.revise(testApi.vault.notes.find(n=>n.id==='s0'),'Umbenannt','Checklisten'))
 await link.waitForTimeout(300);await link.reload()
 await link.waitForFunction(()=>testApi.vault.notes.find(x=>x.id==='src')?.content==='[[Checklisten/Umbenannt|Zwilling]] [[Checklisten/Umbenannt|Ziel]]')
 await link.context().close()
 const tied=await p.evaluate(()=>{
   const {vault,mergeVaults}=testApi
   const x={id:'equal',folder:'A',title:'Gleichzeitig',content:'Alt',updatedAt:10,parent:5}
   vault.notes.push(x)
   mergeVaults({notes:[{...x,content:'Neu'}]})
   return vault.notes.filter(y=>y.id.startsWith('equal')).map(y=>y.content)
 })
 assert.deepEqual(tied,['Neu','Alt'])
 await p.keyboard.press('Control+k');await p.waitForSelector('#cmd-input');await fill('#cmd-input','Fehlt');assert.match(await txt('#cmd-results'),/Quelle/)
 await p.keyboard.press('Escape');await p.reload();await p.waitForFunction(()=>testApi.findNoteByTitle('B/Ziel'))

 const body='# Test ä\n\n[[B/Ziel]] #test'
 const note=await page()
 const mdFile=note.waitForEvent('download')
 await note.getByRole('button',{name:'Markdown exportieren (.md)',exact:true}).press('Enter')
 assert.match((await mdFile).suggestedFilename(),/\.md$/)
 await note.context().close()
 await p.setInputFiles('#io-imp-md' ,{name:'Import.md',mimeType:'text/markdown',buffer:Buffer.from(body)})
 await p.waitForFunction(()=>testApi.findNoteByTitle('Import'))
 const md=p.waitForEvent('download');await click('#btn-export-md')
 assert.equal(fs.readFileSync(await (await md).path(),'utf8'),body)

 if(engine==='chromium'){
  const host=await page('rtc'),guest=await page('rtc')
  const connect=async()=>{
   for(const [p,init] of [[host,true],[guest,false]])await p.evaluate(init=>{
    const pc=window.peer=new RTCPeerConnection({iceServers:[]})
    const attach=ch=>{window.link=ch;window.packets=[];ch.addEventListener('message',e=>packets.push(e.data));testApi.attach(ch)}
    if(init)attach(pc.createDataChannel('offline'));else pc.ondatachannel=e=>attach(e.channel)
    window.negotiate=async desc=>{
     if(desc)await pc.setRemoteDescription(desc)
     await pc.setLocalDescription(desc?await pc.createAnswer():await pc.createOffer())
     if(pc.iceGatheringState!=='complete')await new Promise(r=>pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')r()})
     return pc.localDescription.toJSON()
    }
   },init)
   const offer=await host.evaluate(()=>negotiate()),answer=await guest.evaluate(d=>negotiate(d),offer)
   await host.evaluate(d=>peer.setRemoteDescription(d),answer)
   for(const p of [host,guest])await p.waitForFunction(()=>window.link?.readyState==='open')
  }
  await connect()
  await host.evaluate(()=>link.send('{'))
  await host.waitForTimeout(140)
  await host.evaluate(()=>{testApi.vault.notes.push({...testApi.vault.notes[0],id:"fixture",title:"P2P"});testApi.persistAndSync()})
  await guest.waitForFunction(()=>testApi.findNoteByTitle("P2P"))
  await host.evaluate(()=>link.close());await guest.waitForFunction(()=>link.readyState==='closed')
  for(const p of [host,guest])await p.evaluate(()=>peer.close())
  await connect()
  await guest.waitForFunction(()=>packets.length>0)
  for(const p of [host,guest])await p.evaluate(()=>peer.close())
 }

 if(engine==='chromium')for(const network of ['tabs','rtc']){
  const host=await page(network),guest=await page(network,network==='tabs'?host.context():undefined)
  host.removeAllListeners('dialog');host.on('dialog',d=>d.accept())
  const connect=async()=>{
   for(const [p,init] of [[host,true],[guest,false]])await p.evaluate(init=>{
    const pc=window.peer=new RTCPeerConnection({iceServers:[]})
    const attach=ch=>{window.link=ch;window.packets=[];ch.addEventListener('message',e=>packets.push(e.data));testApi.attach(ch)}
    if(init)attach(pc.createDataChannel('offline'));else pc.ondatachannel=e=>attach(e.channel)
    window.negotiate=async desc=>{
     if(desc)await pc.setRemoteDescription(desc)
     await pc.setLocalDescription(desc?await pc.createAnswer():await pc.createOffer())
     if(pc.iceGatheringState!=='complete')await new Promise(r=>pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')r()})
     return pc.localDescription.toJSON()
    }
   },init)
   const offer=await host.evaluate(()=>negotiate()),answer=await guest.evaluate(d=>negotiate(d),offer)
   await host.evaluate(d=>peer.setRemoteDescription(d),answer)
   for(const p of [host,guest])await p.waitForFunction(()=>window.link?.readyState==='open')
  }
  if(network==='rtc')await connect()
  await host.evaluate(()=>{
    const x={id:'rename-a',folder:'A',title:'Erstes Ziel',content:'Test',updatedAt:55}
    testApi.vault.notes.push(x,{...x,id:'rename-b',title:'Referenz',content:'[[Erstes Ziel]]'})
    testApi.persistAndSync()
  })
  await guest.waitForFunction(()=>testApi.vault.notes.some(n=>n.id==='rename-b'))
  await host.evaluate(()=>testApi.revise(testApi.vault.notes.find(n=>n.id==='rename-a'),'Neues Ziel','A'))
  await guest.waitForFunction(()=>testApi.vault.notes.some(n=>n.content==='[[A/Neues Ziel]]'))
  for(const tab of [host,guest])assert.equal(await tab.evaluate(()=>testApi.vault.notes.filter(n=>n.id.startsWith('rename-')).length),2)
  const write=(tab,id)=>tab.evaluate(id=>{
    const fn=s=>{
      const list=s.notes
      const old=list.find(x=>x.id===id)
      const update={id,title:'Änderung '+id,updatedAt:Math.max((old?.updatedAt||0)+1,Date.now())}
      if(old)Object.assign(old,update)
      else list.push({...structuredClone(list[0]),...update})
    }
    fn(testApi.vault);testApi.persistAndSync()
  },id)
  const remove=id=>host.evaluate(id=>{testApi.openNote(id);document.querySelector("#btn-del-note").click()},id)
  const wait=(tab,id)=>tab.waitForFunction(id=>testApi.vault.notes.some(x=>x.id===id),id)
  const exists=(tab,id)=>tab.evaluate(id=>testApi.vault.notes.some(x=>x.id===id),id)
  for(const t of [host,guest])await t.click('[data-nid=n1]')
  await guest.focus('#md-input')
  await host.fill('#md-input','Aktuelle Eingabe')
  await guest.waitForFunction(()=>document.querySelector('#md-input').value==='Aktuelle Eingabe')
  await guest.locator('#md-input').press('Control+End')
  await guest.keyboard.type('X')
  await host.waitForFunction(()=>testApi.vault.notes.some(n=>n.id==='n1'&&n.content.replace('X','')==='Aktuelle Eingabe'))
  const title=await guest.evaluate(()=>testApi.vault.notes.find(x=>x.id==='n2').title)
  await guest.fill('#note-title','Lokaler Entwurf');await remove('n1')
  await guest.waitForFunction(()=>!testApi.vault.notes.some(x=>x.id==='n1'))
  await guest.waitForFunction(()=>localStorage.getItem('knowledge-vault:local-conflicts:v1')?.includes('Lokaler Entwurf'))
  for(const t of [host,guest])assert.equal(await t.evaluate(()=>testApi.vault.notes.find(x=>x.id==='n2').title),title)
  await write(host,'gone');await wait(guest,'gone')
  const old=await guest.evaluate(()=>structuredClone(testApi.vault))
  await remove('gone');await guest.waitForTimeout(300)
  await write(guest,'other');await wait(host,'other')
  const bad=[await exists(host,'gone'),await exists(guest,'gone')]
  console.log('Reproduktion',network,JSON.stringify(bad))
  assert.deepEqual(bad,[false,false])
  await host.evaluate(s=>testApi.mergeVaults(s),old)
  assert.equal(await exists(host,'gone'),false)
  if(network==='rtc'){
   await write(host,'conflict');await wait(guest,'conflict')
   for(const t of [host,guest])await t.evaluate(()=>peer.close())
   await guest.waitForFunction(()=>link.readyState==='closed')
   await remove('conflict');await write(guest,'conflict')
   await connect()
   await guest.waitForFunction(()=>!testApi.vault.notes.some(x=>x.id==='conflict'))
   await guest.waitForSelector('#syncConflicts')
   for(const t of [host,guest])await t.evaluate(()=>peer.close())
  }
  await host.waitForTimeout(380)
  for(const t of [host,guest]){
   await t.reload();await wait(t,'other');assert.equal(await exists(t,'gone'),false)
   if(network==='rtc')assert.equal(await exists(t,'conflict'),false)
  }
  if(network==='rtc')await guest.waitForSelector('#syncConflicts')
  await host.context().close();if(network==='rtc')await guest.context().close()
 }

 // Testdoubles for both storage backends, scoped to this temporary page.
 const denied=await page()
 await denied.evaluate(async()=>{
   const fail=()=>{throw new DOMException('Test','QuotaExceededError')}
   IDBDatabase.prototype.transaction=fail
   Storage.prototype.setItem=fail
   await testApi.saveVault(testApi.vault)
 })
 assert.ok(await denied.isVisible('#writeProblem'))
 assert.doesNotMatch(await denied.locator('body').innerText(),/Lokal gespeichert/)
 await denied.context().close()
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[])
 console.log(engine,'OK')
 }finally{await browser.close()}
}
;(async()=>{try{for(const engine of (process.argv.slice(2).length?process.argv.slice(2):['chromium','webkit']))await main(engine)}finally{fs.rmSync(dir,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exitCode=1})
