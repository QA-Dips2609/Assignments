const { test, expect } = require('@playwright/test');

test('Create two EventHub bookings in one session and reconcile both entries in My Bookings', async ({ page }) => {
    // Sign in and create a first booking by filtering for Conference events in 
    // Hyderabad with search text World, selecting quantity 1, and completing 
    // checkout with deterministic customer details.
    await page.goto('https://eventhub.rahulshettyacademy.com');
    await page.locator('#email').fill('dipika26@gmail.com');
    await page.getByLabel('Password').fill('Saksham@0808');
    await page.locator('#login-btn').click();
    await page.getByRole('link', { name: /Browse Events →/, exact: true }).click();
    await expect(page.getByText('Upcoming Events')).toBeVisible();
    await page.getByPlaceholder('Search events, venues…').fill('World');
    await page.getByRole('combobox').nth(0).selectOption({ label: '🎙 Conference' });
    await page.getByRole('combobox').nth(1).selectOption('Hyderabad');

    const eventcard = await page.getByTestId('event-card').filter({ hasText: 'World Tech Summit' });
    expect(eventcard).toBeVisible();

    const cardTitle = await eventcard.locator('h3').first().innerText();

    await eventcard.locator('#book-now-btn').click();
    const eventTitle = await page.locator('h1').innerText();
    expect(eventTitle).toBe(cardTitle);

    const ticketCount = await page.locator('#ticket-count');
    expect(ticketCount).toHaveText(1);

    await page.getByLabel('Full Name').fill("QA QA1 QA2");
    await page.locator("#customer-email").fill("QA@gmail.com");

    await page.getByPlaceholder('+91 98765 43210').fill("+91 7856643456");
    await page.locator(".confirm-booking-btn").click();

    const bookingRefElement = await page.locator(".booking-ref").first();
    await expect(bookingRefElement).toBeVisible();

    const bookingRef = (await bookingRefElement.innerText()).trim();
    console.log(bookingRef);

    console.log(`Booking confirmed for ref ${bookingRef}`);

    await page.getByRole('link', { name: "View My Bookings" }).click();

const bookingCards=await page.locator('#booking-card');

await expect(bookingCards.first()).toBeVisible();
const matchingCard=bookingCards.filter({hasText:bookingRef});
await expect(matchingCard).toBeVisible();
await expect(matchingCard).toContainText(event_Title);
await bookingCards.getByRole('link',{name:"View Details"}).click();



    // Capture the returned event title, booking reference, ticket count, total text, and customer email from that first booking.
    // Confirm the first event title is World Tech Summit, the booking reference is non-empty, and the ticket count is 1.
    // Return to the Events catalog and create a second booking by filtering for Festival events in Delhi with search text Dilli and quantity 2.
    // Capture the second booking payload and confirm its reference and event title differ from the first booking, with ticket count 2.
    // Open My Bookings and locate both cards by booking reference text only. Do not assume card order.
    // Confirm each matched card is visible and shows confirmed status.
    // On each card, confirm event title, ticket count text, and total text match the stored booking payload for that reference.
    // Open the first booking’s detail page from its matched card and confirm breadcrumb or header reference, main event title, customer email, payment summary tickets/total, and a numeric booking id.
    // Return to My Bookings, re-find the second booking by reference, open its detail page, and confirm title, tickets (2), total, and that the first booking’s reference does not appear by mistake.

}
);
