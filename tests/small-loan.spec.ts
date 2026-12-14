import { test, expect } from '@playwright/test';
import { SmallLoanPage } from '../pages/SmallLoanPage';
import { LoanDetailsPage } from '../pages/LoanDetailsPage';

test.describe('Small Loan Critical Path', () => {
    let loan: SmallLoanPage;

    test.beforeEach(async ({ page }) => {
        loan = new SmallLoanPage(page);
        await loan.open();
    });

    test('1. Default calculator values', async () => {
        await expect(loan.amount).not.toHaveValue('');
        await expect(loan.period).not.toHaveValue('');
        await expect(loan.payment).toContainText('€');
    });

    test('2. Monthly payment recalculates', async () => {
        const before = await loan.payment.innerText();
        await loan.setAmount('2500');
        await expect(loan.payment).not.toHaveText(before);
    });

    test('3. Apply Now opens login form', async () => {
        await loan.openLogin();
        await expect(loan.user).toBeVisible();
        await expect(loan.pass).toBeVisible();
    });

    test('4. Login redirects to Loan Details', async ({ page }) => {
        await loan.openLogin();
        await loan.login('test', 'test1');
        await new LoanDetailsPage(page).verifyOpened();
    });
});