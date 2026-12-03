import { expect, test } from "@playwright/test";
import { routes } from "./routes";

for (const route of routes) {
    test(`${route} loads with no errors`, async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (e) => errors.push(e.message));
        await page.goto(route);
        await expect(page.locator("h1")).toBeVisible();
        expect(errors).toEqual([]);
    });
}

test("unknown pages show not found", async ({ page }) => {
    await page.goto("/this-page-does-not-exist");
    await expect(
        page.getByRole("heading", { name: "Page not found" })
    ).toBeVisible();
});
