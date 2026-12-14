const { LoginPage } = require('../pageObjects/LoginPage');
const{HomePage}=require('../pageObjects/HomePage');
const{EventsPage}=require('../pageObjects/EventsPage');
const{BookingPage}=require('../pageObjects/BookingPage');
const { BookingConfirmationPage } = require('../pageObjects/BookingConfirmationPage');
const{MyBookingPage}=require('../pageObjects/MyBookingPage');
const{ViewBookingPage}=require('../pageObjects/ViewBookingPage');

class POManager
{
    constructor(page)
    {
        this.page=page;
       this.loginPage = new LoginPage(page);
        this.homePage=new HomePage(page);
        this.eventsPage=new EventsPage(page);
        this.bookingPage=new BookingPage(page);
        this.bookingConfirmationPage=new BookingConfirmationPage(page);
        this.myBookingPage=new MyBookingPage(page);
        this.viewBookingPage=new ViewBookingPage(page);
    }
    getLoginPage()
    {
        return this.loginPage;
    }
    getHomePage()
    {
        return this.homePage;
    }
    getEventsPage()
    {
        return this.eventsPage;

    }
    getBookingPage()
    {
        return this.bookingPage;
        
    }
    getBookingConfirmationPage()
    {
        return this.bookingConfirmationPage;
        
    }
    getMyBookingPage()
    {
        return this.myBookingPage;
        
    }
    getViewBookingPage()
    {
        return this.viewBookingPage;
    }
}

module.exports={POManager};