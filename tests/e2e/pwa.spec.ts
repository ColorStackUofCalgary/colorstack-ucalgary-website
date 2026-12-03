import { expect, test } from "@playwright/test";

test("site is installable", async ({ page, request }) => {
    await page.goto("/");
    const href = await page
        .locator('link[rel="manifest"]')
        .getAttribute("href");
    expect(href).toBeTruthy();
    const res = await request.get(href!);
    expect(res.ok()).toBeTruthy();
    const manifest = await res.json();
    expect(manifest.name).toBe("ColorStack UCalgary");
    expect(manifest.display).toBe("standalone");
    expect(
        manifest.icons.some((i: { sizes: string }) => i.sizes === "512x512")
    ).toBeTruthy();
});
