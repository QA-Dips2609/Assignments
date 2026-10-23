const { test, expect } = require('@playwright/test');

test('Practice reliable locators on the EventHub Events page',async({page})=>
{
    // Sign in and open the Events page from Browse Events.
await page.goto('https://eventhub.rahulshettyacademy.com/login');
await page.locator('#email').fill('dipika26@gmail.com');
await page.getByLabel('Password').fill('Saksham@0808');
await page.locator('#login-btn').click();

await page.getByRole('link',{name:/Browse Events →/,exact:true}).click();

// Confirm the Upcoming Events heading is visible.
await expect(page.getByText('Upcoming Events')).toBeVisible();

// Use several locator strategies on the filter area: search for World, choose category Conference, and choose city Hyderabad.
await page.getByPlaceholder('Search events, venues…').fill('World');
await page.getByRole('combobox').nth(0).selectOption({ label: '🎙 Conference' });
await page.getByRole('combobox').nth(1).selectOption('Hyderabad');

// Work with the visible event cards: confirm at least one card matches, narrow to the card that shows World Tech Summit, and confirm exactly one match.
const eventCard=page.getByTestId('event-card');
await expect(eventCard.first()).toBeVisible();
await expect(eventCard).not.toHaveCount(0);

const matchedCard=eventCard.filter({hasText:'World Tech Summit'});
await expect(matchedCard).toHaveCount(1);

// From that matching card, capture the event title, price text, and seats text.
const title=await matchedCard.getByText('World Tech Summit').innerText();
const priceText=await matchedCard.locator('.text-lg').last().innerText();
console.log(priceText);

const seats=await matchedCard.getByText('seat').first().innerText();

// Confirm the title is World Tech Summit, the price text contains $, and the available seat count parsed from the seats text is greater than 0.
 expect(title).toBe('World Tech Summit');
await expect(priceText).toContain('$');

const availableSeatCount=parseInt(seats);
console.log(`Available seat count on searched eventCard:${availableSeatCount}`);
expect(availableSeatCount).toBeGreaterThan(0);


// From inside that same card only, open Book Now.
await matchedCard.getByTestId('book-now-btn').click();

// Confirm the detail page URL contains /events/, the main heading matches the stored title, and the price section matches the stored price text.
await expect(page).toHaveURL(/events/);
const mainHeading=page.getByRole('heading', { name: title });
await expect(mainHeading).toHaveText(title);

const price=page.locator('span.text-2xl.font-bold.text-indigo-700');
await expect(price).toHaveText(priceText);

// Return to the Events list, clear filters back to all categories and cities,
//  and confirm at least three cards are visible.
await page.goBack();

await expect(page.getByText('Upcoming Events')).toBeVisible();


//await page.getByRole('button',{name:'Clear filters'}).click();---need to check why this doesn't work
await page.getByPlaceholder('Search events, venues…').clear();
await page.getByRole('combobox').nth(0).selectOption({ label: 'All Categories' });
await page.getByRole('combobox').nth(1).selectOption({ label: 'All Cities' });

await expect(eventCard.first()).toBeVisible();

await expect(eventCard).toHaveCount(3, { timeout: 10000 });
await expect.poll(async () => await eventCard.count(), {
    timeout: 10000
}).toBeGreaterThanOrEqual(3);
// Compare the first, second, and last card titles: all must be non-empty, 
// and the first and last titles must differ.
const firstCardTitle=await eventCard.nth(0).innerText();
expect(firstCardTitle).not.toBe('');
const secondCardTitle=await eventCard.nth(1).innerText();
expect(secondCardTitle).not.toBe('');
const thirdCardTitle=await eventCard.nth(2).innerText();
expect(thirdCardTitle).not.toBe('');

expect(firstCardTitle).not.toBe(thirdCardTitle);

}
);