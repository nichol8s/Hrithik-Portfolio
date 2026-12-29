import {test,expect} from "@playwright/test";
test("single canvas draws the model, pauses behind About, and recovers visibility on reverse scroll",async({page})=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.addInitScript(()=>{const stats=globalThis as typeof globalThis&{__draws:number};stats.__draws=0;for(const proto of [WebGLRenderingContext.prototype,WebGL2RenderingContext.prototype]){const fn=proto.drawElements;proto.drawElements=function(...args:Parameters<typeof fn>){stats.__draws++;return fn.apply(this,args);};}});
 await page.goto("/");await expect(page.locator(".first-frame")).toHaveCount(0,{timeout:18000});await expect(page.locator("canvas")).toHaveCount(1);
 const count=()=>page.evaluate(()=>(globalThis as typeof globalThis&{__draws:number}).__draws);expect(await count()).toBeGreaterThan(0);
 await page.evaluate(()=>window.scrollTo({top:document.getElementById("about")!.getBoundingClientRect().top+scrollY+250,behavior:"instant"}));await expect(page.locator(".actor-stage")).toHaveCSS("opacity","0");
 let last=-1,stable=0;await expect.poll(async()=>{const n=await count();stable=n===last?stable+1:0;last=n;return stable;},{intervals:[500]}).toBeGreaterThanOrEqual(2);
 const paused=await count();await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));await expect.poll(count).toBeGreaterThan(paused);await expect(page.locator(".actor-stage")).toHaveCSS("opacity","1");
});
test("WebGL creation failure shows actual camera imagery and preserves the entire page",async({browser})=>{
 const c=await browser.newContext({reducedMotion:"reduce"});await c.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(this:HTMLCanvasElement,...args:Parameters<typeof original>){return String(args[0]).includes("webgl")?null:original.apply(this,args);} as typeof original;});
 const p=await c.newPage();await p.goto("/");await expect(p.locator(".first-frame")).toHaveCount(0,{timeout:15000});await expect(p.locator("html")).toHaveAttribute("data-webgl","fallback");await expect(p.locator(".camera-image-fallback")).toHaveAttribute("data-visible","true");await expect(p.locator(".camera-image-fallback img")).toHaveJSProperty("complete",true);expect(await p.locator(".camera-image-fallback img").evaluate(e=>(e as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);await expect(p.locator("#lens-bridge")).toHaveCount(0);await expect(p.locator("#about img")).toHaveCount(1);await expect(p.locator("#contact .contact-email")).toBeVisible();await c.close();
});
test("context loss produces the optical edition and releases controls",async({page})=>{
 await page.goto("/");await expect(page.locator(".first-frame")).toHaveCount(0,{timeout:18000});
 expect(await page.locator("canvas").evaluate(e=>{const gl=(e as HTMLCanvasElement).getContext("webgl2"),ext=gl?.getExtension("WEBGL_lose_context");if(ext){ext.loseContext();return true;}return false;})).toBeTruthy();
 await expect(page.locator("html")).toHaveAttribute("data-webgl","fallback");await expect(page.locator(".camera-image-fallback")).toHaveAttribute("data-visible","true");await expect(page.locator("[inert]")).toHaveCount(0);
});
test("no-JavaScript page has readable content and an original-camera fallback",async({browser})=>{
 const c=await browser.newContext({javaScriptEnabled:false});const p=await c.newPage();await p.goto("/");await expect(p.locator(".first-frame")).toBeHidden();await expect(p.locator(".creator-name")).toBeVisible();await expect(p.locator("#hero-camera-dock img")).toHaveCount(1);await expect(p.locator("#about img")).toHaveCount(1);await expect(p.locator(".brand-record")).toHaveCount(6);await c.close();
});
