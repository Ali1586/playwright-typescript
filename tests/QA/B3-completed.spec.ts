import {test, expect} from "@playwright/test"

test ("B3 completed " , async ({page}) =>  {
    await page.goto("https://demo.playwright.dev/todomvc");
    const save = page.getByPlaceholder("What needs to be done");
    await save.fill("Tvätta bilen");
    await save.press("Enter");
    await save.fill("Tvätta kläder");
    await save.press("Enter");
    await save.fill("Handla mat");
    await save.press("Enter");
    const rader = page.getByTestId("todo-item");
    await expect(rader.filter({hasText: "Tvätta"})).toHaveCount(2);
    const mat = rader.filter({hasText: "Handla mat"})
    await mat.getByRole("checkbox").check();
    await expect(mat).toHaveClass(/completed/);
    await page.getByRole("link", {name: "Completed"}).click();
    await expect(rader).toHaveCount(1);
    await expect(rader).toHaveText("Handla mat")


});
