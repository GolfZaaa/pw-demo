# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: flow-test.spec.ts >> E2E Flow >> Dashboard Tests >> Case 1: เพิ่มข้อมูลใน Dashboard
- Location: tests\flow-test.spec.ts:47:9

# Error details

```
Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - main [ref=e2]:
    - generic [ref=e3]:
      - heading "เข้าสู่ระบบ" [level=1] [ref=e4]
      - generic [ref=e5]:
        - generic [ref=e6]:
          - generic [ref=e7]: Username
          - textbox "กรอกชื่อผู้ใช้" [ref=e8]
        - generic [ref=e9]:
          - generic [ref=e10]: Password
          - textbox "กรอกรหัสผ่าน" [ref=e11]
        - button "Login" [ref=e12] [cursor=pointer]
  - generic:
    - generic:
      - heading "เพิ่มรายการใหม่" [level=3]
      - generic:
        - generic:
          - generic: ชื่อรายการ
          - textbox "ชื่อรายการ":
            - /placeholder: เช่น เตรียมแผนการทดสอบ...
        - generic:
          - generic: ความสำคัญ
          - combobox "ความสำคัญ":
            - option "High" [selected]
            - option "Medium"
            - option "Low"
        - generic:
          - button "ยกเลิก"
          - button "บันทึก"
```