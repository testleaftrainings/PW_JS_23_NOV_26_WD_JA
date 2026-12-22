import { test, expect } from '@playwright/test';

test('Create user', async ({ page }, workerInfo) => {

    const username = `user_${workerInfo.workerIndex}@test.com`;

    console.log(username);
    
    await page.goto('http://leaftaps.com/opentaps/control/main');

    await page.locator('#username').fill(username);

    await page.waitForTimeout(5000)

    // Continue test execution
});