import { test, expect } from "@playwright/test";

test("kan öppna frågor och svar" , async ({ page }) => {
    await page.addLocatorHandler(page.locator("#wsalayer"), async () => {
        await page.locator("#wsalayer").getByRole("button", {name: "Stäng"}).click();
    });
    await page.goto("https://www.lakemedelsverket.se/sv", { waitUntil: "domcontentloaded" });
    await page.getByRole("link", { name : "Frågor och svar", exact: true } ).first().click();
    await expect(page.getByRole("heading", { name: "Kontakta oss"}) ).toBeVisible();

});


test("kan söka efter läkemedel", async ({page})=> {
    await page.addLocatorHandler(page.locator("#wsalayer"), async () => {
        await page.locator("#wsalayer").getByRole("button", {name: "Stäng"}).click()
    });
    await page.goto("https://www.lakemedelsverket.se/sv", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name : "Sök"} ). click();
    await page.getByRole("combobox", { name: "Ange sökord" }).fill("alvedon");
    await page.getByRole("combobox", { name: "Ange sökord" }).press("Enter");
    await expect(page).toHaveURL(/global-sok/);


});