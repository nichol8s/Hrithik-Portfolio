import {chromium} from '@playwright/test';import fs from 'node:fs/promises';
await fs.mkdir('docs/phase8/iterations',{recursive:true});
const b=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const p=await b.newPage({viewport:{width:1440,height:900}});p.on('pageerror',e=>console.log('PAGEERROR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text());});
await p.addInitScript(()=>localStorage.setItem('fv-motion','full'));await p.goto('http://localhost:3000');await p.locator('.first-frame').waitFor({state:'detached',timeout:20000});
for(const id of ['hero','about','craft','zuno','work','contact']){
 await p.evaluate(id=>scrollTo({top:document.getElementById(id).getBoundingClientRect().top+scrollY-80,behavior:'instant'}),id);await p.waitForTimeout(1300);
 await p.screenshot({path:'docs/phase8/iterations/desktop-'+id+'.jpg'});console.log(id,await p.locator('.actor-stage').getAttribute('data-pose'));
}
await p.setViewportSize({width:390,height:844});
for(const id of ['hero','about','craft','zuno','work','contact']){
 await p.evaluate(id=>scrollTo({top:document.getElementById(id).getBoundingClientRect().top+scrollY-68,behavior:'instant'}),id);await p.waitForTimeout(900);await p.screenshot({path:'docs/phase8/iterations/mobile-'+id+'.jpg'});
}
await b.close();
