import test, { expect } from "playwright/test";

    // เป็นการบอกให้ Playwright ว่า Test Case Login นี้ไม่ต้องใช้ Storage State ที่บันทึกไว้จากไฟล์ .auth/user.json
    test.use({ storageState: { cookies: [], origins: [] } });

    test.describe("E2E Flow", () => {
    // ก่อนเริ่มทุก Test Case ให้ไปที่หน้าเว็ปก่อนเสมอ
    test.beforeEach(async ({ page }) => {
    await page.goto("http://127.0.0.1:8080");
    });

  // Test Case 1 : การเข้าสู่ระบบ
  test.describe("Authentication Tests", () => {
    test("Case 1: Login ไม่สำเร็จ", async ({ page }) => {
      // กรอก username | password ผิด
      await page.getByTestId("user-input").fill("FakeUser");
      await page.getByTestId("password-input").fill("12355");

      // ✅ แก้ไขเป็น btn-login หรือ getByTestId('btn-login')
      await page.click(".btn-login");

      // ตรวจสอบว่า error message แสดงผล
      const errorMessage = page.locator(".error-message");
      await expect(errorMessage).toBeVisible();

      // เช็คข้อความว่าตรงกับที่ระบบต้องการไหม

      await expect(errorMessage).toContainText(
        "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง",
      );
    });

    test("Case 2: Login สำเร็จ", async ({ page }) => {
      // กรอก username | password ที่ถูกต้อง
      await page.getByTestId("user-input").fill("admin");
      await page.getByTestId("password-input").fill("1234");
      await page.click(".btn-login");

      // ตรวจสอบว่าเข้าหน้า Dashboard สำเร็จ
      await expect(page.locator(".brand-title")).toHaveText(
        "BORNTODEV DASHBOARD",
      );
      await expect(page.locator("#dashboard-page")).toBeVisible();
      await expect(page.locator("#login-page")).toBeHidden();
    });
  });
});
