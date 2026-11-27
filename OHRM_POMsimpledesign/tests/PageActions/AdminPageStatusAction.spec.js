const { AdminPageStatus } = require("../PageObjects/AdminPageStatusObject.spec");

class AdminStatusAction extends AdminPageStatus {
  async clickadmin() {
    await this.admintab.click();
    await this.page.waitForTimeout(1000);
  }

  async clickuserstatusdropdownarrow() {
    await this.statusscrollarrow.click();
    await this.page.waitForTimeout(1000);
  }

  async clickuserstatusdropdownvalueenable() {
    await this.usersdropdownvalueenabletatus.click();
    await this.page.waitForTimeout(1000);
  }

  async clicksearchbutton() {
    await this.searchbutton.click();
    await this.page.waitForTimeout(1000);
  }

  async getrecordfoundtextaftersearch() {
    await this.recordfoundtextaftersearch.waitFor({ state: 'visible', timeout: 15000 });
    return await this.recordfoundtextaftersearch.textContent();
  }

  async clickaddminaddbutton() {
    await this.adminaddbutton.click();
    await this.page.waitForTimeout(1000);
  }

  async filladduserrole(userRole = 'Admin') {
    await this.adduserrole.click();
    await this.page.getByRole('option', { name: userRole, exact: true }).click();
    await this.page.waitForTimeout(1000);
  }

  async filladdemployeename(employee_name) {
    await this.addemployeename.fill(employee_name);
    await this.page.getByRole('option', { name: employee_name, exact: true }).click();
    await this.page.waitForTimeout(1000);
  }

  async filladdstatus(status = 'Enabled') {
    await this.addstatus.click();
    await this.page.getByRole('option', { name: status, exact: true }).click();
    await this.page.waitForTimeout(1000);
  }

  async filladdusername(add_username) {
    await this.addusername.fill(add_username);
    await this.page.waitForTimeout(1000);
  }

  async filladdpassword(add_password) {
    await this.addpassword.fill(add_password);
    await this.page.waitForTimeout(1000);
  }

  async filladdconfirmpassword(add_confirmpassword) {
    await this.addconfirmpassword.fill(add_confirmpassword);
    await this.page.waitForTimeout(1000);
  }

  async clickaddsavebutton() {
    await this.addsavebutton.click();
    await this.page.waitForURL('**/admin/viewSystemUsers**', { timeout: 30000 });
    await this.page.waitForTimeout(1000);
  }

  async fillsearchusername(search_username) {
    await this.searchusername.waitFor({ state: 'visible', timeout: 15000 });
    await this.searchusername.fill(search_username);
    await this.page.waitForTimeout(1000);
  }

  async clicksearchbuttonsystemuser() {
    await this.searchbuttonsystemuser.click();
    const spinner = this.page.locator('.oxd-loading-spinner');
    if (await spinner.count() > 0) {
      await spinner.first().waitFor({ state: 'hidden', timeout: 15000 }).catch(() => { });
    }
    await this.page.waitForTimeout(1000);
  }

  async clickdeleteSystemUserlogo(username) {
    const btn = username ? this.getDeleteUserButton(username) : this.deleteSystemUserlogo;
    await btn.waitFor({ state: 'visible', timeout: 15000 });
    await btn.click();
    await this.page.waitForTimeout(1000);
  }

  async clickdeleteSystemUserlogoConfirmButton() {
    await this.deleteSystemUserlogoConfirmButton.waitFor({ state: 'visible', timeout: 15000 });
    await this.deleteSystemUserlogoConfirmButton.click();
    await this.page.waitForTimeout(1000);
  }
}

module.exports = { AdminStatusAction };