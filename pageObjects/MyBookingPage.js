const { expect } = require('@playwright/test');

class MyBookingPage {
    constructor(page) {
        this.page = page;
        this.bookingCards = page.getByTestId('booking-card');

    }
    async bookingCardisVisible() {
        await expect(this.bookingCards.first()).toBeVisible();
    }
    getBookingCardByRef(bookingRef) {
        return this.bookingCards.filter({
            hasText: bookingRef
        });
    }
    async verifyBookingCard(bookingRef) {
        const matchingCard = this.getBookingCardByRef(bookingRef);
        console.log('Booking ref:', bookingRef);
        console.log('Matching cards:', await matchingCard.count());
        await expect(matchingCard).toHaveCount(1);
        await expect(matchingCard).toBeVisible();

        return matchingCard;
    }

    async openBookingDetails(bookingRef) {
        const matchingCard = await this.verifyBookingCard(bookingRef);
        await matchingCard.getByRole('link', {
            name: 'View Details'
        }).click();
    }


}
module.exports = { MyBookingPage };