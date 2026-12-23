import {test, expect} from "@playwright/test"

test.beforeEach( async ({page}) => {
    await page.goto("https://demo.playwright.dev/todomvc");
    const nyspara= page.getByPlaceholder("What needs to be done");
    await nyspara.fill("Köpa mjöllk");
    await nyspara.press("Enter");
    await nyspara.fill("Köpa bröd");
    await nyspara.press("Enter");
    await nyspara.fill("Ringa Jesper");
    await nyspara.press("Enter")
    
});

test ("filter hittar Köpa", async ({page}) => {
    const rader= page.getByTestId("todo-item");
    await expect(rader.filter({hasText: /Köpa/})).toHaveCount(2)

}); 

test("Active visar ej klara", async ({page}) => {
    const rader=page.getByTestId("todo-item");
    const jesper=rader.filter({hasText: "Ringa jesper"});
    await jesper.getByRole("checkbox").check(); 
    await expect(jesper).toHaveClass(/completed/);
    
    await page.getByRole("link", {name: "Active"}).click();
    await expect(rader).toHaveCount(2)
    
    
});

test("Completed visar klara", async ({page})=> {
    const rader= page.getByTestId("todo-item");
    const jesper= rader.filter({hasText: "Ringa Jesper"});
    await jesper.getByRole("checkbox").check();
    await page.getByRole("link", {name: "Completed"}).click();
    await expect(rader).toHaveCount(1)
    await expect(rader).toHaveText("Ringa Jesper")
});

