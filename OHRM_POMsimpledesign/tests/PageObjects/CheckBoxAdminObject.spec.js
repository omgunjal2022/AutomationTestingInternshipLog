const BaseClass = require('../BaseLibrary/BaseClass.spec.js');

class CheckBoxAdminObject extends BaseClass {
  constructor(page) {
    super(page);

    this.adminMenuLink = this.page.locator("//span[text()='Admin']//parent::a");
    this.usernameSearchInput = this.page.locator("//label[text()='Username']//parent::div//following-sibling::div//input");
    this.userRoleDropdown = this.page.locator("//label[text()='User Role']//following::i[1]");
    this.dropdownOption = (role) => this.page.getByRole('option', { name: role, exact: true });
    this.searchButton = this.page.locator("//button[normalize-space()='Search']");

    this.userRows = this.page.locator(".oxd-table-body .oxd-table-row");
    this.firstCheckbox = this.page.locator('.oxd-table-body .oxd-table-row label').first();

    this.deleteSelectedButton = this.page.locator("//button[normalize-space()='Delete Selected']");
    this.yesDeleteButton = this.page.locator("//button[normalize-space()='Yes, Delete']");
    this.successToast = this.page.locator("//div[contains(@class,'oxd-toast--success')]");
  }
}

module.exports = { CheckBoxAdminObject };