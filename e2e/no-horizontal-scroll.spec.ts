import { test, expect } from "@playwright/test";

const routes = [
	"/",
	"/projects",
	"/gear",
	"/blogs",
	"/blogs/cpp-beginners-guide",
	"/blogs/css-history-and-modern-use",
	"/blogs/git-and-github-guide",
	"/blogs/html-history-and-modern-use",
	"/blogs/javascript-history-and-modern-use",
	"/blogs/python-beginners-guide",
	"/blogs/use-ai-dont-get-used-by-ai",
];

const viewports = [
	{ name: "small-mobile", size: { width: 320, height: 640 } },
	{ name: "mobile", size: { width: 390, height: 844 } },
	{ name: "mobile-landscape", size: { width: 844, height: 390 } },
	{ name: "small-tablet", size: { width: 640, height: 960 } },
	{ name: "tablet-portrait", size: { width: 768, height: 1024 } },
	{ name: "tablet-landscape", size: { width: 1024, height: 768 } },
	{ name: "desktop", size: { width: 1440, height: 900 } },
	{ name: "ultrawide", size: { width: 1920, height: 1080 } },
];

for (const path of routes) {
	for (const { name, size } of viewports) {
		test(`no horizontal scroll on ${path} (${name})`, async ({ page }) => {
			await page.setViewportSize(size);
			await page.goto(path);
			await expect(page.locator("main")).toBeVisible();
			// Let mount animations/fonts settle before measuring.
			await page.waitForTimeout(300);

			const { overflow, scrollWidth, clientWidth } = await page.evaluate(() => {
				const root = document.documentElement;
				const before = root.scrollLeft;
				window.scrollTo(10_000, 0);
				const after = root.scrollLeft;
				return {
					overflow: after - before,
					scrollWidth: root.scrollWidth,
					clientWidth: root.clientWidth,
				};
			});

			expect(
				overflow,
				`page can scroll horizontally (scrollWidth ${scrollWidth} > clientWidth ${clientWidth})`,
			).toBe(0);
		});
	}
}
