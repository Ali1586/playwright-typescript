import {test, expect} from "@playwright/test"
import { laggTillTodos } from "./helpers/todo"
import { bockaI } from "./helpers/todo";

test ("hjälparen lägger till tre todos", async ({page}) => {
    await page.goto("https://demo.playwright.dev/todomvc/#/");
    await laggTillTodos(page,["Diska","Städa","Tvätta"])
    
    await expect(page.getByTestId("todo-item")).toHaveCount(3)

});

test ("hjalparen lägger till fem todos", async ({page}) => {
    await page.goto("https://demo.playwright.dev/todomvc/#/");
    await laggTillTodos(page,["Jag","Du","Ni","Vi","Hon"]);
    await expect(page.getByTestId("todo-item")).toHaveCount(5);


});

test("hjalparen lägger rad", async ({page})=> {
    await page.goto("https://demo.playwright.dev/todomvc/#/")
    await laggTillTodos(page,["Jag","Du"]);
    await bockaI(page,"Jag");
    await expect(page.getByTestId("todo-item").filter({ hasText: "Jag"})).toHaveClass(/completed/);
    

});