const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageObjects/POManager.js');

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
  const firstCardTitle = await eventsPage.getCardTitle();
  await eventsPage.clickBookNow(firstCardTitle);
  console.log("URL after clicking Book Now:", page.url());
  const bookingPage = poManager.getBookingPage();
  const firstEventTitle = await bookingPage.getEventTitle();
  expect(firstEventTitle).toBe(firstCardTitle);

  await bookingPage.verifyTicketCount(1);
  await bookingPage.fillBookingDetails("QA QA1 QA2", "QA@gmail.com", "+91 7856643456");
  await bookingPage.confirmBookingDetails();

  const bookingConfirmationPage = poManager.getBookingConfirmationPage();
  const firstBookingRef = await bookingConfirmationPage.getBookingRef();
  console.log(firstBookingRef);

  console.log(`Booking confirmed for ref ${firstBookingRef}`);
  const total = await bookingConfirmationPage.getTotal();

  await bookingConfirmationPage.clickViewMyBooking();
  const firstBookingPayload = {
    eventTitle: firstEventTitle,
    bookingRef: firstBookingRef,
    ticketCount: 1,
    customerEmail: "QA@gmail.com",
    totalPrice: total

  };

  const myBookingPage = poManager.getMyBookingPage();
  await myBookingPage.bookingCardisVisible();
  const matchingCard = await myBookingPage.verifyBookingCard(firstBookingRef);
  await myBookingPage.openBookingDetails(firstBookingRef);

  // Capture the returned event title, booking reference, ticket count, 
  // total text, and customer email from that first booking.
  const viewBookingPage = poManager.getViewBookingPage();
  const bookingDetails = await viewBookingPage.getBookedEventDetails(firstBookingRef, firstEventTitle);
  console.log("Booked Event Title is:" + bookingDetails.eventTitle);
  console.log("Booked reference number is:" + bookingDetails.bookingRef);
  console.log("Booked ticket count is:" + bookingDetails.fetchedticketCount);
  console.log("Booking total price is:" + bookingDetails.totalPrice);
  console.log("Booked customer email is:" + bookingDetails.customerEmail);

  // Confirm the first event title is World Tech Summit, 
  // the booking reference is non-empty, and the ticket count is 1.
  await expect(bookingDetails.eventTitle.trim()).toBe('World Tech Summit');
  await expect(bookingDetails.bookingRef).not.toBe('');
  console.log(bookingDetails.fetchedticketCount);
  await expect(bookingDetails.fetchedticketCount.trim()).toBe('1');
  console.log("First scenario is completed");

  // Return to the Events catalog and create a second booking by 
  // filtering for Festival events in Delhi with search text Dilli and quantity 2.
  console.log("Second scenario started:");
  await page.getByRole('link', { name: 'Events' }).first().click();

  await expect(page).toHaveURL(/\/events$/);
  await expect(page.getByRole('heading', {
    name: 'Upcoming Events'
  })).toBeVisible();

  await eventsPage.searchEvent('Dilli', '🎉 Festival', 'Delhi');
  await eventsPage.eventIsVisible('Dilli Diwali Mela');

  const secondCardTitle = await eventsPage.getCardTitle();
  await eventsPage.clickBookNow(secondCardTitle);


  console.log("URL after clicking Book Now:", page.url());
  const secondBookingPage = poManager.getBookingPage();
  const secondEventTitle = await secondBookingPage.getEventTitle();
  expect(secondEventTitle).toBe(secondCardTitle);
  await secondBookingPage.increaseTicketCount();
  await secondBookingPage.verifyTicketCount(2);
  await secondBookingPage.fillBookingDetails("QA3535", "QA234@gmail.com", "+91 7856456456");
  await secondBookingPage.confirmBookingDetails();


  // Capture the second booking payload and confirm its reference and
  // event title differ from the first booking, with ticket count 2.

  const secondBookingConfirmationPage = poManager.getBookingConfirmationPage();
  const secondBookingRef = await secondBookingConfirmationPage.getBookingRef();
  console.log(secondBookingRef);

  console.log(`Booking confirmed for second booking ref ${secondBookingRef}`);
  const secondBookingTotal = await secondBookingConfirmationPage.getTotal();

  const secondBookingPayload = {
    eventTitle: secondEventTitle,
    bookingRef: secondBookingRef,
    ticketCount: 2,
    customerEmail: "QA234@gmail.com",
    totalPrice: secondBookingTotal
  };

  expect(secondBookingPayload.bookingRef).not.toBe(firstBookingPayload.bookingRef);
  expect(secondBookingPayload.eventTitle).not.toBe(firstBookingPayload.eventTitle);
  expect(secondBookingPayload.ticketCount).toBe(2);
  console.log("Both booking references and event titles are different");

  // Open My Bookings and locate both cards by booking reference text only. 
  // Do not assume card order.
  await secondBookingConfirmationPage.clickViewMyBooking();
  await myBookingPage.bookingCardisVisible();

  await myBookingPage.verifyBookingCard(firstBookingPayload.bookingRef);

  await myBookingPage.verifyBookingCard(secondBookingPayload.bookingRef);

  // Confirm each matched card is visible and shows confirmed status.
  console.log(typeof myBookingPage.verifyBookingStatus);
  await myBookingPage.verifyBookingStatus(firstBookingRef);
  await myBookingPage.verifyBookingStatus(secondBookingRef);

  // On each card, confirm event title, ticket count text, and total text 
  // match the stored booking payload for that reference.
  await myBookingPage.verifyBookingCardDetails(firstBookingPayload);
  await myBookingPage.verifyBookingCardDetails(secondBookingPayload);


  // Open the first booking’s detail page from its matched card and
  //  confirm breadcrumb or header reference, main event title, customer email,
  //  payment summary tickets/total, and a numeric booking id.
  await myBookingPage.openBookingDetails(firstBookingRef);

  const firstBookingDetails =
    await viewBookingPage.getBookedEventDetails(
      firstBookingRef,
      firstEventTitle
    );

  expect(firstBookingDetails.bookingRef.trim())
    .toBe(firstBookingPayload.bookingRef);

  expect(firstBookingDetails.eventTitle.trim())
    .toBe(firstBookingPayload.eventTitle);

  expect(firstBookingDetails.customerEmail)
    .toBe(firstBookingPayload.customerEmail);

  expect(firstBookingDetails.fetchedticketCount.trim())
    .toBe('1');

  expect(firstBookingDetails.totalPrice)
    .toBe(firstBookingPayload.totalPrice);

  expect(firstBookingDetails.bookingId).toMatch(/^\d+$/);


  // Return to My Bookings, re-find the second booking by reference, 
  // open its detail page, and confirm title, tickets (2), total, and that 
  // the first booking’s reference does not appear by mistake.
 
  await bookingConfirmationPage.clickViewMyBooking();
  await myBookingPage.verifyBookingCard(secondBookingRef);
  await myBookingPage.openBookingDetails(secondBookingRef);
  const secondBookingDetails = await viewBookingPage.getBookedEventDetails(secondBookingRef, secondEventTitle);
  console.log("Second Booked Event Title is:" + secondBookingDetails.eventTitle);
  console.log("Second Booked reference number is:" + secondBookingDetails.bookingRef);
  console.log("Second Booked ticket count is:" + secondBookingDetails.fetchedticketCount);
  console.log("Second Booking total price is:" + secondBookingDetails.totalPrice);
  console.log("Second Booked customer email is:" + secondBookingDetails.customerEmail);
  
  // await expect(page.getByText(firstBookingRef, {
  //   exact: true
  // })).toHaveCount(0);
}
);
