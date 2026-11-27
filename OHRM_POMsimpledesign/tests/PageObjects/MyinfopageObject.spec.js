const BaseClass = require("../BaseLibrary/BaseClass.spec");

class MyinfopageObject extends BaseClass {
    constructor(page) {
        super(page);
        this.Myinfo = this.page.locator("//span[text()='My Info']//parent::a");
        this.personalDetail = this.page.locator("//a[contains(text(),'Personal Details')]");
        this.firstname = this.page.locator("//input[@name='firstName' or contains(@class,'orangehrm-firstname')]");
        this.mname = this.page.locator("//input[@name='middleName' or contains(@class,'orangehrm-middlename')]");
        this.lname = this.page.locator("//input[@name='lastName' or contains(@class,'orangehrm-lastname')]");
        this.savebutton = this.page.locator("//input[@name='firstName']/ancestor::form//button[@type='submit']");
        this.saveSuccessToast = this.page.locator("//div[contains(@class,'oxd-toast--success')]");
    }
}

module.exports = { MyinfopageObject };