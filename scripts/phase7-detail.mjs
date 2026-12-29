import {chromium} from '@playwright/test';
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
for(const width of (process.argv.includes("--lens-only")?[]:[320,375,430])){
 const p=await b.newPage({viewport:{width,height:844}});await p.goto('http://localhost:3001');await p.getByRole('button',{name:'Skip intro',exact:true}).click();await p.waitForTimeout(300);
 for(const id of ['hero','about','contact']){await p.evaluate(id=>window.scrollTo({top:document.getElementById(id).getBoundingClientRect().top+scrollY-(id==='hero'?0:78),behavior:'instant'}),id);await p.waitForTimeout(1100);await p.screenshot({path:`docs/phase7/after/${width}x844-${id}.jpg`,quality:93});}await p.close();
}
const c=await b.newContext({viewport:{width:1440,height:900},recordVideo:{dir:'docs/phase7/recordings',size:{width:1440,height:900}}});
const p=await c.newPage();await p.goto('http://localhost:3001');await p.getByRole('button',{name:'Skip intro',exact:true}).click();
const pos=await p.locator('#lens-bridge').evaluate(e=>({top:e.getBoundingClientRect().top+scrollY,height:e.clientHeight}));
await p.evaluate(top=>window.scrollTo({top,behavior:'instant'}),pos.top);await p.waitForTimeout(4500);
for(const t of [0,.25,.5,.75,.95]){
 await p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),pos.top+(pos.height-900)*t);
 await p.waitForTimeout(850);await p.screenshot({path:`docs/phase7/after/lens-shift-${Math.round(t*100)}.jpg`,quality:94});
}
await p.evaluate(async({top,height})=>{window.scrollTo({top,behavior:'instant'});await new Promise(resolve=>{const start=performance.now();const tick=now=>{const t=Math.min(1,(now-start)/5500);window.scrollTo({top:top+(height-innerHeight)*t,behavior:'instant'});if(t<1)requestAnimationFrame(tick);else resolve();};requestAnimationFrame(tick);});},pos);
const video=p.video();await c.close();await video.saveAs('docs/phase7/recordings/lens-shift.webm');await video.delete();await b.close();console.log('Extra mobile and optical progression captured.');

