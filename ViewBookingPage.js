const { expect } = require('@playwright/test');

class ViewBookingPage {
    constructor(page) {
        this.page = page;
        this.bookedEventTitle = page.getByRole('heading', {
            name: 'World Tech Summit',
            level: 1
        });
        this.fetchedticketCount = page.getByText("Tickets", { exact: true }).locator('..')
            .locator('span').nth(1);
        this.total = this.page.getByText('Total Paid', { exact: true })
            .locator('..')
            .locator('..');
        this.email = this.page.getByText('Email', { exact: true })
            .locator('..')
            .locator('..');
        this.bookingId = page.getByText(/^#\d+$/, { exact: true });
    }
    async getTotal() {
        await expect(this.total).toBeVisible();
        const summaryText = await this.total.innerText();

        const amounts = summaryText.match(/\$[\d,]+(?:\.\d{2})?/g);

        if (!amounts || amounts.length === 0) {
            throw new Error('Total price not found in payment summary');
        }

        return amounts[amounts.length - 1].trim();
    }
    async getEmail() {
        await expect(this.email).toBeVisible();
        const detailsText = await this.email.innerText();

        const emailMatch = detailsText.match(
            /[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}/
        );

        if (!emailMatch) {
            throw new Error('Customer email not found');
        }

        return emailMatch[0];
    }

    async getBookedEventDetails(bookingRef, eventTitle) {
        const bookingReference = this.page.locator('span.text-gray-900.font-mono')
            .filter({ hasText: bookingRef });
        return {
            eventTitle: await this.page.getByRole('heading', {
                name: eventTitle,
                level: 1
            }).innerText(),
            bookingRef: await bookingReference.innerText(),
            fetchedticketCount: (await this.fetchedticketCount.textContent()).trim(),
            totalPrice: await this.getTotal(),
            customerEmail: await this.getEmail(),
            bookingId:await expect(this.bookingId).toHaveText(/^#\d+$/)
        };


    }

}

module.exports = { ViewBookingPage };