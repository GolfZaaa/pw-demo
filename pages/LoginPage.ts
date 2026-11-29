import { Page } from "playwright/test";


export class LoginPage {
    constructor(public page:Page) {}

    get usernameInput() { return this.page.getByTestId("user-input"); }
    get passwordInput() { return this.page.getByTestId("password-input")};
    get loginButton() { return this.page.locator(".btn-login")};
    get errorMessage() { return this.page.locator(".error-message")};
    get loginPageContainer() { return this.page.locator("#login-page")};

    async login(username: string, password: number) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password.toString());
        await this.loginButton.click();
    }

     async goto() {
        await this.page.goto("http://127.0.0.1:8080");
    }
}