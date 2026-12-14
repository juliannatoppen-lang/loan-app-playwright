import { Page, expect } from '@playwright/test';

export class LoanDetailsPage {
    constructor(private readonly page: Page) {}

    async verifyOpened() {
        await expect(this.page).toHaveURL(/\/loan-decision/);
        await expect(this.page.getByRole('heading', { name: 'Loan Details' })).toBeVisible();
    }
}