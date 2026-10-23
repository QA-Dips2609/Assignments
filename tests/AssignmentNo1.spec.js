const { test, expect } = require('@playwright/test');

test.only('Login to Eventhub Application', async ({ page }) => {
    const baseURL = "https://eventhub.rahulshettyacademy.com";
    await page.goto(`${baseURL}/login`);

    //Confirm the page shows the Sign in to EventHub heading, the email field with placeholder you@email.com, and the Sign In button
    await expect(page.getByText('Sign in to EventHub')).toBeVisible();

    await expect(page.getByPlaceholder('you@email.com')).toBeVisible();

    await expect(page.locator('#login-btn')).toBeVisible();
    
}
);
test('Login Page smoke check',async ({page})=>
{
await page.locator('#password').toBeVisible();
await expect(page).toHaveURL(/\/login/);
await expect(page.getByText('Sign in to EventHub')).toBeVisible();
}
);