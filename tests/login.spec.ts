import { test, expect } from '@playwright/test';
import { loginPage } from '../pages/loginPage';
import { getExcelData } from '../utils/excelReader';

const users: any[] = getExcelData('./data/users.xlsx');

for (const [index, user] of users.entries()) {

test(
`Login ${index + 1} - ${user.Username} - ${user.Result}`, async ({ page }) => {

        await page.goto(
            'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );

        const lpage = new loginPage(page);

        await lpage.login(
            user.Username,
            user.Password
        );

        if (user.Result === 'Pass') {

            await expect(page).toHaveURL(/dashboard/);

        } else {

            await expect(page.getByText('Invalid credentials')).toBeVisible();
        }
    });
}

console.log(users);