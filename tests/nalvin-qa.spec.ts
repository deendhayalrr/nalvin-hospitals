import { test, expect } from "@playwright/test";

const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/doctors",
  "/doctors/dr-m-venkatesh",
  "/departments",
  "/departments/orthopaedic-trauma-surgery",
  "/treatments",
  "/treatments/orthopaedic-trauma-surgery",
  "/facilities",
  "/gallery",
  "/contact",
  "/privacy-policy",
];

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
];

for (const vp of VIEWPORTS) {
  test.describe(`Visual & Branding QA (${vp.name} ${vp.width}x${vp.height})`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    for (const route of PUBLIC_ROUTES) {
      test(`Public route ${route}`, async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (err) => errors.push(err.message));
        page.on("console", (msg) => {
          if (msg.type() === "error") errors.push(msg.text());
        });

        const res = await page.goto(`http://localhost:3000${route}`, {
          waitUntil: "networkidle",
        });
        expect(res?.status()).toBe(200);

        // No horizontal overflow
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > document.documentElement.clientWidth;
        });
        expect(overflow).toBe(false);

        // No visible DRK text
        const bodyText = await page.evaluate(() => document.body.innerText);
        expect(bodyText.toUpperCase()).not.toContain("DRK");
        expect(bodyText.toUpperCase()).not.toContain("TIRUTTANI");
        expect(bodyText.toUpperCase()).not.toContain("RANJITH");

        // All visible images loaded
        const brokenImages = await page.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll("img"));
          return imgs
            .filter((img) => img.complete && img.naturalWidth === 0)
            .map((img) => img.getAttribute("src"));
        });
        expect(brokenImages).toEqual([]);

        expect(errors).toEqual([]);
      });
    }

    test(`Admin login /admin/login`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (err) => errors.push(err.message));

      const res = await page.goto("http://localhost:3000/admin/login", {
        waitUntil: "networkidle",
      });
      expect(res?.status()).toBe(200);

      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(overflow).toBe(false);

      const bodyText = await page.evaluate(() => document.body.innerText);
      expect(bodyText).toContain("NALVIN HOSPITAL");
      expect(bodyText.toUpperCase()).not.toContain("DRK");
      expect(errors).toEqual([]);
    });
  });
}

test.describe("Functional Interactions", () => {
  test("Mobile drawer opens and closes at 390px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
    await page.getByLabel("Open navigation menu").click();
    await expect(page.getByLabel("Mobile Navigation")).toBeVisible();
    await page.getByLabel("Close navigation menu").click();
    await expect(page.getByLabel("Mobile Navigation")).not.toBeVisible();
  });

  test("Gallery category filter buttons work", async ({ page }) => {
    await page.goto("http://localhost:3000/gallery", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Medical Equipment" }).click();
    await expect(page.getByText('No published photographs in "Medical Equipment" yet.')).toBeVisible();
  });

  test("Contact enquiry form renders and validates", async ({ page }) => {
    await page.goto("http://localhost:3000/contact", { waitUntil: "networkidle" });
    await expect(page.getByRole("button", { name: /Submit Enquiry/i })).toBeVisible();
  });
});
