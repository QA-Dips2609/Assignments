const{expect}=require('@playwright/test');

class EventsPage{
    constructor(page)
    {
        this.page=page;
        this.heading=page.getByText('Upcoming Events');
        this.searchbox=page.getByPlaceholder('Search events, venues…');
        this.conferenceComboBox=page.getByRole('combobox').nth(0);
        this.cityComboBox=page.getByRole('combobox').nth(1);

        this.eventcard=page.getByTestId('event-card');
        this.cardTitle =this.eventcard.locator('h3');
        this.bookNowButton=this.eventcard.locator('#book-now-btn');
        //this.Eventsheading=page.locator("#nav-events");
    }
    async searchEvent(searchValue,eventType,city)
    {
        await expect(this.heading).toBeVisible();
            await this.searchbox.fill(searchValue);
            await this.conferenceComboBox.selectOption({ label: eventType });
            await this.cityComboBox.selectOption(city);

    }

    async eventIsVisible(containText)
    {

    const matchingCard = this.eventcard.filter({
        hasText: containText
    });

    await expect(matchingCard).toBeVisible();
    await expect(matchingCard).toHaveCount(1);
    }

    async getCardTitle()
    {
        return this.cardTitle.first().innerText();
    }

    getEventCard(eventTitle) {
    return this.eventcard.filter({
        has: this.page.getByRole('heading', {
            name: eventTitle,
            exact: true
        })
    });
}

    async clickBookNow(eventTitle ) {
    //     const eventCard = this.page.locator('article')
    //     .filter({ has: this.page.getByRole('heading', {
    //         name: eventTitle
    //     }) });

    // await eventCard.getByRole('link', { name: 'Book Now' }).click();
    const bookNowLink = this.getEventCard(eventTitle)
        .getByRole('link', { name: 'Book Now' });

    await expect(bookNowLink).toBeVisible();
    await expect(bookNowLink).toHaveAttribute('href', /\/events\/\d+/);

    await bookNowLink.click();

    await expect(this.page).toHaveURL(/\/events\/\d+$/);    
    }
}
module.exports={EventsPage};