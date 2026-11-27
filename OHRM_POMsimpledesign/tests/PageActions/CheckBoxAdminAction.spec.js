const { CheckBoxAdminObject } = require('../PageObjects/CheckBoxAdminObject.spec.js');

class CheckBoxAdminAction extends CheckBoxAdminObject {
  async navigateToAdmin() {
    await this.adminMenuLink.click();
    await this.page.waitForURL(/.*viewSystemUsers/);
  }

  async enterUsername(username) {
    await this.usernameSearchInput.fill(username);
  }

  async selectUserRole(role) {
    await this.userRoleDropdown.click();
    await this.dropdownOption(role).click();
  }

  async clickSearch() {
    await this.searchButton.click();
    // await this.page.locator('.oxd-loading-spinner').waitFor({ state: 'detached' }).catch(() => {});
  }

  async selectFirstCheckbox() {
    await this.firstCheckbox.click();
    // await this.deleteSelectedButton.waitFor({ state: 'visible' });
  }

  async clickDelete() {
    await this.deleteSelectedButton.click();
  }

  async confirmDelete() {
    await this.yesDeleteButton.click();
  }

  async getSuccessToastMessage() {
    await this.successToast.waitFor({ state: 'visible', timeout: 10000 });
    return await this.successToast.textContent();
  }
}

module.exports = { CheckBoxAdminAction };