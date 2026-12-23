import { test , expect } from "@playwright/test"

test ("Kan öppna nyhetssidan", async ({page}) => { 
await page.goto("/news");
await page.getByRole("link", { name: "NEWS"}).click();
await expect(page).toHaveURL(/news/);

});

