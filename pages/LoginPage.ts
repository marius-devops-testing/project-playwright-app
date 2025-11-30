import { expect, type Locator, type Page }  from '@playwright/test';

export class LoginPage {
    /* Locators */
    private readonly page: Page;
    private readonly inputUsername: Locator;
    private readonly inputPassword: Locator;
    private readonly loginButton: Locator;
    private readonly errorMessage: Locator;
    private readonly errorButton: Locator;
    private readonly errorBackgroundColor: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inputUsername = page.locator('[data-test="username"]');
        this.inputPassword = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorMessage = page.locator('[data-test="error"]');
        this.errorButton = page.locator('[data-test="error-button"]');
        this.errorBackgroundColor = page.locator('.error-message-container');
    }

    /* Methodes */

    async login(username: string, password: string) {
        await this.inputUsername.fill(username);
        await this.inputPassword.fill(password);
        await this.loginButton.click();
    }

    async verifyUserLogin(inventoryUri: string) {
        await expect(this.page).toHaveURL(inventoryUri);
    }

    async VerifyUserLoginErrorMessage(uri: string, message: string) {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.page).toHaveURL(uri);
        await expect(this.errorMessage).toHaveText(message);
        await expect(this.errorButton).toBeVisible();
        await expect(this.errorBackgroundColor).toHaveCSS('background-color', 'rgb(226, 35, 26)');
    }

    async VerifyUserLogout(uri: string) {
        await expect(this.page).toHaveURL(uri);
        await expect(this.inputUsername).toBeEmpty();
        await expect(this.inputPassword).toBeEmpty();
        await expect(this.loginButton).toBeVisible();
        await expect(this.loginButton).toBeEnabled();
    }
}