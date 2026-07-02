import { expect, test } from "@playwright/test";

const routes = [
  { name: "home", path: "/" },
  { name: "projects", path: "/projects" },
  { name: "portraits", path: "/projects/portraits" },
  { name: "live-events", path: "/projects/live-events" },
  { name: "journal", path: "/projects/journal" },
  { name: "about", path: "/about" },
  { name: "contact", path: "/contact" },
];

for (const route of routes) {
  test(`${route.name} has no horizontal overflow and captures a screenshot`, async ({
    page,
  }, testInfo) => {
    await page.goto(route.path);
    await page.waitForLoadState("domcontentloaded");

    const hasHorizontalOverflow = await page.evaluate(() => {
      const documentWidth = document.documentElement.scrollWidth;
      const viewportWidth = Math.max(
        document.documentElement.clientWidth,
        window.innerWidth,
      );

      return documentWidth > viewportWidth + 1;
    });

    expect(hasHorizontalOverflow).toBe(false);

    await page.screenshot({
      fullPage: true,
      path: `test-results/screenshots/${testInfo.project.name}-${route.name}.png`,
    });
  });
}
