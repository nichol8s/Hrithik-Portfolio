import {chromium} from '@playwright/test';import fs from 'node:fs/promises';
await fs.mkdir('docs/phase8/before',{recursive:true});
const b=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const p=await b.newPage({viewport:{width:1440,height:900}});const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto('http://localhost:3001');await p.waitForTimeout(1600);
const runtime=await p.evaluate(()=>({reducedOS:matchMedia('(prefers-reduced-motion: reduce)').matches,motion:document.documentElement.dataset.motion,storage:{motion:localStorage.getItem('fv-motion'),intro:localStorage.getItem('fv-intro-seen'),sessionIntro:sessionStorage.getItem('fv-intro-seen')},canvasCount:document.querySelectorAll('canvas').length,stageOpacity:getComputedStyle(document.querySelector('.actor-stage')).opacity,serviceWorkers:navigator.serviceWorker?null:'unavailable'}));
for(const id of ['hero','about','lens-bridge','craft','contact']){await p.evaluate(id=>scrollTo({top:document.getElementById(id).getBoundingClientRect().top+scrollY,behavior:'instant'}),id);await p.waitForTimeout(800);await p.screenshot({path:'docs/phase8/before/'+id+'.jpg'});}
await fs.writeFile('docs/phase8/before/runtime.json',JSON.stringify({...runtime,errors},null,2));await b.close();console.log(runtime);
