const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h,f,hash] of [[1280,2200,'d1.png','#d-salvacao'],[400,1600,'d2.png','#d-cristo']]){
const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('http://localhost:8765/'+hash);await p.waitForTimeout(1500);
await p.screenshot({path:f});console.log(f,errs);await p.close()}
const p=await b.newPage({viewport:{width:1000,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/#ef2-8');await p.waitForTimeout(800);await p.click('#tabs button[data-view=D]');await p.waitForTimeout(800);
await p.click('.rel button');await p.waitForTimeout(800);console.log(await p.evaluate(()=>location.hash));
await p.click('.sref');await p.waitForTimeout(1500);console.log(await p.evaluate(()=>location.hash+' '+document.querySelector('#vL').hidden+' '+document.querySelector('.ph h3')?.textContent));
await p.click('#tabs button[data-view=T]');await p.waitForTimeout(500);console.log(await p.evaluate(()=>location.hash+' '+document.querySelector('#vT').hidden));
for(const id of ['escritura','deus','cristo','espirito','humano','pecado','salvacao','igreja','escatologia']){await p.goto('http://localhost:8765/#d-'+id);await p.waitForTimeout(700);const e=await p.evaluate(()=>[...document.querySelectorAll('.svt')].filter(x=>!x.textContent||x.textContent==='…').length);if(e)console.log('missing text',id,e)}
console.log(errs);await b.close()})();
