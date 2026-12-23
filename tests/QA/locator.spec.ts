import { test, expect } from "@playwright/test";

test ("exact skjlier på likdande tester", async ({page}) => {

    await page.goto("https://demo.playwright.dev/todomvc");
    const falt = page.getByPlaceholder("what needs to be done?");
    await falt.fill("Köpa mjölk");
    await falt.press("Enter");
    await falt.fill("Köpa mjölk med bröd");
    await falt.press("Enter");
    await falt.fill("Ringa Jesper");
    await falt.press("Enter");
    await expect(page.getByTestId("todo-item")).toHaveCount(3);
    await expect(page.getByText("Köpa mjölk", { exact : true})).toBeVisible();
       
});
