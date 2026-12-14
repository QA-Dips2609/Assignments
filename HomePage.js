class HomePage{
    constructor(page)
    {
        this.page=page;
        this.browseEventlink=page.getByRole('link', { name: /Browse Events →/, exact: true });
    }
    async clickonBrowseEvent()
    {
        await this.browseEventlink.click();
    }
}
module.exports={HomePage};