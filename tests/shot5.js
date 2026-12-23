const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
const t=Date.now();await p.goto('file://'+require('path').resolve(__dirname,'../dist/biblia-aplicada-offline.html')+'#l-19-23-1');await p.waitForSelector('.ph h3',{timeout:20000});console.log('livros ok',Date.now()-t,'ms',await p.$eval('.ph h3',x=>x.textContent));
await p.click('#oShow');await p.waitForTimeout(800);console.log('orig words',await p.$$eval('#og .w',x=>x.length));
await p.click('#qsOpen');await p.fill('#qsIn','bom pastor');await p.press('#qsIn','Enter');await p.waitForTimeout(2500);console.log(await p.$eval('#qsBody .small',x=>x.textContent));
console.log(errs);await b.close()})();
