
export class LoginPage {

  constructor(page) {
    this.page = page;

    this.loginLink = '#login2';
    this.usernameInput = '#loginusername';
    this.passwordInput = '#loginpassword';
    this.loginButton = '//button[normalize-space()="Log in"]';

    this.loggedInUser = '#nameofuser';
  }

  async gotoLoginPage() {
    await this.page.goto('/');
  }

  async login(username, password) {

    await this.page.locator(this.loginLink).click();

    await this.page.locator(this.usernameInput).fill(username);

    await this.page.locator(this.passwordInput).fill(password);

    await this.page.locator(this.loginButton).click();

    // Wait until successful login is visible
    await this.page.locator(this.loggedInUser).waitFor({
      state: 'visible',
      timeout: 10000
    });
  }
}
