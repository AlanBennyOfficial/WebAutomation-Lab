# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: download-upload.spec.js >> File Upload Test
- Location: tests/download-upload.spec.js:5:5

# Error details

```
Error: page.waitForTimeout: Target page, context or browser has been closed
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const path = require('path');
  3  | const fs = require('fs');
  4  | 
  5  |     test('File Upload Test', async ({ page }) => {  
  6  |     
  7  |     await page.goto('https://the-internet.herokuapp.com/upload');
  8  |     
  9  |     await page.waitForTimeout(3000);
  10 |     
  11 |     console.log('Student portal is opened successfully');
  12 |     
  13 |     // step 2: Create the assignment file
  14 |     const filePath = path.join(__dirname, 'assignment.pdf');
  15 |     
  16 |     fs.writeFileSync(filePath, 'This is the assignment content.');
  17 |     
  18 |     // step 3: select the file to upload
  19 |     await page.locator('#file-upload').setInputFiles(filePath);
  20 |     
  21 |     await page.waitForTimeout(3000);
  22 |     
  23 |     console.log('File selected successfully');
  24 |     
  25 |     // step 4: click on the upload button
  26 |     await page.locator('input[type="submit"]').click();
  27 |     
> 28 |     await page.waitForTimeout(3000);
     |                ^ Error: page.waitForTimeout: Target page, context or browser has been closed
  29 |     
  30 |     console.log('File uploaded successfully');
  31 |     
  32 |     // step 5: Verify assignment submission`
  33 |     await expect(page.locator('h3')).toHaveText('File Uploaded!');
  34 |     await expect(page.locator('#uploaded-files')).toHaveText('assignment.pdf');
  35 | 
  36 |     console.log('Assignment submission verified successfully');
  37 | 
  38 |     //Step 6: Open study material download page
  39 |     await page.goto('https://the-internet.herokuapp.com/download');
  40 | 
  41 |     await page.waitForTimeout(3000);
  42 | 
  43 |     console.log('Study material page opened');
  44 | 
  45 |     // Step 7: Download the study material
  46 |     const downloadPromise = page.waitForEvent('download');
  47 | 
  48 |     await page.getByText('some-file.txt',{exact: true}).click();
  49 | 
  50 |     const download = await downloadPromise;
  51 | 
  52 |     await page.waitForTimeout(3000);
  53 |     
  54 |     // Step 8: Save the downloaded file to a specific location
  55 |     const downloadPath = path.join(__dirname, '..', 'downloads');
  56 |     fs.mkdirSync(downloadPath, { recursive: true });
  57 | 
  58 |     const fileName = download.suggestedFilename();
  59 |     const savedFilePath = path.join(downloadPath, fileName);
  60 | 
  61 |     await download.saveAs(savedFilePath);
  62 | 
  63 |     // Step 9: Verify the downloaded file
  64 |     const fileExists = fs.existsSync(savedFilePath);
  65 |     expect(fileExists).toBe(true);
  66 | 
  67 |     expect(fs.statSync(savedFilePath).size).toBeGreaterThan(0);
  68 | 
  69 |     console.log('Study material downloaded and verified successfully');
  70 |     console.log(`Downloaded file saved at: ${savedFilePath}`);
  71 |     await page.waitForTimeout(5000); 
  72 | });
```