# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: flow-test.spec.ts >> E2E Flow >> Authentication Tests >> Case 2: Login สำเร็จ
- Location: tests\flow-test.spec.ts:29:9

# Error details

```
Error: expect(locator).toBeHidden() failed

Locator:  locator('#dashboard-page')
Expected: hidden
Received: visible
Timeout:  5000ms

Call log:
  - Expect "toBeHidden" locator('#dashboard-page') with timeout 5000ms
  - waiting for locator('#dashboard-page')
    14 × locator resolved to <div id="dashboard-page" class="page active">…</div>
       - unexpected value "visible"

```

```yaml
- banner:
  - text: BORNTODEV DASHBOARD
  - button "ออกจากระบบ"
- heading "รายการทั้งหมด" [level=2]
- button "+ เพิ่มรายการ"
- table:
  - rowgroup
  - rowgroup
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test.describe('E2E Flow', () => {
  4  | 
  5  |     // ก่อนเริ่มทุก Test Case ให้ไปที่หน้าเว็ปก่อนเสมอ
  6  |     test.beforeEach(async ({ page }) => {
  7  |         await page.goto("http://127.0.0.1:8080");
  8  |     });
  9  | 
  10 |     // Test Case 1 : การเข้าสู่ระบบ 
  11 |     test.describe('Authentication Tests', () => {
  12 | 
  13 |         test('Case 1: Login ไม่สำเร็จ', async ({ page }) => {
  14 |             // กรอก username | password ผิด
  15 |             await page.getByTestId('user-input').fill('FakeUser');
  16 |             await page.getByTestId('password-input').fill('12355');
  17 |             
  18 |             // ✅ แก้ไขเป็น btn-login หรือ getByTestId('btn-login')
  19 |             await page.click('.btn-login');
  20 | 
  21 |             // ตรวจสอบว่า error message แสดงผล
  22 |             const errorMessage = page.locator('.error-message');
  23 |             await expect(errorMessage).toBeVisible();
  24 | 
  25 |             // เช็คข้อความว่าตรงกับที่ระบบต้องการไหม
  26 |             await expect(errorMessage).toContainText('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
  27 |         });
  28 | 
  29 |         test('Case 2: Login สำเร็จ', async ({ page }) => {
  30 |             // กรอก username | password ที่ถูกต้อง
  31 |             await page.getByTestId('user-input').fill('admin');
  32 |             await page.getByTestId('password-input').fill('1234');
  33 |             await page.click('.btn-login');
  34 | 
  35 |             // ตรวจสอบว่าเข้าหน้า Dashboard สำเร็จ
  36 |             await expect(page.locator('.brand-title')).toHaveText('BORNTODEV DASHBOARD');
> 37 |             await expect(page.locator('#dashboard-page')).toBeHidden();
     |                                                           ^ Error: expect(locator).toBeHidden() failed
  38 |             await expect(page.locator('#login-page')).toBeVisible();
  39 |         });
  40 |     });
  41 | });
```