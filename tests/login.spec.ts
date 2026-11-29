import test, { expect } from "playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";

    // เป็นการบอกให้ Playwright ว่า Test Case Login นี้ไม่ต้องใช้ Storage State ที่บันทึกไว้จากไฟล์ .auth/user.json
    test.use({ storageState: { cookies: [], origins: [] } });

  
  // Test Case 1 : การเข้าสู่ระบบ
  test.describe("Authentication Tests", () => {

    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;

    test.beforeEach( async ({ page }) => {
      loginPage = new LoginPage(page);
      dashboardPage = new DashboardPage(page);
      await loginPage.goto();
    })
    

    test("Case 1: Login ไม่สำเร็จ", async () => {
      // กรอก username | password ผิด
      await loginPage.login("FakeUser", 12355);

      // ตรวจสอบว่า error message แสดงผล
      await expect(loginPage.errorMessage).toBeVisible();

      // เช็คข้อความว่าตรงกับที่ระบบต้องการไหม
      await expect(loginPage.errorMessage).toContainText(
        "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง",
      );
    });

    test("Case 2: Login สำเร็จ", async ({ page }) => {

      await loginPage.login("admin", 1234);

      // ตรวจสอบว่าเข้าหน้า Dashboard สำเร็จ
      await expect(page.locator(".brand-title")).toHaveText(
        "BORNTODEV DASHBOARD",
      );
      await expect(dashboardPage.dashboardPageContainer).toBeVisible();
      await expect(loginPage.loginPageContainer).toBeHidden();
    });
  });