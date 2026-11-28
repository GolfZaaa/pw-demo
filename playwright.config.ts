import { defineConfig, devices } from "playwright/test";

export const STORAGE_STATE = "playwright/.auth/user.json";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  use: {
    baseURL: "http://127.0.0.1:8080",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "on-first-retry",
  },
  projects: [
    // 1. รันไฟล์ Setup เพื่อล็อกอินก่อนเพื่อนเลย
    {
      name: "setup",
      testMatch: /.*\.setup\.ts/,
    },
     // 2. รันเทสทั้งหมด โดยผูกกับ setup และดึง storageState มาใช้
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        // ชี้เป้าว่าให้ดึงสถานะล็อกอินจากไฟล์นี้มาใช้
        storageState: STORAGE_STATE,
      },
      // สั่งให้รอรัน 'setup' ให้เสร็จก่อนเสมอ
      dependencies: ["setup"],
    },
  ],
  reporter: "html",
});
