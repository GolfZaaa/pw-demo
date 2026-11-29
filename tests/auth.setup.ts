import test, { expect } from "playwright/test";
import { STORAGE_STATE } from "../playwright.config";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";


test('Authentication And Save Storage', async ({page}) => {

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    // 1.ไปหน้า Login
    await loginPage.goto();


    // 2.กรอก username | password ที่ถูกต้อง
    await loginPage.login('admin', 1234);


    // 3.ตรวจสอบว่ามีการเปลี่ยนหน้าไปยังหน้า Dashboard
    await expect(dashboardPage.dashboardPageContainer).toBeVisible();
    await expect(loginPage.loginPageContainer).toBeHidden();

     // 4.บันทึก Local Storage 
     // หมายเหตุ : ทำไมต้อง บันทึก Storage ที่ playwright เพราะ เบราวเซอร์เทสของ playwright ทำงานเหมือนโหมดไม่ระบุตัวตน 
     // จึ่งต้องให้ playwright บันทึก Storage State จะได้ไม่ต้อง Login ซ้ำเรื่อย ๆ
     await page.context().storageState({ path: STORAGE_STATE });
})