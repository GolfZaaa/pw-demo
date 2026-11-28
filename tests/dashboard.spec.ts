import test, { expect } from "playwright/test";

test.describe("Dashboard Tests", () => {
  test.describe("E2E Flow", () => {
    // ก่อนเริ่มทุก Test Case ให้ไปที่หน้าเว็ปก่อนเสมอ
    test.beforeEach(async ({ page }) => {
      await page.goto("http://127.0.0.1:8080");
    });
    // Test Case 1 : การเพิ่มข้อมูลใน Dashboard
    test("Case 1: เพิ่มข้อมูลใน Dashboard", async ({ page }) => {
      await page.click(".btn-add");
      await page.getByTestId("item-name").fill("ข้อมูลทดสอบ1");
      await page.getByTestId("item-dropdown").selectOption("Low");
      await page.click(".btn-primary");
      // ตรวจสอบว่า Modal ปิดหลังทำการเพิ่มข้อมูลเรียบร้อยแล้ว
      await expect(page.locator(".modal-overlay")).not.toHaveClass(/open/);
      // ตรวจสอบว่ามีข้อมูลที่เพิ่มขึ้นมาในตารางแล้ว
      await expect(page.locator(".items-table")).toContainText("ข้อมูลทดสอบ1");
    });

    // Test Case 2 : การยกเลิกการเพิ่มข้อมูลใน Dashboard กรณีใส่ข้อมูลแล้ว
    test("Case 2: ยกเลิกการเพิ่มข้อมูลใน Dashboard กรณีใส่ข้อมูลแล้ว", async ({
      page,
    }) => {
      await page.click(".btn-add");
      await page.getByTestId("item-name").fill("ข้อมูลทดสอบ2");
      await page.getByTestId("item-dropdown").selectOption("Medium");
      await page.click(".btn-secondary");
    });

    // Test Case 3 : การยกเลิกการเพิ่มข้อมูลใน Dashboard กรณีไม่ใส่ข้อมูล
    test("Case 3 : ยกเลิกการเพิ่มข้อมูลใน Dashboard กรณีไม่ใส่ข้อมูล", async ({
      page,
    }) => {
      await page.click(".btn-add");
      await page.click(".btn-secondary");
    });

    // Test Case 4 : การลบข้อมูลใน Dashboard
    test("Case 4 : การลบข้อมูลใน Dashboard", async ({ page }) => {

      const itemName = "ข้อมูลทดสอบ1";

      await page.click(".btn-add");
      await page.getByTestId("item-name").fill(itemName);
      await page.getByTestId("item-dropdown").selectOption("Low");
      await page.click(".btn-primary");
      // ตรวจสอบว่า Modal ปิดหลังทำการเพิ่มข้อมูลเรียบร้อยแล้ว
      await expect(page.locator(".modal-overlay")).not.toHaveClass(/open/);
      // ตรวจสอบว่ามีข้อมูลที่เพิ่มขึ้นมาในตารางแล้ว
      await expect(page.locator(".items-table")).toContainText(itemName);
      await page
        .locator("tr", { hasText: itemName })
        .locator(".btn-delete")
        .click();
    });

    // Test Case 5 : การออกจากระบบ
    test("Case 5 : การออกจากระบบ", async ({ page}) => {
      await page.click(".logout-btn");
      await expect(page.locator("#login-page")).toBeVisible();
      await expect(page.locator("#dashboard-page")).toBeHidden();

      // ตรวจสอบว่า Token ถูกลบออกจาก Local Storage แล้ว
      const token = await page.evaluate(() => localStorage.getItem("token"));
      expect(token).toBeNull();
    })
  });
});
