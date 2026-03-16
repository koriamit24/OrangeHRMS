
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
        this.passwordInput=page.locator("//input[@name='password']");
        this.loginButton=page.locator("//button[@type='submit']");
        this.errorMessage=page.locator("//div[@class='oxd-alert-content oxd-alert-content--error']");
       // comment test 
        
    }}


    