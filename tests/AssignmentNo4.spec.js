const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageObjects/POManager.js');
const secondBookingPayload= {customerName: "QA111", customerEmail: "qa111@gmail.com", customerPhone: "87654323456", quantity: 2};
url="
https://api.eventhub.rahulshettyacademy.com/api/bookings";


test('Create two EventHub bookings in one session and reconcile both entries in My Bookings', async ({ page }) => {
  // Sign in and create a first booking by filtering for Conference events in 
  // Hyderabad with search text World, selecting quantity 1, and completing 
  // checkout with deterministic customer details.

  const poManager = new POManager(page);
  const loginPage = poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin('dipika26@gmail.com', 'Saksham@0808');

  const homePage = poManager.getHomePage();
  await homePage.clickonBrowseEvent();

  const eventsPage = poManager.getEventsPage();
  await eventsPage.searchEvent('World', '🎙 Conference', 'Hyderabad');
  await eventsPage.eventIsVisible('World Tech Summit');
  const cardTitle = await eventsPage.getCardTitle();
  await eventsPage.clickBookNow();

  const bookingPage = poManager.getBookingPage();
  const eventTitle = await bookingPage.getEventTitle();
  expect(eventTitle).toBe(cardTitle);

  await bookingPage.verifyTicketCount(1);
  await bookingPage.fillBookingDetails("QA QA1 QA2", "QA@gmail.com", "+91 7856643456");
  await bookingPage.confirmBookingDetails();

  const bookingConfirmationPage = poManager.getBookingConfirmationPage();
  const bookingRef = await bookingConfirmationPage.getBookingRef();
  console.log(bookingRef);

  console.log(`Booking confirmed for ref ${bookingRef}`);

  await bookingConfirmationPage.clickViewMyBooking();

  const myBookingPage = poManager.getMyBookingPage();
  await myBookingPage.bookingCardisVisible();
  const matchingCard = await myBookingPage.verifyBookingCard(bookingRef);
  await myBookingPage.openBookingDetails(bookingRef);

  // Capture the returned event title, booking reference, ticket count, 
  // total text, and customer email from that first booking.
  const viewBookingPage = poManager.getViewBookingPage();
  const bookingDetails = await viewBookingPage.getBookedEventDetails(bookingRef);
  console.log("Booked Event Title is:" + bookingDetails.eventTitle);
  console.log("Booked reference number is:" + bookingDetails.bookingRef);
  console.log("Booked ticket count is:" + bookingDetails.fetchedticketCount);
  console.log("Booking total price is:" + bookingDetails.totalPrice);
  console.log("Booked customer email is:" + bookingDetails.customerEmail);

  // Confirm the first event title is World Tech Summit, 
  // the booking reference is non-empty, and the ticket count is 1.
  await expect(bookingDetails.eventTitle.trim()).toBe('World Tech Summit');
  await expect(bookingDetails.bookingRef).not.toBe('');
  await expect(bookingDetails.ticketCount.trim()).toBe('1');

  // Return to the Events catalog and create a second booking by 
  // filtering for Festival events in Delhi with search text Dilli and quantity 2.

  await page.locator("#nav-events").click();
  await page.reload();
  await eventsPage.searchEvent('Dilli', '🎉 Festival', 'Delhi');
  await eventsPage.eventIsVisible('Dilli Diwali Mela');
  cardTitle = await eventsPage.getCardTitle();
  await eventsPage.clickBookNow();

  bookingPage = poManager.getBookingPage();

  eventTitle = await bookingPage.getEventTitle();
  expect(eventTitle).toBe(cardTitle);

  await bookingPage.increaseTicketCount();
  await bookingPage.verifyTicketCount(2);
  await bookingPage.fillBookingDetails("QA3535", "QA234@gmail.com", "+91 7856456456");
  await bookingPage.confirmBookingDetails();

  

  













  // Capture the second booking payload and confirm its reference and event title differ from the first booking, with ticket count 2.
  // Open My Bookings and locate both cards by booking reference text only. Do not assume card order.
  // Confirm each matched card is visible and shows confirmed status.
  // On each card, confirm event title, ticket count text, and total text match the stored booking payload for that reference.
  // Open the first booking’s detail page from its matched card and confirm breadcrumb or header reference, main event title, customer email, payment summary tickets/total, and a numeric booking id.
  // Return to My Bookings, re-find the second booking by reference, open its detail page, and confirm title, tickets (2), total, and that the first booking’s reference does not appear by mistake.

}
);
