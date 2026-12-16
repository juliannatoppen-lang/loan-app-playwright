import { test, expect } from '@playwright/test';
import { SmallLoanPage } from '../pages/SmallLoanPage';

const API = '**/api/loan-calc*';

test.describe('Small Loan API Mocks', () => {
    const cases = [
        { name: '1. Status 500 empty body', mock: { status: 500 } },
        { name: '2. Status 200 empty body', mock: { status: 200, body: '' } },
        { name: '3. Status 200 wrong JSON key', mock: { status: 200, json: { wrongKey: 99 } } },
    ];

    for (const { name, mock } of cases) {
        test(name, async ({ page }) => {
            const loan = new SmallLoanPage(page);
            await page.route(API, (route) => route.fulfill(mock));

            const res = page.waitForResponse(API);
            await loan.open();
            await res;

            await expect(loan.payment).not.toContainText(/\d+\.\d+\s*€/);
        });
    }
});
