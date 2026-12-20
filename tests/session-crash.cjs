// Real controls in a disposable profile. --pages opts into the public HTML file.
// Chromium terminates the renderer via CDP. WebKit only closes the tab.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const pw=require('playwright');
const live=process.argv.includes('--pages');
const engine=process.argv.includes('--webkit')?'webkit':'chromium';
const source=path.resolve(__dirname,'../index.html');
const target=(live?'https://godmodeai2025.github.io/':'https://test.invalid/')+'knowledge-vault/';
const mark='PruefungA73';
const [action,buttons,write]=['Artikel',['#btn-io','#io-exp-json'],async p=>{
   await p.click('#btn-new-note');await p.fill('#note-title',mark);await p.press('#note-title','Tab');
 }];
async function check(browser,hold){
  const ctx=await browser.newContext({locale:'de-DE',reducedMotion:'reduce'});
  const data=fs.readFileSync(source),errors=[];
  await ctx.route('**/*',r=>{
    if((r.request().url()===target&&live)||/^(blob|data):/.test(r.request().url()))return r.continue();
    return r.fulfill({contentType:'text/html',body:r.request().url()===target?data:'<!doctype html>'});
  });
  const report={action,hold,engine,live,version:browser.version()};
  async function page(){
    const p=await ctx.newPage();p.setDefaultTimeout(9000);
    p.on('pageerror',e=>errors.push(e.message));
    p.on('dialog',d=>d.accept());
    const response=await p.goto(target);
    assert.equal(response.status(),200);
    assert((await response.body()).equals(data),'Die HTML-Datei weicht vom Projekt ab.');
    await p.waitForTimeout(430);
    return p;
  }
  try{
    const p=await page(),session=engine==='chromium'?await ctx.newCDPSession(p):null;
    let blocker;
    if(hold){
      blocker=await ctx.newPage();
      await blocker.goto(target+'block');
      report.held=await blocker.evaluate(async()=>{
        const dbs=await indexedDB.databases();
        window.holding=true;
        const db=await Promise.all(dbs.map(e=>new Promise((yes,no)=>{
          const r=indexedDB.open(e.name);
          r.onsuccess=()=>yes(r.result);r.onerror=()=>no(r.error)
        })));
        for(const d of db){
          if(!d.objectStoreNames.length)continue;
          const tx=d.transaction(Array.from(d.objectStoreNames),'readwrite'),store=tx.objectStore(d.objectStoreNames[0]);
          const finish=performance.now()+8500;
          function hold(){if(window.holding&&performance.now()<finish)store.get('test').onsuccess=hold}
          tx.oncomplete=()=>d.close();
          hold();
        }
        return db.length;
      });
      assert(report.held>0);
    }
    await write(p);
    if(session){
      const crash=p.waitForEvent('crash');
      session.send('Page.crash').catch(()=>{});
      await crash;
      report.interruption='Page.crash';
    }else{
      await p.close();
      report.interruption='Tab closed';
    }
    if(hold){
      assert(await blocker.evaluate(t=>Object.keys(localStorage).some(k=>localStorage.getItem(k).includes(t)),mark));
      await blocker.evaluate(()=>window.holding=false);
      await blocker.close();
    }
    const q=await page();
    {
      const [a,c]=buttons;
      await q.click(a);
      const [d]=await Promise.all([q.waitForEvent('download'),q.click(c)]);
      const out=fs.readFileSync(await d.path(),'utf8');
      report.exportContains=JSON.stringify(JSON.parse(out.replace(/^\uFEFF/,''))).includes(mark);
      report.retained=report.exportContains;
    }
    assert(report.retained,'Letzte Änderung fehlt');
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify(report));
  }finally{await ctx.close()}
}
(async()=>{
  const b=await pw[engine].launch(engine==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
  try{
    await check(b,false);
    await check(b,true);
  }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
