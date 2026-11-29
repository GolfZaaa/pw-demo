import test, { expect } from "playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";

test.describe("Dashboard Tests", () => {

    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;
    const NameData = "ข้อมูลทดสอบ"

    test.beforeEach( async ({page}) => {
      loginPage = new LoginPage(page);
      dashboardPage = new DashboardPage(page);
      await loginPage.goto();
    })

    // Test Case 1 : การเพิ่มข้อมูลใน Dashboard
    test("Case 1: เพิ่มข้อมูลใน Dashboard", async ({ page }) => {
      await dashboardPage.addData(NameData,"Low")
      // ตรวจสอบว่า Modal ปิดหลังทำการเพิ่มข้อมูลเรียบร้อยแล้ว
      await expect(page.locator(".modal-overlay")).not.toHaveClass(/open/);
      // ตรวจสอบว่ามีข้อมูลที่เพิ่มขึ้นมาในตารางแล้ว
      await expect(dashboardPage.checkTable).toContainText(NameData);
    });

    // Test Case 2 : การยกเลิกการเพิ่มข้อมูลใน Dashboard กรณีใส่ข้อมูลแล้ว
    test("Case 2: ยกเลิกการเพิ่มข้อมูลใน Dashboard กรณีใส่ข้อมูลแล้ว", async ({
      page,
    }) => {
      await dashboardPage.cancelHaveData(NameData,"High");
    });

    // Test Case 3 : การยกเลิกการเพิ่มข้อมูลใน Dashboard กรณีไม่ใส่ข้อมูล
    test("Case 3 : ยกเลิกการเพิ่มข้อมูลใน Dashboard กรณีไม่ใส่ข้อมูล", async ({
      page,
    }) => {
      await dashboardPage.cancel();
    });

    // Test Case 4 : การลบข้อมูลใน Dashboard
    test("Case 4 : การลบข้อมูลใน Dashboard", async ({ page }) => {

      await dashboardPage.addData(NameData,"Low");
      await expect(dashboardPage.checkTable).toContainText(NameData);
      await dashboardPage.deleteData(NameData);
      await expect(dashboardPage.checkTable).not.toContainText(NameData);
    });

    // Test Case 5 : การออกจากระบบ
    test("Case 5 : การออกจากระบบ", async ({ page}) => {
      await dashboardPage.logout();
      await expect(loginPage.loginPageContainer).toBeVisible();
      await expect(dashboardPage.dashboardPageContainer).toBeHidden();

      // ตรวจสอบว่า Token ถูกลบออกจาก Local Storage แล้ว
      const token = await page.evaluate(() => localStorage.getItem("token"));
      expect(token).toBeNull();
    })
  });
