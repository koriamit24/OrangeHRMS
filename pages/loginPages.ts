
//https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

import { Page, expect } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput;
    readonly passwordInput;
    readonly loginButton;
    readonly errorMessage;

    constructor(page: Page) {
        this.page = page;

        // Locators
        this.usernameInput = page.locator("//input[@name='username']");
        this.passwordInput = page.locator("//input[@name='password']");
        this.loginButton = page.locator("//button[@type='submit']");
        this.errorMessage = page.locator("//div[@class='oxd-alert-content oxd-alert-content--error']");
        // comment test 

    }
    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();

    }
    async assertLogin(expectedMessage: string) {
        await expect(this.errorMessage).toContainText(expectedMessage);

    }
}