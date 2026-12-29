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
      role: document.querySelector(".p10-sig-role")?.textContent?.trim(),
    };
  });

  expect(metrics.dx).toBeLessThan(8);
  expect(metrics.dy).toBeLessThan(12);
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
