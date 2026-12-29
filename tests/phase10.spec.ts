import { test, expect } from "@playwright/test";

test("Phase 10 intro has pure typography, exact optical center, zero camera/HUD, and seamless shutter reveal", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const intro = page.locator(".first-frame");
  await expect(intro).toBeVisible();
  // Verify NO camera, NO portrait, NO SVG rings inside the intro
  await expect(intro.locator("img, canvas, svg")).toHaveCount(0);
  // Verify homepage title/header do NOT bleed over the intro once intro state mounts
  await expect(page.locator("html")).toHaveAttribute("data-intro", "full");
  const zCheck = await page.evaluate(() => ({
    introZ: Number(getComputedStyle(document.querySelector(".p10-intro")!).zIndex),
    headerVis: getComputedStyle(document.querySelector(".frame-header")!).visibility,
    creatorVis: getComputedStyle(document.querySelector(".creator-name")!).visibility,
  }));
  expect(zCheck.introZ).toBeGreaterThanOrEqual(240);
  expect(zCheck.headerVis).toBe("hidden");
  expect(zCheck.creatorVis).toBe("hidden");

  // Reach signature stage and confirm optical centering
  await expect(intro).toHaveAttribute("data-stage", "signature", { timeout: 6000 });
  await page.waitForTimeout(350);

  const metrics = await page.evaluate(() => {
    const sig = document.querySelector(".p10-signature")!.getBoundingClientRect();
    const cx = sig.left + sig.width / 2;
    const cy = sig.top + sig.height / 2;
    const first = getComputedStyle(document.querySelector(".p10-name-first")!).color;
    const last = getComputedStyle(document.querySelector(".p10-name-last")!).color;
    return {
      dx: Math.abs(cx - window.innerWidth / 2),
      dy: Math.abs(cy - window.innerHeight / 2),
      firstColor: first,
      lastColor: last,
      cutsVis: getComputedStyle(document.querySelector(".p10-cuts")!).visibility,
      cut3Vis: getComputedStyle(document.querySelector(".p10-cut-3")!).visibility,
      role: document.querySelector(".p10-sig-role")?.textContent?.trim(),
    };
  });

  expect(metrics.dx).toBeLessThan(8);
  expect(metrics.dy).toBeLessThan(12);
  expect(metrics.cutsVis).toBe("hidden");
  expect(metrics.cut3Vis).toBe("hidden");
  expect(metrics.firstColor).toBe("rgb(241, 238, 229)"); // warm ivory
  expect(metrics.lastColor).toBe("rgb(232, 165, 75)");   // warm amber
  expect(metrics.role).toBe("Creative Strategy / Media / Storytelling");

  // Confirm clean completion onto settled homepage camera
  await expect(intro).toHaveCount(0, { timeout: 6000 });
  const heroPose = JSON.parse((await page.locator(".actor-stage").getAttribute("data-pose")) || "{}");
  expect(heroPose.act).toBe("hero");
  expect(heroPose.triangles).toBe(115573);
  expect(heroPose.calls).toBe(59);
  expect(heroPose.explode).toBe(0);
});

for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
  test(`Phase 10 intro centered with zero overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width >= 1366 ? 900 : width >= 768 ? 1024 : 844 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const intro = page.locator(".first-frame");
    await expect(intro).toBeVisible();
    await expect(intro).toHaveAttribute("data-stage", "signature", { timeout: 6000 });
    const ov = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(ov).toBeLessThanOrEqual(1);
    const dx = await page.evaluate(() => {
      const sig = document.querySelector(".p10-signature")!.getBoundingClientRect();
      return Math.abs(sig.left + sig.width / 2 - window.innerWidth / 2);
    });
    expect(dx).toBeLessThan(10);
    await page.getByRole("button", { name: "Skip intro", exact: true }).click();
    await expect(intro).toHaveCount(0);
  });
}

test("Phase 10.1 removes CMA Shyam Sunder completely across desktop, mobile, accordions, and case study", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByRole("button", { name: "Skip intro", exact: true }).click();
  await expect(page.locator(".first-frame")).toHaveCount(0);

  const records = page.locator(".brand-record");
  await expect(records).toHaveCount(6);
  const labels = await records.locator("summary small").allTextContents();
  expect(labels).toEqual(["01", "02", "03", "04", "05", "06"]);

  for (let i = 0; i < 6; i++) {
    await records.nth(i).locator("summary").click();
    await expect(records.nth(i)).toHaveAttribute("open", "");
  }
  const homeText = await page.evaluate(() => document.body.innerText);
  expect(homeText).not.toMatch(/cma\s*shyam\s*sund[ea]?r|promotional advertising creatives|digital banners|campaign material/i);

  await page.goto("/work/meta-clutch");
  await expect(page.locator(".study-page h1")).toHaveText("Meta Clutch");
  const metaText = await page.evaluate(() => document.body.innerText);
  expect(metaText).not.toMatch(/cma\s*shyam\s*sund[ea]?r|promotional advertising creatives|digital banners|campaign material/i);
  await expect(page.locator(".study-page h3")).toHaveCount(6);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Skip intro", exact: true }).click();
  await expect(page.locator(".first-frame")).toHaveCount(0);
  await expect(page.locator(".brand-record")).toHaveCount(6);
  expect(await page.evaluate(() => document.body.innerText)).not.toMatch(/cma\s*shyam\s*sund[ea]?r/i);
});

for (const [label, width, height] of [
  ["1280x720", 1280, 720],
  ["1366x768", 1366, 768],
  ["1440x900", 1440, 900],
  ["1920x1080", 1920, 1080],
  ["2560x1440", 2560, 1440],
  ["390x844", 390, 844],
  ["430x932", 430, 932],
] as const) {
  test(`Phase 11 reduced-motion intro is centered with no olive cut strip at ${label}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const intro = page.locator(".first-frame");
    await expect(intro).toHaveAttribute("data-stage", "reduced");
    const m = await page.evaluate(() => {
      const title = document.querySelector(".p10-reduced-title")!.getBoundingClientRect();
      const cutsDisplay = getComputedStyle(document.querySelector(".p10-cuts")!).display;
      const sigDisplay = getComputedStyle(document.querySelector(".p10-signature")!).display;
      return {
        dx: Math.abs(title.left + title.width / 2 - innerWidth / 2),
        dy: Math.abs(title.top + title.height / 2 - innerHeight / 2),
        top: title.top,
        bottom: title.bottom,
        vh: innerHeight,
        cutsDisplay,
        sigDisplay,
      };
    });
    expect(m.cutsDisplay).toBe("none");
    expect(m.sigDisplay).toBe("none");
    expect(m.dx).toBeLessThan(8);
    expect(m.dy).toBeLessThan(8);
    expect(m.top).toBeGreaterThan(0);
    expect(m.bottom).toBeLessThan(m.vh);
    await expect(intro).toHaveCount(0, { timeout: 4000 });
  });
}

test("Phase 11.1 removes Dainese output stats and Shot in Reality completely (404 route, numbered 01-02)", async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByRole("button", { name: "Skip intro", exact: true }).click();
  await expect(page.locator(".first-frame")).toHaveCount(0);

  // Dainese India keeps heading, accordion toggle, and 4 descriptions with zero output stats
  const dainese = page.locator(".brand-record").filter({ has: page.getByRole("heading", { name: "Dainese India", exact: true }) });
  await expect(dainese).toHaveAttribute("open", "");
  await expect(dainese.locator(".brand-contribution li")).toHaveCount(4);
  await expect(dainese.locator(".archive-output")).toHaveCount(0);
  await dainese.locator("summary").click();
  await expect(dainese).not.toHaveAttribute("open", "");
  await dainese.locator("summary").click();
  await expect(dainese).toHaveAttribute("open", "");

  const homeText = await page.evaluate(() => document.body.innerText);
  expect(homeText).not.toMatch(/selected project output|10 reels|25 posts|30 stories|production output, not reach|shot\s*in\s*reality|cma\s*shyam\s*sund[ea]?r/i);

  // Explore Work numbers remaining projects 01 and 02
  const projNums = await page.locator("#work .project-number").allTextContents();
  expect(projNums).toEqual(["01", "02"]);
  const projTitles = await page.locator("#work .project-row h3 a").allTextContents();
  expect(projTitles.map(t => t.trim())).toEqual(["Automotive Creative Explorations", "Academic Media Productions"]);

  // Removed route returns 404
  const sirRes = await request.get("/work/shot-in-reality");
  expect(sirRes.status()).toBe(404);

  // Meta Clutch case study also free of Dainese stats & Shot in Reality
  await page.goto("/work/meta-clutch");
  const metaText = await page.evaluate(() => document.body.innerText);
  expect(metaText).not.toMatch(/selected project output|10 reels|25 posts|30 stories|shot\s*in\s*reality|cma\s*shyam\s*sund[ea]?r/i);

  // Mobile verification
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Skip intro", exact: true }).click();
  await expect(page.locator(".first-frame")).toHaveCount(0);
  const mobileText = await page.evaluate(() => document.body.innerText);
  expect(mobileText).not.toMatch(/selected project output|10 reels|25 posts|30 stories|shot\s*in\s*reality|cma\s*shyam\s*sund[ea]?r/i);
});
