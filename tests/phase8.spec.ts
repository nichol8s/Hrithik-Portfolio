import {test,expect,type Page} from "@playwright/test";
type Pose={act:string;progress:number;position:number[];rotation:number[];scale:number;explode:number;aperture:number;frontGlass:number;panelLeft:number;focus:number;triangles:number;calls:number};
const finish=async(p:Page)=>{await expect(p.locator(".first-frame")).toHaveCount(0,{timeout:18000});expect(await p.evaluate(()=>getComputedStyle(document.documentElement).overflow)).not.toBe("hidden");};
const pose=async(p:Page):Promise<Pose>=>JSON.parse((await p.locator(".actor-stage").getAttribute("data-pose"))||"{}");
const jump=async(p:Page,id:string,offset=0)=>{await p.evaluate(({id,offset})=>{const el=document.getElementById(id)!;window.scrollTo({top:el.getBoundingClientRect().top+scrollY-80+offset,behavior:"instant"});},{id,offset});await p.waitForTimeout(350);};
test.beforeEach(async({page})=>{await page.emulateMedia({reducedMotion:"no-preference"});});
test("fresh and refreshed production introductions play Phase 10 editorial sequence despite stale flags",async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem("fv-intro-complete","true");sessionStorage.setItem("fv-intro-seen","true");});
 await page.goto("/");await expect(page.locator(".first-frame")).toBeVisible();
 await expect(page.locator(".first-frame")).toHaveAttribute("data-stage",/cut|rhythm/);
 await expect(page.locator(".first-frame img,.first-frame canvas,.first-frame svg")).toHaveCount(0);
 await expect(page.locator(".first-frame")).toHaveAttribute("data-stage","signature",{timeout:6000});
 await expect(page.locator(".p10-name-first")).toHaveText("HRITHIK");
 await expect(page.locator(".p10-name-last")).toContainText("SYAM");
 await finish(page);await expect.poll(async()=>(await pose(page)).act).toBe("hero");const hero=await pose(page);expect(hero.act).toBe("hero");expect(hero.triangles).toBe(115573);expect(hero.calls).toBe(59);expect(hero.explode).toBe(0);
 await expect(page.locator("#hero img,.first-frame img")).toHaveCount(0);
 await expect(page.locator("#about img[src*='portrait']")).toHaveCount(1);
 await page.reload();await expect(page.locator(".first-frame")).toHaveAttribute("data-stage",/cut|rhythm/);await finish(page);
});
test("skip, escape, replay and repeated playback restore focus, scrolling and a single canvas",async({page})=>{
 await page.goto("/");await page.getByRole("button",{name:"Skip intro",exact:true}).click();await finish(page);await page.waitForTimeout(350);await expect(page.locator(".first-frame")).toHaveCount(0);await expect(page.locator(".creator-name")).toBeFocused();
 await expect(page.locator(".actor-stage")).toHaveAttribute("data-ready","true");
 for(let i=0;i<3;i++){await page.locator(".hero-playback").getByRole("button",{name:/Replay intro/}).click();await expect(page.locator(".first-frame")).toBeVisible();if(i%2)await page.keyboard.press("Escape");else await page.getByRole("button",{name:"Skip intro",exact:true}).click();await finish(page);await expect(page.locator("[inert]")).toHaveCount(0);}
 await expect(page.locator("canvas")).toHaveCount(1);
});
test("continuous forward and reverse camera transforms, disassembly, process and reassembly",async({page})=>{
 await page.goto("/");await finish(page);const hero=await pose(page);
 await page.mouse.move(1400,450);await page.waitForTimeout(250);expect(Math.abs((await pose(page)).rotation[1]-hero.rotation[1])).toBeGreaterThan(.02);await page.mouse.move(720,450);
 await jump(page,"hero",400);const focus=await pose(page);expect(focus.act).toBe("focus");expect(focus.rotation[1]).not.toBe(hero.rotation[1]);expect(focus.position[0]).not.toBe(hero.position[0]);
 await jump(page,"craft");const a=await pose(page);await jump(page,"craft",420);const b=await pose(page);expect(a.act).toBe("craft");expect(b.explode).toBeGreaterThan(a.explode+.2);expect(b.frontGlass).toBeGreaterThan(a.frontGlass);expect(b.panelLeft).toBeLessThan(a.panelLeft);expect(b.scale).toBeGreaterThan(0);
 await jump(page,"craft");const reverse=await pose(page);expect(Math.abs(reverse.explode-a.explode)).toBeLessThan(.02);
 await jump(page,"zuno");expect((await pose(page)).act).toBe("process");await jump(page,"work");expect((await pose(page)).act).toBe("capture");
 await jump(page,"contact",200);const closing=await pose(page);expect(closing.act).toBe("contact");expect(closing.explode).toBeLessThan(.1);
 await jump(page,"hero");await expect.poll(async()=>(await pose(page)).act).toBe("hero");
 await expect(page.locator("#lens-bridge,.lens-shift")).toHaveCount(0);
 await expect(page.locator("#contact img,footer img")).toHaveCount(0);
});
test("OS reduced motion keeps the 3D camera, explicit Full Motion plays the full sequence and persists",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});await page.goto("/");await finish(page);
 await expect(page.locator("html")).toHaveAttribute("data-motion","reduced");await expect(page.locator(".actor-stage")).toHaveAttribute("data-ready","true");await expect.poll(async()=>(await pose(page)).triangles).toBeGreaterThanOrEqual(115573);expect((await pose(page)).triangles).toBeLessThan(116000);await expect(page.locator(".actor-stage")).toHaveCSS("opacity","1");
 await page.locator(".hero-playback").getByRole("button",{name:/Motion preference: reduced/}).click();await expect(page.locator("html")).toHaveAttribute("data-intro","full");await expect(page.locator(".first-frame")).toHaveAttribute("data-stage",/cut|rhythm/);await finish(page);
 await page.reload();await expect(page.locator("html")).toHaveAttribute("data-intro","full");await page.getByRole("button",{name:"Skip intro",exact:true}).click();await finish(page);
 await page.locator(".hero-playback").getByRole("button",{name:/Motion preference: full/}).click();await page.reload();await expect(page.locator("html")).toHaveAttribute("data-motion","reduced");await finish(page);
});
test("six real agency brands, process controls, preserved routes, articles and actual CV actions",async({page,request})=>{
 await page.goto("/");await finish(page);
 await expect(page.locator(".brand-record")).toHaveCount(6);
 for(const brand of ["BMC India","Orion Motors","Moto Madness","AGV","Reise Moto","Dainese India"]){await page.locator(".brand-record").filter({has:page.getByRole("heading",{name:brand,exact:true})}).locator("summary").click();await expect(page.locator(".brand-record[open] h4")).toHaveText(brand);}
 expect(await page.evaluate(()=>document.body.innerText)).not.toMatch(/cma\s*shyam\s*sund[ea]?r/i);
 await page.getByRole("navigation",{name:"Main",exact:true}).getByRole("link",{name:"ZUNO",exact:true}).click();await expect(page).toHaveURL(/#zuno/);await page.locator(".zuno-step").nth(2).click();await expect(page.locator(".zuno-step").nth(2)).toHaveAttribute("data-active","true");
 await expect(page.locator('#contact a[href="mailto:hrithiksyam2004@gmail.com"]')).toHaveCount(1);
 await expect(page.locator('#contact a[href="https://www.instagram.com/hrithik_syam/"]')).toHaveCount(1);
 await expect(page.locator('#contact a[href="https://www.linkedin.com/in/hrithik-syam-b3547627b/"]')).toHaveCount(1);
 const cv=await request.get("/documents/hrithik-syam-cv.pdf");expect(cv.ok()).toBeTruthy();expect((await cv.body()).subarray(0,4).toString()).toBe("%PDF");
 const pop=page.waitForEvent("popup");await page.locator("#contact").getByRole("link",{name:/View CV/}).click();const pdf=await pop;expect(pdf.url()).toContain("/documents/hrithik-syam-cv.pdf");await pdf.close();
 const dl=page.waitForEvent("download");await page.locator("#contact").getByRole("link",{name:/Download CV/}).click();const download=await dl;expect(download.suggestedFilename()).toBe("Hrithik-Syam-CV.pdf");expect(await download.failure()).toBeNull();
 expect(await page.locator(".article-row h3 a").evaluateAll(es=>es.map(e=>(e as HTMLAnchorElement).href))).toEqual(["https://punemirror.com/automobile/ferrari-hc25-one-off-f8-spider-special-project/","https://punemirror.com/news/honda-cb1000-hornet-sp-recall-india-fuel-hose-engine-oil-issue/"]);
 const routes=await page.locator('a[href^="/work/"]').evaluateAll(es=>[...new Set(es.map(e=>e.getAttribute("href")!))]);expect(routes).toHaveLength(4);
 for(const route of routes){await page.goto(route);await expect(page.locator(".study-page h1")).toBeVisible();await expect(page.locator(".first-frame")).toHaveCount(0);}
 await page.getByRole("link",{name:/Return to portfolio/}).click();await page.waitForTimeout(700);await expect(page.locator(".first-frame")).toHaveCount(0);
});
for(const width of [320,375,390,430,768,1366,1920])test(`camera-led responsive layout at ${width}px`,async({page})=>{
 await page.setViewportSize({width,height:width>=1366?900:width===768?1024:844});await page.goto("/");await finish(page);await expect.poll(async()=>(await pose(page)).triangles).toBe(115573);
 const camera=await page.locator("#hero-camera-dock").boundingBox();expect(camera!.width).toBeGreaterThan(width*.4);
 await expect(page.locator("#hero img")).toHaveCount(0);
 for(const id of ["hero","about","craft","zuno","work","published","capabilities","contact"]){await jump(page,id);expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),id).toBeLessThanOrEqual(1);}
 await jump(page,"about");const face=await page.locator(".about-portrait img").evaluate(image=>{const im=image as HTMLImageElement,r=im.getBoundingClientRect(),w=im.naturalWidth*Math.min(r.width/im.naturalWidth,r.height/im.naturalHeight),x=r.left+(r.width-w)/2;return {left:x+w*.29,right:x+w*.68};});expect(face.left).toBeGreaterThanOrEqual(0);expect(face.right).toBeLessThanOrEqual(width);
 if(width<768){await page.locator(".mobile summary").click();await page.getByRole("navigation",{name:"Mobile",exact:true}).getByRole("link",{name:"About",exact:true}).click();await expect(page.locator(".mobile")).not.toHaveAttribute("open","");}
});
test("normal production runtime has no errors or failed local requests",async({page})=>{
 const errors:string[]=[],failures:string[]=[];page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});page.on("response",r=>{if(r.url().startsWith("http://localhost:3001")&&r.status()>=400)failures.push(r.url());});
 await page.goto("/");await finish(page);for(const id of ["about","craft","zuno","work","published","capabilities","contact"]){await jump(page,id);await page.waitForTimeout(250);}expect(errors).toEqual([]);expect(failures).toEqual([]);
});

test("fresh hash entry plays at the top; history restoration does not replay or lock navigation",async({page})=>{
 await page.goto("/#about");await expect(page.locator(".first-frame")).toBeVisible();await finish(page);await expect(page.locator(".creator-name")).toBeInViewport();expect(await page.evaluate(()=>scrollY)).toBeLessThan(5);
 await page.locator('a[href="/work/meta-clutch"]').click();await expect(page.locator(".study-page h1")).toBeVisible();await page.goBack();await page.waitForTimeout(700);await expect(page.locator(".first-frame")).toHaveCount(0);await expect(page.locator("[inert]")).toHaveCount(0);
 await page.goForward();await expect(page.locator(".study-page h1")).toBeVisible();await page.getByRole("link",{name:/Return to portfolio/}).click();await page.waitForTimeout(600);await expect(page.locator(".first-frame")).toHaveCount(0);
});
