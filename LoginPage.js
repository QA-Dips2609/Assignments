class LoginPage {
    constructor(page) {
        this.page=page;
        this.userName = page.locator('#email');
        this.password = page.getByLabel('Password');
        this.logInBtn = page.locator('#login-btn');
    }
async goTo()
{
    await this.page.goto("https://eventhub.rahulshettyacademy.com");
}
    async validLogin(username,password) {
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.logInBtn.click();
    }
}

module.exports={LoginPage};