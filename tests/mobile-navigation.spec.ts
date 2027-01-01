import { test, expect, Page } from "@playwright/test";

const BASE_URL = "http://localhost:3000";

async function measureOverlayGeometry(page: Page) {
  return page.evaluate(() => {
    const dialog = document.getElementById("mobile-navigation-drawer");
    if (!dialog) return null;
    const rect = dialog.getBoundingClientRect();
    const style = window.getComputedStyle(dialog);
    return {
      position: style.position,
      zIndex: style.zIndex,
      top: Math.round(rect.top),
      left: Math.round(rect.left),
      right: Math.round(rect.right),
      bottom: Math.round(rect.bottom),
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    };
  });
}

test.describe("Mobile Hamburger Navigation (Every Scroll Position & Viewport)", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("Test 1: Menu opens at top (scrollY = 0) with full viewport coverage and accessible controls", async ({ page }) => {
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    const openBtn = page.getByRole("button", { name: "Open navigation menu" });
    await expect(openBtn).toHaveAttribute("aria-expanded", "false");
    await expect(openBtn).toHaveAttribute("aria-controls", "mobile-navigation-drawer");

    await openBtn.tap();
    const dialog = page.getByRole("dialog", { name: "Mobile Navigation" });
    await expect(dialog).toBeVisible();
    await expect(openBtn).toHaveAttribute("aria-expanded", "true");
    await page.waitForTimeout(320);

    const geom = await measureOverlayGeometry(page);
    expect(geom).not.toBeNull();
    expect(geom!.position).toBe("fixed");
    expect(Number(geom!.zIndex)).toBeGreaterThanOrEqual(9999);
    expect(geom!.top).toBe(0);
    expect(geom!.left).toBe(0);
    expect(Math.abs(geom!.width - geom!.viewportWidth)).toBeLessThanOrEqual(1);
    expect(Math.abs(geom!.height - geom!.viewportHeight)).toBeLessThanOrEqual(1);

    await expect(page.getByRole("button", { name: "Close navigation menu" })).toBeVisible();
    for (const label of ["Home", "About", "Departments", "Treatments", "Gallery", "Contact"]) {
      await expect(dialog.locator("nav a", { hasText: label })).toBeVisible();
    }
  });

  test("Test 2 & 3: Menu opens cleanly after scrolling 300px and 800px without jumping", async ({ page }) => {
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

    for (const scrollTarget of [300, 800]) {
      await page.evaluate((y) => window.scrollTo(0, y), scrollTarget);
      await page.waitForTimeout(200);
      const beforeScrollY = await page.evaluate(() => window.scrollY);
      expect(beforeScrollY).toBeGreaterThanOrEqual(scrollTarget - 20);

      await page.getByRole("button", { name: "Open navigation menu" }).tap();
      await page.waitForTimeout(320);

      const geom = await measureOverlayGeometry(page);
      expect(geom).not.toBeNull();
      expect(geom!.top).toBe(0);
      expect(geom!.left).toBe(0);
      expect(Math.abs(geom!.height - geom!.viewportHeight)).toBeLessThanOrEqual(1);

      const duringScrollY = await page.evaluate(() => window.scrollY);
      expect(Math.abs(duringScrollY - beforeScrollY)).toBeLessThanOrEqual(5);

      await page.getByRole("button", { name: "Close navigation menu" }).tap();
      await page.waitForTimeout(320);
    }
  });

  test("Test 4: Menu opens near the bottom of the page without clipping", async ({ page }) => {
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight - window.innerHeight - 100));
    await page.waitForTimeout(250);

    await page.getByRole("button", { name: "Open navigation menu" }).tap();
    await page.waitForTimeout(320);

    const geom = await measureOverlayGeometry(page);
    expect(geom).not.toBeNull();
    expect(geom!.top).toBe(0);
    expect(Math.abs(geom!.height - geom!.viewportHeight)).toBeLessThanOrEqual(1);
    await expect(page.getByRole("button", { name: "Close navigation menu" })).toBeVisible();
  });

  test("Test 5 & 6: Background scroll is locked when open and scroll position is restored on close / Escape", async ({ page }) => {
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    await page.evaluate(() => window.scrollTo(0, 650));
    await page.waitForTimeout(200);
    const savedY = await page.evaluate(() => window.scrollY);

    await page.getByRole("button", { name: "Open navigation menu" }).tap();
    await page.waitForTimeout(320);

    const lockState = await page.evaluate(() => ({
      bodyOverflow: document.body.style.overflow,
      htmlOverflow: document.documentElement.style.overflow,
    }));
    expect(lockState.bodyOverflow).toBe("hidden");
    expect(lockState.htmlOverflow).toBe("hidden");

    // Close with Escape
    await page.keyboard.press("Escape");
    await page.waitForTimeout(320);
    await expect(page.getByRole("dialog", { name: "Mobile Navigation" })).toHaveCount(0);

    const restoredState = await page.evaluate(() => ({
      scrollY: window.scrollY,
      bodyOverflow: document.body.style.overflow,
      htmlOverflow: document.documentElement.style.overflow,
    }));
    expect(Math.abs(restoredState.scrollY - savedY)).toBeLessThanOrEqual(5);
    expect(restoredState.bodyOverflow).toBe("");
    expect(restoredState.htmlOverflow).toBe("");
  });

  test("Test 7: Clicking navigation links navigates to every page and closes menu automatically", async ({ page }) => {
    const routes = [
      { label: "About", path: "/about" },
      { label: "Departments", path: "/departments" },
      { label: "Treatments", path: "/treatments" },
      { label: "Gallery", path: "/gallery" },
      { label: "Contact", path: "/contact" },
      { label: "Home", path: "/" },
    ];

    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

    for (const r of routes) {
      await page.getByRole("button", { name: "Open navigation menu" }).tap();
      const dialog = page.getByRole("dialog", { name: "Mobile Navigation" });
      await expect(dialog).toBeVisible();
      await dialog.locator("nav a", { hasText: r.label }).tap();
      await page.waitForURL(`${BASE_URL}${r.path}`, { timeout: 8000 });
      await page.waitForTimeout(300);
      await expect(page.getByRole("dialog", { name: "Mobile Navigation" })).toHaveCount(0);
    }
  });

  test("Test 8 & 9: Repeated open/close and browser refresh produce no duplicates or console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

    for (let i = 0; i < 4; i++) {
      await page.getByRole("button", { name: "Open navigation menu" }).tap();
      await page.waitForTimeout(320);
      await expect(page.locator("#mobile-navigation-drawer")).toHaveCount(1);
      await page.getByRole("button", { name: "Close navigation menu" }).tap();
      await page.waitForTimeout(320);
      await expect(page.locator("#mobile-navigation-drawer")).toHaveCount(0);
    }

    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeVisible();
    await expect(page.locator("#mobile-navigation-drawer")).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  for (const vp of [
    { width: 320, height: 568 },
    { width: 360, height: 780 },
    { width: 375, height: 812 },
    { width: 390, height: 844 },
    { width: 414, height: 896 },
    { width: 430, height: 932 },
  ]) {
    test(`Test 10: Full-screen coverage at ${vp.width}x${vp.height} when scrolled`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
      await page.evaluate(() => window.scrollTo(0, 450));
      await page.waitForTimeout(200);

      await page.getByRole("button", { name: "Open navigation menu" }).tap();
      await page.waitForTimeout(320);

      const geom = await measureOverlayGeometry(page);
      expect(geom).not.toBeNull();
      expect(geom!.top).toBe(0);
      expect(geom!.left).toBe(0);
      expect(Math.abs(geom!.width - vp.width)).toBeLessThanOrEqual(1);
      expect(Math.abs(geom!.height - vp.height)).toBeLessThanOrEqual(1);
    });
  }
});
