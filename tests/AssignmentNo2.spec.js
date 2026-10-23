const { test, expect } = require('@playwright/test');

test('smoke test', async ({ page ,browser}) => {
    //Write a smoke test that opens /login using the configured base URL
    await page.goto(`/login`);

    //Assert the page title matches EventHub, the email field is visible, and the Sign In button is visible.
    await expect(page).toHaveTitle(/EventHub/);
    const emailField = page.locator('#email');
    await expect(emailField).toBeVisible();
    await expect(page.locator('#login-btn')).toBeVisible();

    // In another check, use the built-in page fixture to open the login page, 
    //fill the email field with beginner@sample.com, and confirm the same field still shows that value.
    
    await emailField.fill('beginner@sample.com');
    await expect(emailField).toHaveValue('beginner@sample.com');
    
    // In the same flow, create a fresh isolated browser context and page, open the login page with the full application URL, and confirm the Sign in to EventHub heading is visible while the email field starts empty.
    const isolatedBContext=await browser.newContext();

    const isolatedPage=await isolatedBContext.newPage();

    await isolatedPage.goto(
        'https://eventhub.rahulshettyacademy.com/login'
    );

    await expect(isolatedPage.getByText("Sign in to EventHub")).toBeVisible();

    const isolatedEmailField=isolatedPage.locator('#email');
    await expect(isolatedEmailField).toBeVisible();
    await expect(isolatedEmailField).toHaveValue("");

    // Close the isolated context when finished.

    await isolatedBContext.close();
    // The page fixture gives one ready-to-use page, a browser context is a separate session container, and a fresh context starts with isolated state.
    

}
);