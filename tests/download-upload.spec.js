const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

    test('File Upload Test', async ({ page }) => {  
    
    await page.goto('https://the-internet.herokuapp.com/upload');
    
    await page.waitForTimeout(3000);
    
    console.log('Student portal is opened successfully');
    
    // step 2: Create the assignment file
    const filePath = path.join(__dirname, 'assignment.pdf');
    
    fs.writeFileSync(filePath, 'This is the assignment content.');
    
    // step 3: select the file to upload
    await page.locator('#file-upload').setInputFiles(filePath);
    
    await page.waitForTimeout(3000);
    
    console.log('File selected successfully');
    
    // step 4: click on the upload button
    await page.locator('input[type="submit"]').click();
    
    await page.waitForTimeout(3000);
    
    console.log('File uploaded successfully');
    
    // step 5: Verify assignment submission`
    await expect(page.locator('h3')).toHaveText('File Uploaded!');
    await expect(page.locator('#uploaded-files')).toHaveText('assignment.pdf');

    console.log('Assignment submission verified successfully');

    //Step 6: Open study material download page
    await page.goto('https://the-internet.herokuapp.com/download');

    await page.waitForTimeout(3000);

    console.log('Study material page opened');

    // Step 7: Download the study material
    const downloadPromise = page.waitForEvent('download');

    await page.getByText('some-file.txt',{exact: true}).click();

    const download = await downloadPromise;

    await page.waitForTimeout(3000);
    
    // Step 8: Save the downloaded file to a specific location
    const downloadPath = path.join(__dirname, '..', 'downloads');
    fs.mkdirSync(downloadPath, { recursive: true });

    const fileName = download.suggestedFilename();
    const savedFilePath = path.join(downloadPath, fileName);

    await download.saveAs(savedFilePath);

    // Step 9: Verify the downloaded file
    const fileExists = fs.existsSync(savedFilePath);
    expect(fileExists).toBe(true);

    expect(fs.statSync(savedFilePath).size).toBeGreaterThan(0);

    console.log('Study material downloaded and verified successfully');
    console.log(`Downloaded file saved at: ${savedFilePath}`);
    await page.waitForTimeout(5000); 
});