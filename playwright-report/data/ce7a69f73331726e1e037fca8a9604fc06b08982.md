# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: form-submission.spec.js >> authenticate
- Location: tests\form-submission.spec.js:6:1

# Error details

```
Error: locator.fill: Error: strict mode violation: locator('input') resolved to 15 elements:
    1) <input required="" type="text" id="firstName" autocomplete="off" placeholder="First Name" class=" mr-sm-2 form-control"/> aka getByRole('textbox', { name: 'First Name' })
    2) <input required="" type="text" id="lastName" autocomplete="off" placeholder="Last Name" class=" mr-sm-2 form-control"/> aka getByRole('textbox', { name: 'Last Name' })
    3) <input type="text" id="userEmail" autocomplete="off" class="mr-sm-2 form-control" placeholder="name@example.com" pattern="^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$"/> aka getByRole('textbox', { name: 'name@example.com' })
    4) <input required="" type="radio" value="Male" name="gender" id="gender-radio-1" class="form-check-input"/> aka getByRole('radio', { name: 'Male', exact: true })
    5) <input required="" type="radio" name="gender" value="Female" id="gender-radio-2" class="form-check-input"/> aka getByRole('radio', { name: 'Female' })
    6) <input required="" type="radio" value="Other" name="gender" id="gender-radio-3" class="form-check-input"/> aka getByRole('radio', { name: 'Other' })
    7) <input required="" type="text" pattern="\d*" minlength="10" maxlength="10" id="userNumber" autocomplete="off" placeholder="Mobile Number" class=" mr-sm-2 form-control"/> aka getByRole('textbox', { name: 'Mobile Number' })
    8) <input type="text" value="15 Dec 2026" class="form-control" id="dateOfBirthInput"/> aka locator('#dateOfBirthInput')
    9) <input value="" type="text" tabindex="0" role="combobox" autocorrect="off" autocomplete="off" id="subjectsInput" spellcheck="false" aria-haspopup="true" autocapitalize="none" aria-expanded="false" aria-autocomplete="list" aria-activedescendant="" class="subjects-auto-complete__input" aria-describedby="react-select-2-placeholder"/> aka locator('#subjectsInput')
    10) <input value="1" type="checkbox" id="hobbies-checkbox-1" class="form-check-input"/> aka getByRole('checkbox', { name: 'Sports' })
    ...

Call log:
  - waiting for locator('input')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link:
      - /url: https://demoqa.com
  - generic [ref=e6]:
    - generic [ref=e9]:
      - generic [ref=e10]: Elements
      - generic [ref=e22]:
        - generic [ref=e23] [cursor=pointer]: Forms
        - list [ref=e36]:
          - listitem [ref=e37] [cursor=pointer]:
            - link "Practice Form" [ref=e38]:
              - /url: /automation-practice-form
      - generic [ref=e41]: Alerts, Frame & Windows
      - generic [ref=e53]: Widgets
      - generic [ref=e66]: Interactions
      - generic [ref=e78]: Book Store Application
    - generic [ref=e91]:
      - heading "Practice Form" [level=1] [ref=e92]
      - heading "Student Registration Form" [level=5] [ref=e93]
      - generic [ref=e94]:
        - generic [ref=e95]:
          - generic [ref=e96]: Name
          - textbox "First Name" [ref=e99]
          - textbox "Last Name" [ref=e101]
        - generic [ref=e102]:
          - generic [ref=e103]: Email
          - textbox "name@example.com" [ref=e106]
        - generic [ref=e107]:
          - generic [ref=e108]: Gender
          - generic [ref=e109]:
            - generic [ref=e110]:
              - radio "Male" [ref=e111]
              - generic [ref=e112]: Male
            - generic [ref=e113]:
              - radio "Female" [ref=e114]
              - generic [ref=e115]: Female
            - generic [ref=e116]:
              - radio "Other" [ref=e117]
              - generic [ref=e118]: Other
        - generic [ref=e119]:
          - generic [ref=e120]: Mobile(10 Digits)
          - textbox "Mobile Number" [ref=e123]
        - generic [ref=e124]:
          - generic [ref=e125]: Date of Birth
          - textbox [ref=e130]: 15 Dec 2026
        - generic [ref=e131]:
          - generic [ref=e132]: Subjects
          - generic [ref=e135]:
            - log [ref=e137]
            - combobox [ref=e141]
        - generic [ref=e144]:
          - generic [ref=e145]: Hobbies
          - generic [ref=e147]:
            - generic [ref=e148]:
              - checkbox "Sports" [ref=e149]
              - generic [ref=e150]: Sports
            - generic [ref=e151]:
              - checkbox "Reading" [ref=e152]
              - generic [ref=e153]: Reading
            - generic [ref=e154]:
              - checkbox "Music" [ref=e155]
              - generic [ref=e156]: Music
        - generic [ref=e157]:
          - generic [ref=e158]: Picture
          - button "Choose File" [ref=e161] [cursor=pointer]
        - generic [ref=e162]:
          - generic [ref=e163]: Current Address
          - textbox "Current Address" [ref=e166]
        - generic [ref=e167]:
          - generic [ref=e168]: State and City
          - generic [ref=e171]:
            - log [ref=e173]
            - generic [ref=e175]:
              - generic [ref=e176]: Select State
              - combobox [ref=e178]
          - generic [ref=e184]:
            - generic:
              - log
              - generic: Select City
        - button "Submit" [ref=e187] [cursor=pointer]
  - contentinfo [ref=e194]:
    - generic [ref=e195]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | import { test as setup, expect } from '@playwright/test';
  2  | import path from 'path';
  3  | 
  4  | const authFile = path.join(__dirname, '../playwright/.auth/user.json');
  5  | 
  6  | setup('authenticate', async ({ page }) => {
  7  |   // Perform authentication steps. Replace these actions with your own.
  8  |   await page.goto('https://demoqa.com/automation-practice-form');
> 9  |   await page.locator('input', { name: 'firstName' }).fill("John");
     |                                                      ^ Error: locator.fill: Error: strict mode violation: locator('input') resolved to 15 elements:
  10 |   await page.locator('input', { name: 'lastName' }).fill("Doe");
  11 | 
  12 |   console.log('Name filled');
  13 | 
  14 |   await page.locator('input', { name: 'email' }).fill("john.doe@example.com");
  15 |   await page.locator('input', { name: 'gender' }).check("Male");
  16 |   await page.locator('input', { name: 'userNumber' }).fill("1234567890");
  17 |   await page.locator('input', { name: 'dateOfBirthInput' }).fill("01 Jan 1990");
  18 | 
  19 | 
  20 |   await page.pause(); // Removed for automated test run
  21 |   // await page.getByRole('button', { name: 'Sign in' }).click();
  22 |   await page.getByRole('button', { name: 'Login' }).click();
  23 | 
  24 |   await page.pause();
  25 | 
  26 |   await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible(); // logout is a link not a button
  27 | 
  28 |   await page.context().storageState({ path: authFile });
  29 | 
  30 |   await page.waitForTimeout(10000); // Wait for 10 seconds
  31 | });
```