const { expect } = require('@playwright/test');

class BookingConfirmationPage {
    constructor(page) {
        this.page = page;
        this.bookingRef = page.locator(".booking-ref");
        this.viewBooking = page.getByRole('link', { name: "View My Bookings" });
        this.total = page.getByText('Total', { exact: true })
            .locator('..');

    }
    async getBookingRef() {

        await expect(this.bookingRef).toBeVisible();
        return (await this.bookingRef.innerText()).trim();
    }
    async getTotal() {
        await expect(this.total).toBeVisible();
        return (await this.total.innerText()).trim();
    }
    async clickViewMyBooking() {
        await this.viewBooking.click();
    }

}

module.exports = { BookingConfirmationPage };