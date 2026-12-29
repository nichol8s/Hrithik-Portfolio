import {chromium} from '@playwright/test';import fs from 'node:fs/promises';
const dir='docs/phase8';await fs.mkdir(dir+'/after',{recursive:true});await fs.mkdir(dir+'/recordings',{recursive:true});
const browser=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const telemetry=[],logs=[],recordingClocks=new WeakMap();
async function snap(page,label,width){await page.screenshot({path:`${dir}/after/${width}-${label}.jpg`,quality:93});telemetry.push({width,label,timeSec:recordingClocks.has(page)?(Date.now()-recordingClocks.get(page))/1000:undefined,...await page.evaluate(()=>({scrollY,act:document.querySelector('.actor-stage')?.getAttribute('data-act'),opacity:getComputedStyle(document.querySelector('.actor-stage')).opacity,pose:JSON.parse(document.querySelector('.actor-stage')?.getAttribute('data-pose')||'{}')}))});}
async function move(page,to,duration=1000){await page.evaluate(async({to,duration})=>{const from=scrollY;await new Promise(resolve=>{const start=performance.now();const step=now=>{const t=Math.min(1,(now-start)/duration),e=t*t*(3-2*t);window.scrollTo({top:from+(to-from)*e,behavior:'instant'});if(t<1)requestAnimationFrame(step);else resolve();};requestAnimationFrame(step);});},{to,duration});await page.waitForTimeout(350);}
for(const [width,height]of [[1440,900],[390,844]]){
 const c=await browser.newContext({viewport:{width,height},recordVideo:{dir:dir+'/recordings',size:{width,height}},reducedMotion:'no-preference',isMobile:width<768,hasTouch:width<768});
 await c.addInitScript(()=>{localStorage.setItem('fv-motion','full');sessionStorage.setItem('fv-intro-seen','true');});
 const recordingStart=Date.now();const p=await c.newPage();recordingClocks.set(p,recordingStart);p.on('console',m=>{if(['error','warning'].includes(m.type()))logs.push({width,type:m.type(),text:m.text()});});p.on('pageerror',e=>logs.push({width,type:'pageerror',text:e.message}));
 await p.goto('http://localhost:3001');await p.waitForFunction(()=>document.querySelector('.actor-stage')?.getAttribute('data-pose')&&JSON.parse(document.querySelector('.actor-stage').getAttribute('data-pose')).act==='intro');
 telemetry.push({width,label:'runtime',details:await p.evaluate(async()=>({reducedOS:matchMedia('(prefers-reduced-motion: reduce)').matches,motion:document.documentElement.dataset.motion,serviceWorkers:navigator.serviceWorker?(await navigator.serviceWorker.getRegistrations()).map(r=>r.scope):[],canvasSize:{width:document.querySelector('canvas')?.width,height:document.querySelector('canvas')?.height},storedMotion:localStorage.getItem('fv-motion')}))});
 const start=Date.now();
 for(const ms of [300,900,1600,2300,2900,3800,4700]){await p.waitForTimeout(Math.max(0,ms-(Date.now()-start)));await snap(p,'intro-'+ms,width);}
 await p.locator('.first-frame').waitFor({state:'detached',timeout:15000});await snap(p,'hero',width);telemetry.push({width,label:'fresh-intro-end',timeSec:(Date.now()-recordingStart)/1000});
 telemetry.push({width,label:'renderer',renderer:await p.locator('canvas').evaluate(e=>{const gl=e.getContext('webgl2'),ext=gl?.getExtension('WEBGL_debug_renderer_info');return ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'not exposed';})});
 // A real browser refresh is part of the recording, not a simulated component remount.
 await p.reload();await p.locator('.first-frame[data-stage=assembly]').waitFor({timeout:15000});await snap(p,'refresh-assembly',width);await p.locator('.first-frame').waitFor({state:'detached',timeout:15000});
 telemetry.push({width,label:'scroll-start',timeSec:(Date.now()-recordingStart)/1000});
 const anchors=await p.evaluate(()=>{const y=id=>document.getElementById(id).getBoundingClientRect().top+scrollY;return{hero:innerHeight,about:y('about'),craft:y('craft'),zuno:y('zuno'),journey:document.querySelector('.zuno-journey').getBoundingClientRect().top+scrollY,work:y('work'),published:y('published'),capabilities:y('capabilities'),contact:y('contact'),end:document.documentElement.scrollHeight-innerHeight};});
 const stops=[['power-on',0],['focus-turn',anchors.hero*.32],['focus-close',anchors.hero*.6],['optical-reveal',anchors.hero*.78],['about',anchors.about-70],['deconstruct-start',anchors.craft-80],['deconstruct-open',anchors.craft+(width<768?210:420)],['process',anchors.zuno-80],['process-steps',anchors.journey-160],['capture',anchors.work-80],['work',anchors.work+250],['develop',anchors.published-80],['practice',anchors.capabilities-80],['final-frame',anchors.contact-80],['contact',anchors.end]];
 for(const [label,y]of stops){await move(p,Math.max(0,y),label.includes('focus')||label.includes('reveal')?1300:1000);await snap(p,label,width);}
 telemetry.push({width,label:"reverse-start",timeSec:(Date.now()-recordingStart)/1000});
 for(const [label,y]of [...stops].reverse()){await move(p,Math.max(0,y),700);if(['deconstruct-open','process','focus-close','about','power-on'].includes(label))await snap(p,'reverse-'+label,width);}
 const video=p.video();await c.close();await video.saveAs(`${dir}/recordings/${width}-fresh-refresh-scroll-reverse.webm`);await video.delete();console.log('RECORDED',width);
}
const reduced=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce',recordVideo:{dir:dir+'/recordings',size:{width:1440,height:900}}});
const r=await reduced.newPage();await r.goto('http://localhost:3001');await r.locator('.first-frame').waitFor({state:'detached',timeout:12000});await r.waitForTimeout(1000);await snap(r,'reduced-hero',1440);await r.locator('.hero-playback .motion-preference').click();await r.locator('.first-frame[data-stage=assembly]').waitFor({timeout:12000});await snap(r,'reduced-os-explicit-full',1440);await r.locator('.first-frame').waitFor({state:'detached',timeout:15000});const v=r.video();await reduced.close();await v.saveAs(dir+'/recordings/reduced-and-explicit-full.webm');await v.delete();
for(const [width,height]of [[1920,1080],[1366,768],[768,1024],[320,844],[375,844],[430,844]]){
 const p=await browser.newPage({viewport:{width,height},reducedMotion:'no-preference'});await p.goto('http://localhost:3001');await p.getByRole('button',{name:'Skip intro',exact:true}).click();await p.waitForTimeout(1400);
 for(const id of ['hero','about','craft','contact']){await p.evaluate(id=>scrollTo({top:document.getElementById(id).getBoundingClientRect().top+scrollY-70,behavior:'instant'}),id);await p.waitForTimeout(850);await snap(p,id,width);}
 await p.close();
}
await fs.writeFile(dir+'/camera-transforms.json',JSON.stringify(telemetry,null,2));await fs.writeFile(dir+'/browser-log.json',JSON.stringify(logs,null,2));await browser.close();console.log('VISUAL_CAPTURE_COMPLETE');
