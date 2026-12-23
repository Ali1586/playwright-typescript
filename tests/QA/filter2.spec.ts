import {test, expect } from "@playwright/test"


test ("repetition filter", async ({page}) =>  {
    await page.goto("https://demo.playwright.dev/todomvc");
    const inmat= page.getByPlaceholder("What needs to be done?");
    await inmat.fill("Köpa mjölk");
    await inmat.press("Enter");
    await inmat.fill("Köpa mjölk med bröd");
    await inmat.press("Enter");
    await inmat.fill("Ring Jesper");
    await inmat.press("Enter");
    const rad= page.getByTestId("todo-item");
    await expect(rad.filter({hasText:/Köpa/})).toHaveCount(2);
    const jesper= rad.filter({hasText:/Ring Jesper/});
    await jesper.getByRole("checkbox").check();
    await expect(jesper).toHaveClass("completed");
    await page.getByRole("link", {name:"Active"}).click();
    await expect(rad).toHaveCount(2)

});

