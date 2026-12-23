const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h,f,hash] of [[1280,1800,'d.png','#ef2-8'],[400,1400,'m.png','#tg2-24']]){
const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('http://localhost:8765/'+hash);await p.waitForTimeout(1500);
await p.click('.w >> nth=1');await p.waitForTimeout(300);
await p.screenshot({path:f,fullPage:false});console.log(f,errs);await p.close()}
await b.close()})();
