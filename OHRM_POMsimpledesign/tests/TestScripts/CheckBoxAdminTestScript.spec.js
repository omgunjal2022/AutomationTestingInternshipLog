const { test, expect } = require('@playwright/test');
const { LoginAction } = require('../PageActions/LoginPageActions.spec.js');
const { CheckBoxAdminAction } = require('../PageActions/CheckBoxAdminAction.spec.js');

test.describe('Admin User Deletion', () => {
  test('Delete First ESS User Using Checkbox', async ({ page }) => {
    const loginAction = new LoginAction(page);
    const adminAction = new CheckBoxAdminAction(page);

    await loginAction.launchBrowser('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginAction.login('Admin', 'admin123');

    await adminAction.navigateToAdmin();
    await adminAction.enterUsername('Omkar');
    await adminAction.selectUserRole('Admin');
    await adminAction.clickSearch();

    await expect(adminAction.userRows.first()).toBeVisible();
    await adminAction.selectFirstCheckbox();
    await adminAction.clickDelete();
    await adminAction.confirmDelete();

    const message = await adminAction.getSuccessToastMessage();
    expect(message).toContain('Success');
  });
});