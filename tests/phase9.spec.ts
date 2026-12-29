import { test, expect, type Page } from "@playwright/test";

const finishIntro = async (p: Page) => {
  await expect(p.locator(".first-frame")).toHaveCount(0, { timeout: 18000 });
};

const jump = async (p: Page, id: string, offset = 0) => {
  await p.evaluate(
    ({ id, offset }) => {
      const el = document.getElementById(id)!;
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 80 + offset, behavior: "instant" });
    },
    { id, offset }
  );
  await p.waitForTimeout(280);
};

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
});

test("canvas never swallows clicks & all 5 Creative Language accordions expand/collapse with real mouse & keyboard", async ({ page }) => {
  await page.goto("/");
  await finishIntro(page);
  await jump(page, "capabilities");

  const buttons = page.locator(".practice-trigger");
  await expect(buttons).toHaveCount(5);

  for (let i = 0; i < 5; i++) {
    const btn = buttons.nth(i);
    await btn.scrollIntoViewIfNeeded();
    // Verify the actual topmost hit-tested element is NOT <canvas>
    const hitTag = await btn.evaluate(el => {
      const r = el.getBoundingClientRect();
      return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.tagName;
    });
    expect(hitTag).not.toBe("CANVAS");

    const panelId = await btn.getAttribute("aria-controls");
    expect(panelId).toBeTruthy();

    await expect(btn).toHaveAttribute("aria-expanded", "false");
    await btn.click();
    await expect(btn).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(`#${panelId}`)).toHaveAttribute("aria-hidden", "false");
    await expect(page.locator(`#${panelId} .practice-skill-list li`).first()).toBeVisible();

    // Collapse back cleanly
    await btn.click();
    await expect(btn).toHaveAttribute("aria-expanded", "false");
  }

  // Keyboard toggle check on first accordion
  await buttons.first().focus();
  await page.keyboard.press("Enter");
  await expect(buttons.first()).toHaveAttribute("aria-expanded", "true");
});

test("zero public development notes & Published Work link present in navigation", async ({ page }) => {
  await page.goto("/");
  await finishIntro(page);

  const text = await page.evaluate(() => document.body.innerText);
  expect(text).not.toMatch(/previously listed/i);
  expect(text).not.toMatch(/\(per CV\)/i);
  expect(text).not.toMatch(/Listed on supplied CV/i);
  expect(text).not.toMatch(/not claimed/i);

  const navPublished = page.getByRole("navigation", { name: "Main", exact: true }).getByRole("link", { name: /Published/i });
  await expect(navPublished).toBeVisible();
  await navPublished.click();
  await expect(page).toHaveURL(/#published/);
});

test("Final Exposure has Copy email feedback, all links, and zero portrait in Contact or Footer", async ({ page }) => {
  await page.goto("/");
  await finishIntro(page);
  await jump(page, "contact");

  await expect(page.locator("#contact img, footer img")).toHaveCount(0);
  await expect(page.locator('#contact a[href="mailto:hrithiksyam2004@gmail.com"]')).toHaveCount(1);
  await expect(page.locator('#contact a[href="https://www.instagram.com/hrithik_syam/"]')).toHaveCount(1);
  await expect(page.locator('#contact a[href="https://www.linkedin.com/in/hrithik-syam-b3547627b/"]')).toHaveCount(1);
  await expect(page.locator("#contact .dc-copy-btn")).toBeVisible();
  await expect(page.locator("footer .footer-signature")).toContainText("FRAME BY FRAME");
});

test("camera transitions smoothly through About with zero stuck opacity & preserves homepage camera", async ({ page }) => {
  await page.goto("/");
  await finishIntro(page);
  await page.waitForTimeout(300);

  const heroPose = JSON.parse((await page.locator(".actor-stage").getAttribute("data-pose")) || "{}");
  expect(heroPose.act).toBe("hero");
  expect(heroPose.triangles).toBe(115573);
  expect(heroPose.calls).toBe(59);
  expect(heroPose.explode).toBe(0);

  // Sample opacity across Hero -> About boundary
  await jump(page, "about", 250);
  const aboutOpacity = await page.locator(".actor-stage").evaluate(el => Number(getComputedStyle(el).opacity));
  expect(aboutOpacity).toBe(0);

  // Rapid reverse back to hero — camera settles cleanly with zero stuck opacity
  await jump(page, "hero");
  await expect.poll(async () => {
    const p = JSON.parse((await page.locator(".actor-stage").getAttribute("data-pose")) || "{}");
    return p.act;
  }).toBe("hero");
  await expect.poll(async () => page.locator(".actor-stage").evaluate(el => Number(getComputedStyle(el).opacity))).toBeGreaterThan(0.9);
});

for (const width of [320, 375, 390, 430, 768, 1024]) {
  test(`mobile/tablet Phase 9 layout & zero overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width >= 768 ? 1024 : 844 });
    await page.goto("/");
    await finishIntro(page);
    for (const id of ["hero", "about", "craft", "zuno", "work", "published", "capabilities", "contact"]) {
      await jump(page, id);
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(ov, `${width}px ${id}`).toBeLessThanOrEqual(1);
    }
  });
}
