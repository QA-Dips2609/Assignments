const{expect}=require('@playwright/test');

class ViewBookingPage {
    constructor(page) {
        this.page = page;
        this.bookedEventTitle = page.getByRole('heading', {
    name: 'World Tech Summit',
    level: 1
});
        this.fetchedticketCount = page.getByText("Tickets",{ exact: true }).locator('..')
    .locator('span').nth(1);
        this.totalText = page.getByText("Total Paid",{ exact: true });
        this.customerEmail = page.getByText("Email",{ exact: true });

    }
    async getBookedEventDetails(bookingRef) {
        const bookingReference = this.page.locator('span.text-gray-900.font-mono')
            .filter({ hasText: bookingRef });
        return {
            eventTitle: await this.bookedEventTitle.innerText(),
            bookingRef: await bookingReference.innerText(),
            fetchedticketCount: await this.fetchedticketCount.textContent(),
            totalPrice: await this.totalText.textContent(),
            customerEmail: await this.customerEmail.textContent()
        };


    }

}

module.exports = { ViewBookingPage };