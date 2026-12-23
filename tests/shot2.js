const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h,f,hash] of [[1280,1500,'l1.png','#l-43-3-16'],[400,1800,'l2.png','#l-19-23-1']]){
const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('http://localhost:8765/'+hash);await p.waitForTimeout(1500);
await p.click('#oShow').catch(e=>errs.push('noShow'));await p.waitForTimeout(800);
if(w>1000){await p.evaluate(()=>document.querySelector('#ct').scrollIntoView())}else{await p.evaluate(()=>document.querySelector('#vp').scrollIntoView())}
await p.waitForTimeout(400);
await p.screenshot({path:f});console.log(f,errs);await p.close()}
const p=await b.newPage({viewport:{width:1000,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/#gn15-6');await p.waitForTimeout(800);await p.click('#tabs button[data-view=L]');await p.waitForTimeout(800);
await p.fill('#q','jo 3:16');await p.press('#q','Enter');await p.waitForTimeout(1000);console.log(await p.evaluate(()=>location.hash+' '+document.querySelector('.ph h3')?.textContent));
await p.fill('#q','Jó 19:25');await p.press('#q','Enter');await p.waitForTimeout(1000);console.log(await p.evaluate(()=>location.hash+' '+document.querySelector('.ph h3')?.textContent));
await p.click('.rl button');await p.waitForTimeout(1000);console.log(await p.evaluate(()=>location.hash));
await p.goto('http://localhost:8765/#l-1-15-6');await p.waitForTimeout(1200);await p.click('.study');await p.waitForTimeout(500);console.log(await p.evaluate(()=>location.hash+' '+document.querySelector('#vT').hidden));
console.log(errs);await b.close()})();
