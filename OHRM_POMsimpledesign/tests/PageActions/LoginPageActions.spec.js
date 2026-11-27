const { LoginPageObject } = require('../PageObjects/LoginPageObject.spec.js');

class LoginAction extends LoginPageObject {
    async launchBrowser(url) {
        await this.page.goto(url);
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}

module.exports = { LoginAction };
