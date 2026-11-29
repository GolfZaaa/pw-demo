import { Page } from "playwright/test";



export class DashboardPage {
    constructor(public page:Page) {}
    
    get addButton() { return this.page.locator(".btn-add")};
    get itemNameInput() { return this.page.getByTestId("item-name")};
    get itemDropdown() { return this.page.getByTestId("item-dropdown")};
    get saveButton() { return this.page.locator(".btn-primary")};
    get cancelButton() {return this.page.locator(".btn-secondary")};
    get dashboardPageContainer() { return this.page.locator("#dashboard-page")};
    get deleteButton() {return this.page.locator(".btn-delete")};
    get checkTable() {return this.page.locator(".items-table")};
    get logOut() {return this.page.locator(".logout-btn")};


    async addData(nameData:string,dropdown:string){
        await this.addButton.click();
        await this.itemNameInput.fill(nameData);
        await this.itemDropdown.selectOption(dropdown);
        await this.saveButton.click();
    };

    async deleteData(nameData:string){
        await this.page.locator("tr",{hasText:nameData}).locator(".btn-delete").click();

    };

    async cancelHaveData(nameData:string,dropdown:string){
        await this.addButton.click();
        await this.itemNameInput.fill(nameData);
        await this.itemDropdown.selectOption(dropdown);
        await this.cancelButton.click();
    };

    async cancel(){
        await this.addButton.click();
        await this.cancelButton.click();
    };

    async logout(){
        await this.logOut.click();
    }
}