import { Page } from "playwright/test";



export class DashboardPage {
    constructor(public page:Page) {}
    
    get addButton() { return this.page.locator(".btn-add")};
    get itemNameInput() { return this.page.getByTestId("item-name")};
    get itemDropdown() { return this.page.getByTestId("item-dropdown").selectOption("Low")};
    get saveButton() { return this.page.locator(".btn-primary")};
    get cancelButton() {return this.page.locator(".btn-secondary")};

}