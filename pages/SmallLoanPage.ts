import { Page, Locator } from '@playwright/test';

export class SmallLoanPage {
    readonly amount: Locator;
    readonly period: Locator;
    readonly payment: Locator;
    readonly applyBtn: Locator;
    readonly user: Locator;
    readonly pass: Locator;
    readonly loginBtn: Locator;

    constructor(private readonly page: Page) {
        this.amount = page.getByTestId('id-small-loan-calculator-field-amount');
        this.period = page.getByTestId('ib-small-loan-calculator-field-period');
        this.payment = page.getByTestId('ib-small-loan-calculator-field-monthlyPayment');
        this.applyBtn = page.getByTestId('id-small-loan-calculator-field-apply');
        this.user = page.getByTestId('login-popup-username-input');
        this.pass = page.getByTestId('login-popup-password-input');
        this.loginBtn = page.getByTestId('login-popup-continue-button');
    }

    open = () => this.page.goto('https://loan-app.tallinn-learning.ee/small-loan');
    setAmount = (val: string) => this.amount.fill(val);
    openLogin = () => this.applyBtn.click();

    async login(u: string, p: string) {
        await this.user.fill(u);
        await this.pass.fill(p);
        await this.loginBtn.click();
    }
}