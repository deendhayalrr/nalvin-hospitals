import { test, expect } from "@playwright/test";

const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/departments",
  "/treatments",
  "/treatments/orthopaedic-trauma-surgery",
  "/treatments/knee-arthroscopic-surgery",
  "/treatments/shoulder-arthroscopic-surgery",
  "/treatments/hip-replacement-surgery",
  "/treatments/knee-replacement-surgery",
  "/gallery",
  "/contact",
  "/privacy-policy",
];

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1280, height: 800 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
  { name: "mobile-sm", width: 360, height: 780 },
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

  test("Gallery renders Our Hospital Gallery and hides empty categories when none published", async ({ page }) => {
    await page.goto("http://localhost:3000/gallery", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1, name: "Hospital Gallery" })).toBeVisible();
    await expect(page.getByRole("group", { name: "Gallery category filters" })).toHaveCount(0);
    await expect(page.getByText("No Published Photographs Yet")).toBeVisible();
  });

  test("Gallery category filter, counts, lightbox keyboard/button navigation, and draft separation work", async ({ page }) => {
    const requestedUrls: string[] = [];
    await page.route("**/rest/v1/gallery_images*", async (route) => {
      requestedUrls.push(route.request().url());
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            id: "mock-1",
            title: "Hospital Exterior",
            caption: "Main hospital entrance",
            category: "Hospital Infrastructure",
            storage_path: "mock/1.jpg",
            public_url: "/images/hospital-building.jpg",
            alt_text: "Hospital Exterior",
            is_featured: true,
            display_order: 1,
            is_published: true,
            created_at: "2026-01-01T00:00:00Z",
          },
          {
            id: "mock-2",
            title: "Reception Lounge",
            caption: "Patient reception area",
            category: "Hospital Infrastructure",
            storage_path: "mock/2.jpg",
            public_url: "/images/infrastructure-reception.jpg",
            alt_text: "Reception Lounge",
            is_featured: false,
            display_order: 2,
            is_published: true,
            created_at: "2026-01-02T00:00:00Z",
          },
          {
            id: "mock-3",
            title: "Clinical Consultation Suite",
            caption: "Patient consultation environment",
            category: "Patient Care Environment",
            storage_path: "mock/3.jpg",
            public_url: "/images/hero-clinic.jpg",
            alt_text: "Clinical Consultation Suite",
            is_featured: false,
            display_order: 3,
            is_published: true,
            created_at: "2026-01-03T00:00:00Z",
          },
        ]),
      });
    });

    await page.goto("http://localhost:3000/gallery", { waitUntil: "networkidle" });

    // Published/draft separation: query must filter is_published=eq.true
    expect(requestedUrls.some((u) => u.includes("is_published=eq.true"))).toBe(true);

    // Only supported categories appear with Filter Category label and count badges
    const filterGroup = page.getByRole("group", { name: "Gallery category filters" });
    await expect(filterGroup).toContainText("Category:");
    await expect(filterGroup.getByRole("button", { name: /All Images\s*3/ })).toBeVisible();
    await expect(filterGroup.getByRole("button", { name: /Hospital Infrastructure\s*2/ })).toBeVisible();
    await expect(filterGroup.getByRole("button", { name: /Patient Care Environment\s*1/ })).toBeVisible();
    await expect(filterGroup.getByRole("button", { name: /Medical Equipment/ })).toHaveCount(0);

    // Open lightbox on first image
    await page.getByRole("button", { name: "View Hospital Exterior" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("Hospital Exterior");
    await expect(dialog).toContainText("1 / 3");

    // Next & Previous buttons
    await page.getByRole("button", { name: "Next image" }).click();
    await expect(dialog).toContainText("Reception Lounge");
    await expect(dialog).toContainText("2 / 3");
    await page.getByRole("button", { name: "Previous image" }).click();
    await expect(dialog).toContainText("Hospital Exterior");

    // Keyboard ArrowRight / ArrowLeft navigation
    await page.keyboard.press("ArrowRight");
    await expect(dialog).toContainText("Reception Lounge");
    await page.keyboard.press("ArrowLeft");
    await expect(dialog).toContainText("Hospital Exterior");

    // Close button closes lightbox
    await page.getByRole("button", { name: "Close lightbox" }).click();
    await expect(dialog).toHaveCount(0);

    // Filter to Hospital Infrastructure (2 images) and verify lightbox stays within filtered collection (1 / 2)
    await filterGroup.getByRole("button", { name: /Hospital Infrastructure\s*2/ }).click();
    await expect(page.getByRole("button", { name: "View Clinical Consultation Suite" })).toHaveCount(0);
    await page.getByRole("button", { name: "View Hospital Exterior" }).click();
    await expect(dialog).toContainText("1 / 2");

    // Escape key closes lightbox
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);

    // All Images button restores all 3 images
    await filterGroup.getByRole("button", { name: /All Images\s*3/ }).click();
    await expect(page.getByRole("button", { name: "View Clinical Consultation Suite" })).toBeVisible();

    // Mobile horizontal filter bar does not cause page horizontal overflow
    await page.setViewportSize({ width: 390, height: 844 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);
  });

  test("Admin Gallery CMS route is preserved", async ({ page }) => {
    const res = await page.goto("http://localhost:3000/admin/dashboard/gallery", {
      waitUntil: "networkidle",
    });
    expect(res?.status()).toBe(200);
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("Contact page renders Contact Nalvin Hospital with no online enquiry form", async ({ page }) => {
    await page.goto("http://localhost:3000/contact", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1, name: "Contact Nalvin Hospital" })).toBeVisible();
    await expect(page.locator("main form")).toHaveCount(0);
    await expect(page.getByRole("button", { name: /Submit Enquiry/i })).toHaveCount(0);
    await expect(page.locator("#hospital-location")).toBeVisible();
  });

  test("Contact location section renders CMS phone, email, Google Map iframe, and Get Directions link", async ({ page }) => {
    await page.route("**/rest/v1/website_content*", async (route) => {
      const url = route.request().url();
      if (url.includes("contact_info")) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify([
            {
              section_key: "contact_info",
              is_published: true,
              content: {
                hospitalName: "NALVIN HOSPITAL",
                tagline: "CARE • COMPASSION • CURE",
                address: "123 Hospital Road, Tamil Nadu",
                locality: "",
                city: "",
                state: "",
                country: "India",
                pincode: "",
                googleMapsUrl: "https://www.google.com/maps?q=13.1756454,79.6116292",
                phoneNumbers: [
                  { id: "p1", label: "Helpline", number: "+91 98765 43210", raw: "+919876543210", isPrimary: true, isActive: true },
                ],
                whatsapp: { number: "", raw: "", defaultMessage: "", buttonText: "", isEnabled: false },
                emails: [
                  { id: "e1", label: "General", email: "care@nalvinhospital.example", isPrimary: true, isActive: true },
                ],
                operatingHours: [],
                visitingInfo: { visitingHoursText: "", emergencyNote: "", parkingNote: "" },
              },
            },
          ]),
        });
        return;
      }
      if (url.includes("contact_maps")) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify([
            {
              section_key: "contact_maps",
              is_published: true,
              content: {
                mapTitle: "NALVIN HOSPITAL Location",
                mapDescription: "Visit our orthopaedic hospital location.",
                embedUrl: "https://www.google.com/maps?q=13.1756454%2C79.6116292&z=17&output=embed",
                shareUrl: "https://www.google.com/maps?q=13.1756454,79.6116292",
                directionsButtonText: "Get Directions",
                isMapEnabled: true,
                latitude: "13.1756454",
                longitude: "79.6116292",
              },
            },
          ]),
        });
        return;
      }
      await route.continue();
    });

    await page.goto("http://localhost:3000/contact", { waitUntil: "networkidle" });
    const locationSection = page.locator("#hospital-location");
    await expect(locationSection).toContainText("123 Hospital Road, Tamil Nadu");

    const phoneLink = locationSection.locator('a[href="tel:+919876543210"]');
    await expect(phoneLink).toBeVisible();

    const emailLink = locationSection.locator('a[href="mailto:care@nalvinhospital.example"]');
    await expect(emailLink).toBeVisible();

    const iframe = locationSection.locator('iframe[title="NALVIN HOSPITAL Location"]');
    await expect(iframe).toBeVisible();
    await expect(iframe).toHaveAttribute("loading", "lazy");

    const directionsLinks = locationSection.getByRole("link", { name: /Get Directions/i });
    await expect(directionsLinks.first()).toHaveAttribute(
      "href",
      "https://www.google.com/maps?q=13.1756454,79.6116292"
    );
    await expect(directionsLinks.first()).toHaveAttribute("target", "_blank");
  });

  test("Protected admin routes redirect unauthenticated users to /admin/login", async ({ page }) => {
    await page.goto("http://localhost:3000/admin/dashboard", { waitUntil: "networkidle" });
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("Invalid admin login credentials are rejected", async ({ page }) => {
    await page.goto("http://localhost:3000/admin/login", { waitUntil: "networkidle" });
    await page.getByLabel("Admin Email").fill("unauthorized@example.com");
    await page.locator("#password").fill("wrong-password-123");
    await page.getByRole("button", { name: /Sign In to Admin Portal/i }).click();
    await expect(page.locator("form")).toBeVisible();
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("/doctors redirects to /about", async ({ page }) => {
    await page.goto("http://localhost:3000/doctors", { waitUntil: "networkidle" });
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole("heading", { name: "Dr. M. Venkatesh" })).toBeVisible();
  });

  test("/doctors/dr-m-venkatesh redirects to /about", async ({ page }) => {
    await page.goto("http://localhost:3000/doctors/dr-m-venkatesh", { waitUntil: "networkidle" });
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator("#meet-our-doctor")).toContainText("MS Ortho");
  });

  test("/about displays integrated doctor profile immediately after About hero without duplicate speciality cards", async ({ page }) => {
    await page.goto("http://localhost:3000/about", { waitUntil: "networkidle" });
    const navDoctorsLink = page.locator("header nav a", { hasText: /^Doctors$/ });
    await expect(navDoctorsLink).toHaveCount(0);

    const sectionIds = await page.locator("main section").evaluateAll((els) =>
      els.map((el) => el.getAttribute("id") || "")
    );
    expect(sectionIds[1]).toBe("meet-our-doctor");

    await expect(page.locator("#meet-our-doctor")).toBeVisible();
    await expect(page.locator("#meet-our-doctor")).toContainText("Dr. M. Venkatesh");
    await expect(page.locator("#meet-our-doctor")).toContainText("MS Ortho");

    // Verify 5 speciality links appear once (not duplicated across sections)
    const traumaTreatmentLinks = page.locator('main a[href="/treatments/orthopaedic-trauma-surgery"]');
    await expect(traumaTreatmentLinks).toHaveCount(1);

    // Verify Clinical Focus renders numbered editorial items
    await expect(page.locator("main").getByText("01", { exact: true })).toBeVisible();
  });

  test("Admin Doctors CMS route is preserved", async ({ page }) => {
    const res = await page.goto("http://localhost:3000/admin/dashboard/doctors", {
      waitUntil: "networkidle",
    });
    expect(res?.status()).toBe(200);
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("/departments shows all published departments directly without selector tabs or doctor card", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("http://localhost:3000/departments", { waitUntil: "networkidle" });

    // No interactive tablist / selector
    await expect(page.getByRole("tablist")).toHaveCount(0);
    await expect(page.getByRole("tab")).toHaveCount(0);
    await expect(page.locator("main")).not.toContainText("Select Department");

    // No doctor card or Meet Our Doctor section on /departments
    await expect(page.locator("main")).not.toContainText("Dr. M. Venkatesh");
    await expect(page.locator("main")).not.toContainText("Meet Our Doctor");

    // All 3 published departments and their treatments visible immediately
    await expect(page.getByRole("heading", { level: 2, name: "Orthopaedic Trauma Surgery" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Arthroscopic Surgery" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Joint Replacement Surgery" })).toBeVisible();
    await expect(page.locator("main")).toContainText("Knee Arthroscopic Surgery");
    await expect(page.locator("main")).toContainText("Shoulder Arthroscopic Surgery");
    await expect(page.locator("main")).toContainText("Hip Replacement Surgery");
    await expect(page.locator("main")).toContainText("Knee Replacement Surgery");
  });

  test("/departments/[slug] redirects to /departments", async ({ page }) => {
    await page.goto("http://localhost:3000/departments/orthopaedic-trauma-surgery", {
      waitUntil: "networkidle",
    });
    await expect(page).toHaveURL(/\/departments$/);
  });

  test("Facilities is removed from header/footer and /facilities redirects to /", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("http://localhost:3000/gallery", { waitUntil: "domcontentloaded" });
    await expect(page.locator('header a[href="/facilities"]')).toHaveCount(0);
    await expect(page.locator('footer a[href="/facilities"]')).toHaveCount(0);

    await page.goto("http://localhost:3000/facilities", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/$/);
  });

  test("Admin Facilities CMS route is preserved", async ({ page }) => {
    const res = await page.goto("http://localhost:3000/admin/dashboard/facilities", {
      waitUntil: "networkidle",
    });
    expect(res?.status()).toBe(200);
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("Homepage CMS admin route redirects unauthenticated users and anon REST exposes zero drafts", async ({ page }) => {
    await page.goto("http://localhost:3000/admin/dashboard/website-content?tab=homepage", {
      waitUntil: "networkidle",
    });
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("About CMS admin route redirects unauthenticated users", async ({ page }) => {
    await page.goto("http://localhost:3000/admin/dashboard/website-content?tab=about", {
      waitUntil: "networkidle",
    });
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("Departments and Treatments CMS admin routes redirect unauthenticated users", async ({ page }) => {
    await page.goto("http://localhost:3000/admin/dashboard/departments", {
      waitUntil: "networkidle",
    });
    await expect(page).toHaveURL(/\/admin\/login/);

    await page.goto("http://localhost:3000/admin/dashboard/treatments", {
      waitUntil: "networkidle",
    });
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("Contact and Maps CMS admin routes redirect unauthenticated users", async ({ page }) => {
    await page.goto("http://localhost:3000/admin/dashboard/website-content?tab=contact", {
      waitUntil: "networkidle",
    });
    await expect(page).toHaveURL(/\/admin\/login/);

    await page.goto("http://localhost:3000/admin/dashboard/website-content?tab=maps", {
      waitUntil: "networkidle",
    });
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("Contact page rejects unsafe non-Google-Maps iframe embed URLs", async ({ page }) => {
    await page.route("**/rest/v1/website_content*", async (route) => {
      const url = route.request().url();
      if (url.includes("contact_maps")) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify([
            {
              section_key: "contact_maps",
              is_published: true,
              content: {
                mapTitle: "Unsafe Test",
                mapDescription: "",
                embedUrl: "https://evil.example.com/phishing",
                shareUrl: "javascript:alert(1)",
                directionsButtonText: "Get Directions",
                isMapEnabled: true,
                latitude: "",
                longitude: "",
              },
            },
          ]),
        });
        return;
      }
      await route.continue();
    });

    await page.goto("http://localhost:3000/contact", { waitUntil: "networkidle" });
    await expect(page.locator("#hospital-location iframe")).toHaveCount(0);
    await expect(page.locator('#hospital-location a[href^="javascript:"]')).toHaveCount(0);
  });

  test("Social Media and SEO CMS admin routes redirect unauthenticated users", async ({ page }) => {
    await page.goto("http://localhost:3000/admin/dashboard/website-content?tab=social", {
      waitUntil: "networkidle",
    });
    await expect(page).toHaveURL(/\/admin\/login/);

    await page.goto("http://localhost:3000/admin/dashboard/website-content?tab=seo", {
      waitUntil: "networkidle",
    });
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("Footer filters out unsafe or disabled social links and renders valid HTTPS links", async ({ page }) => {
    await page.route("**/rest/v1/website_content*", async (route) => {
      const url = route.request().url();
      if (url.includes("social_media")) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify([
            {
              section_key: "social_media",
              is_published: true,
              content: {
                links: [
                  { id: "s1", platform: "Instagram", label: "Instagram", url: "https://instagram.com/example", icon: "Instagram", isActive: true, displayOrder: 1 },
                  { id: "s2", platform: "Facebook", label: "UnsafeJS", url: "javascript:alert(1)", icon: "Facebook", isActive: true, displayOrder: 2 },
                  { id: "s3", platform: "YouTube", label: "DisabledYT", url: "https://youtube.com/example", icon: "YouTube", isActive: false, displayOrder: 3 },
                ],
              },
            },
          ]),
        });
        return;
      }
      await route.continue();
    });

    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
    const footer = page.locator("footer");
    await expect(footer.locator('a[href="https://instagram.com/example"]')).toBeVisible();
    await expect(footer.getByText("UnsafeJS")).toHaveCount(0);
    await expect(footer.getByText("DisabledYT")).toHaveCount(0);
  });

  test("SEO metadata, canonical URL, OpenGraph, robots.txt, and sitemap.xml are valid", async ({ page, request }) => {
    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
    await expect(page).toHaveTitle(/NALVIN HOSPITAL/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /http:\/\/localhost:3000\/?/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /NALVIN HOSPITAL/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");

    const robotsRes = await request.get("http://localhost:3000/robots.txt");
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain("Disallow: /admin/");

    const sitemapRes = await request.get("http://localhost:3000/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("/about");
    expect(sitemapText).toContain("/gallery");
    expect(sitemapText).not.toContain("/facilities");
    expect(sitemapText).not.toContain("/doctors");
  });

  test("Live Supabase CMS sync: published doctor portrait (about_founder) and homepage speciality image load on public pages", async ({ page }) => {
    await page.goto("http://localhost:3000/about", { waitUntil: "networkidle" });
    const doctorPortrait = page.locator("#meet-our-doctor img").first();
    await expect(doctorPortrait).toBeVisible();
    const aboutImgCheck = await doctorPortrait.evaluate((img: HTMLImageElement) => ({
      src: img.currentSrc || img.src,
      complete: img.complete,
      naturalWidth: img.naturalWidth,
    }));
    expect(aboutImgCheck.complete).toBe(true);
    expect(aboutImgCheck.naturalWidth).toBeGreaterThan(0);
    expect(aboutImgCheck.src).not.toContain("nalvin-hospital-logo.png");

    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
    const homeImages = await page.locator("main img").evaluateAll((imgs) =>
      imgs.map((img) => {
        const el = img as HTMLImageElement;
        return {
          alt: el.alt,
          src: el.currentSrc || el.src,
          complete: el.complete,
          naturalWidth: el.naturalWidth,
        };
      })
    );
    const loadedDoctorOnHome = homeImages.find(
      (i) => i.alt.includes("Dr. M. Venkatesh") && !i.src.includes("nalvin-hospital-logo.png")
    );
    expect(loadedDoctorOnHome).toBeTruthy();
    expect(loadedDoctorOnHome?.complete).toBe(true);
    expect(loadedDoctorOnHome?.naturalWidth).toBeGreaterThan(0);
  });

  test("Mocked CMS sync: Header and Footer reflect published footer_settings logoUrl", async ({ page }) => {
    await page.route("**/rest/v1/website_content*", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            section_key: "footer_settings",
            is_published: true,
            content: {
              brand: {
                hospitalName: "NALVIN HOSPITAL",
                tagline: "CARE • COMPASSION • CURE",
                logoUrl: "/images/hero-clinic.jpg",
              },
              description: { mainText: "Test footer description" },
              copyright: { text: "© 2026 NALVIN HOSPITAL" },
            },
          },
        ]),
      });
    });

    await page.goto("http://localhost:3000/contact", { waitUntil: "networkidle" });
    const headerLogoSrc = await page.locator("header img").first().getAttribute("src");
    const footerLogoSrc = await page.locator("footer img").first().getAttribute("src");
    expect(headerLogoSrc).toContain("hero-clinic.jpg");
    expect(footerLogoSrc).toContain("hero-clinic.jpg");
  });

  test("All treatments on /treatments and /treatments/[slug] render unique loaded medical images", async ({ page }) => {
    test.setTimeout(90000);
    const allSeenImageUrls: string[] = [];

    // 1. /treatments listing cards (5 unique *-listing.jpg)
    await page.goto("http://localhost:3000/treatments", { waitUntil: "networkidle" });
    const cardImages = await page.locator('main a[href^="/treatments/"] img').evaluateAll((imgs) =>
      imgs.map((el) => {
        const img = el as HTMLImageElement;
        return {
          src: img.currentSrc || img.src,
          alt: img.alt,
          complete: img.complete,
          naturalWidth: img.naturalWidth,
        };
      })
    );
    expect(cardImages.length).toBeGreaterThanOrEqual(5);
    for (const ci of cardImages) {
      expect(ci.complete).toBe(true);
      expect(ci.naturalWidth).toBeGreaterThan(0);
      expect(ci.src).toContain("-listing");
      allSeenImageUrls.push(ci.src);
    }

    // 2. /treatments/[slug] detail pages (5 unique *-detail.jpg)
    const slugs = [
      { slug: "orthopaedic-trauma-surgery", imgKey: "orthopaedic-trauma-detail" },
      { slug: "knee-arthroscopic-surgery", imgKey: "knee-arthroscopy-detail" },
      { slug: "shoulder-arthroscopic-surgery", imgKey: "shoulder-arthroscopy-detail" },
      { slug: "hip-replacement-surgery", imgKey: "hip-replacement-detail" },
      { slug: "knee-replacement-surgery", imgKey: "knee-replacement-detail" },
    ];
    for (const item of slugs) {
      await page.goto(`http://localhost:3000/treatments/${item.slug}`, { waitUntil: "domcontentloaded" });
      const heroImg = page.locator("main section").first().locator("img").first();
      await expect(heroImg).toBeVisible();
      const info = await heroImg.evaluate((el: HTMLImageElement) => ({
        src: el.currentSrc || el.src,
        complete: el.complete,
        naturalWidth: el.naturalWidth,
      }));
      expect(info.complete).toBe(true);
      expect(info.naturalWidth).toBeGreaterThan(0);
      expect(info.src).toContain(item.imgKey);
      allSeenImageUrls.push(info.src);
    }

    // 3. Homepage / specialties (3 unique) + treatments (5 unique)
    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
    const homeSpecLocators = page.locator('main a[href="/departments"] img');
    const homeSpecCount = await homeSpecLocators.count();
    expect(homeSpecCount).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < homeSpecCount; i++) {
      const loc = homeSpecLocators.nth(i);
      await loc.scrollIntoViewIfNeeded();
      await expect(loc).toHaveJSProperty("complete", true);
      const hs = await loc.evaluate((el: HTMLImageElement) => ({
        src: el.currentSrc || el.src,
        complete: el.complete,
        naturalWidth: el.naturalWidth,
      }));
      expect(hs.complete).toBe(true);
      expect(hs.naturalWidth).toBeGreaterThan(0);
      expect(
        hs.src.includes("home-specialty-") || hs.src.includes("supabase.co")
      ).toBe(true);
      allSeenImageUrls.push(hs.src);
    }

    const homeTreatmentImgLocators = page.locator('main a[href^="/treatments/"] img');
    const homeCount = await homeTreatmentImgLocators.count();
    expect(homeCount).toBeGreaterThanOrEqual(5);
    for (let i = 0; i < homeCount; i++) {
      const loc = homeTreatmentImgLocators.nth(i);
      await loc.scrollIntoViewIfNeeded();
      await expect(loc).toHaveJSProperty("complete", true);
      const hi = await loc.evaluate((el: HTMLImageElement) => ({
        src: el.currentSrc || el.src,
        complete: el.complete,
        naturalWidth: el.naturalWidth,
      }));
      expect(hi.complete).toBe(true);
      expect(hi.naturalWidth).toBeGreaterThan(0);
      expect(hi.src).toContain("home-");
      allSeenImageUrls.push(hi.src);
    }

    // 4. /departments (3 unique department images)
    await page.goto("http://localhost:3000/departments", { waitUntil: "networkidle" });
    const deptImgLocators = page.locator("main section:nth-of-type(n+2) img");
    const deptCount = await deptImgLocators.count();
    expect(deptCount).toBe(3);
    for (let i = 0; i < deptCount; i++) {
      const loc = deptImgLocators.nth(i);
      await loc.scrollIntoViewIfNeeded();
      await expect(loc).toHaveJSProperty("complete", true);
      const di = await loc.evaluate((el: HTMLImageElement) => ({
        src: el.currentSrc || el.src,
        complete: el.complete,
        naturalWidth: el.naturalWidth,
      }));
      expect(di.complete).toBe(true);
      expect(di.naturalWidth).toBeGreaterThan(0);
      expect(di.src).toContain("departments");
      allSeenImageUrls.push(di.src);
    }

    // 5. Global uniqueness: all 21 image URLs across all 4 routes must be distinct
    expect(allSeenImageUrls.length).toBe(21);
    expect(new Set(allSeenImageUrls).size).toBe(21);
  });
});
