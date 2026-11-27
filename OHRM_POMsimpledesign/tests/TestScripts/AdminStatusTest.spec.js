const { test, expect } = require('@playwright/test');
const { LoginAction } = require('../PageActions/LoginPageActions.spec.js');
const { AdminStatusAction } = require('../PageActions/AdminPageStatusAction.spec.js');

test.describe('Admin Tests', () => {
    test('Valid login test with admin role search', async ({ page }) => {
        const loginAction = new LoginAction(page);
        const adminActionstatus = new AdminStatusAction(page);

        await loginAction.launchBrowser('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        await loginAction.login('admin', 'admin123');

        await adminActionstatus.clickadmin();
        await adminActionstatus.clickuserstatusdropdownarrow();
        await adminActionstatus.clickuserstatusdropdownvalueenable();
        await adminActionstatus.clicksearchbutton();
        await adminActionstatus.getrecordfoundtextaftersearch();

        const recordFoundText = await adminActionstatus.getrecordfoundtextaftersearch();
        expect(recordFoundText).toMatch(/Records? Found/);
    });
}); 