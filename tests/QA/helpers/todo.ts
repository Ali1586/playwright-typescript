import { expect, Page } from "@playwright/test";

export async function laggTillTodos(page:Page, todos:string[]) {
    const falt= page.getByPlaceholder("What needs to be done?");

    for (const todo of todos){
        await falt.fill(todo)
        await falt.press("Enter")
    }
    
}

export async function bockaI(page:Page, text:string) {
    const rad= page.getByTestId("todo-item").filter({hasText: text})
    await rad.getByRole("checkbox").check();
    
}