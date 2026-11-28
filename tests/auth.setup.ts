import test, { expect } from "playwright/test";
import { STORAGE_STATE } from "../playwright.config";


test('Authentication And Save Storage', async ({page}) => {
    // 1.ไปหน้า Login
    await page.goto("http://127.0.0.1:8080");

    // 2.กรอก username | password ที่ถูกต้อง
    await page.getByTestId('user-input').fill('admin');
    await page.getByTestId('password-input').fill('1234');
    await page.click('.btn-login');

    // 3.ตรวจสอบว่ามีการเปลี่ยนหน้าไปยังหน้า Dashboard
     await expect(page.locator('#dashboard-page')).toBeVisible();
     await expect(page.locator('#login-page')).toBeHidden();

     // 4.บันทึก Local Storage 
     // หมายเหตุ : ทำไมต้อง บันทึก Storage ที่ playwright เพราะ เบราวเซอร์เทสของ playwright ทำงานเหมือนโหมดไม่ระบุตัวตน 
     // จึ่งต้องให้ playwright บันทึก Storage State จะได้ไม่ต้อง Login ซ้ำเรื่อย ๆ
     await page.context().storageState({ path: STORAGE_STATE });
})