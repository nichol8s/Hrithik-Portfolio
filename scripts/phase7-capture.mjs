import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
const root='docs/phase7/after';await fs.mkdir(root,{recursive:true});await fs.mkdir('docs/phase7/recordings',{recursive:true});
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const warnings=[];const browserErrors=[];
async function top(page,id){await page.evaluate(id=>{const e=document.getElementById(id);window.scrollTo({top:e.getBoundingClientRect().top+scrollY-(id==='hero'?0:78),behavior:'instant'});},id);await page.waitForTimeout(1100);}
for(const [width,height] of (process.argv.includes("--motion-only")?[[1440,900],[390,844]]:[[1920,1080],[1440,900],[1366,768],[768,1024],[390,844]])){
 const context=await browser.newContext({viewport:{width,height},recordVideo:width===1440||width===390?{dir:'docs/phase7/recordings',size:{width,height}}:undefined});
 const page=await context.newPage();
 page.on('console',m=>{if(m.type()==='warning')warnings.push(m.text());if(m.type()==='error')browserErrors.push(m.text());});page.on('pageerror',e=>browserErrors.push(e.message));
 await page.goto('http://localhost:3001',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>!!document.documentElement.dataset.intro);
 const began=Date.now();
 for(const [ms,label] of [[500,'05'],[1500,'15'],[2500,'25'],[3500,'35']]){
  await page.waitForTimeout(Math.max(0,ms-(Date.now()-began)));
  await page.screenshot({path:`${root}/${width}x${height}-intro-${label}.jpg`,quality:90});
 }
 await page.locator('.first-frame').waitFor({state:'detached',timeout:12000});
 await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(400);
 await page.screenshot({path:`${root}/${width}x${height}-hero.jpg`,quality:94});
 for(const id of (process.argv.includes("--motion-only")?['about']:['about','lens-bridge','craft','zuno','work','published','capabilities','contact'])){
  await top(page,id);await page.screenshot({path:`${root}/${width}x${height}-${id}.jpg`,quality:92});
 }
 if(width===1440||width===390){
  const video=page.video();await context.close();await video.saveAs(`docs/phase7/recordings/${width}-intro-and-sections.webm`);await video.delete();
  const c=await browser.newContext({viewport:{width,height},recordVideo:{dir:'docs/phase7/recordings',size:{width,height}}});
  const p=await c.newPage();await p.goto('http://localhost:3001');await p.locator('.first-frame').waitFor({state:'detached',timeout:12000});
  // This is a real continuous scroll recording, followed by a reverse pass.
  const distance=await p.locator('#about').evaluate(e=>e.getBoundingClientRect().top+scrollY);
  await p.evaluate(async distance=>{await new Promise(resolve=>{const start=performance.now();const step=now=>{const t=Math.min(1,(now-start)/5200);window.scrollTo({top:distance*(t*t*(3-2*t)),behavior:'instant'});if(t<1)requestAnimationFrame(step);else resolve();};requestAnimationFrame(step);});},distance);
  await p.waitForTimeout(1100);
  await p.screenshot({path:`${root}/${width}x${height}-about-transition-end.jpg`,quality:94});
  await p.evaluate(async()=>{const y=scrollY;await new Promise(resolve=>{const start=performance.now();const step=now=>{const t=Math.min(1,(now-start)/3000);window.scrollTo({top:y*(1-t),behavior:'instant'});if(t<1)requestAnimationFrame(step);else resolve();};requestAnimationFrame(step);});});
  const v=p.video();await c.close();await v.saveAs(`docs/phase7/recordings/${width}-hero-about-transition.webm`);await v.delete();
 }else await context.close();
 console.log('CAPTURED',width,height);
}
await fs.writeFile('docs/phase7/browser-log.json',JSON.stringify({warnings:[...new Set(warnings)],errors:[...new Set(browserErrors)]},null,2));
await browser.close();
