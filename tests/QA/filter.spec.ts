import {test, expect} from "@playwright/test"

    test (" filter hittar rätt todo", async ({page})=>{
        await page.goto("https://demo.playwright.dev/todomvc");
        const falt= page.getByPlaceholder("What needs to be done?");
        await falt.fill("Köpa mjölk");
        await falt.press("Enter");
        await falt.fill("Köpa mjöld med bröd");
        await falt.press("Enter");
        await falt.fill("Ring Jes");
        await falt.press("Enter");
        const rader= page.getByTestId("todo-item");
        await expect(rader.filter({hasText: /Köpa/})).toHaveCount(2);
        const jes= rader.filter({hasText:/Ring Jes/});
        await jes.getByRole("checkbox").check();
        await expect(jes).toHaveClass(/completed/);
        await page.getByRole("link", {name:"Active"}).click();
        await expect(rader).toHaveCount(2)


    });
