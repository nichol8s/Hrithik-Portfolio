import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
await fs.mkdir('docs/phase7/before', {recursive:true});
const browser = await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page = await browser.newPage({viewport:{width:1440,height:900}});
await page.goto('http://localhost:3000', {waitUntil:'domcontentloaded'});
await page.waitForTimeout(1800);
await page.screenshot({path:'docs/phase7/before/intro.jpg'});
await page.waitForTimeout(5000);
for (const id of ['hero','about','contact']) {
 await page.locator('#'+id).scrollIntoViewIfNeeded();
 await page.waitForTimeout(900);
 await page.screenshot({path:`docs/phase7/before/${id}.jpg`});
}
await browser.close();
console.log('Baseline intro, hero, About and contact saved.');
