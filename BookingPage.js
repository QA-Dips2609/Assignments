const{expect}=require('@playwright/test');

class BookingPage {
    constructor(page) {
        this.page = page;
        this.eventTitle = page.locator('h1').first();
        this.ticketCount = page.locator('#ticket-count');
        this.fullName = page.getByLabel('Full Name');
        this.email = page.locator("#customer-email");
        this.phone = page.getByPlaceholder('+91 98765 43210');
        this.confirmBooking = page.locator(".confirm-booking-btn");
        this.increaseTicket = page.getByRole('button', { name: '+' });
    }
    async getEventTitle() {
        return this.eventTitle.innerText();
    }
    
    async increaseTicketCount() {
    await this.increaseTicket.click();
}

    async verifyTicketCount(expectedCount) {
        await expect(this.ticketCount).toHaveText(String(expectedCount));
    }
    async fillBookingDetails(name, email, phone) {
        await this.fullName.fill(name);
        await this.email.fill(email);
        await this.phone.fill(phone);
    }
    async confirmBookingDetails() {
        await this.confirmBooking.click();
    }
}

module.exports = { BookingPage };