# Loan App — Playwright Test Automation Framework

Автоматизированные end-to-end тесты критического пути для кредитного калькулятора (`https://tallinn-learning.ee`), написанные на **Playwright + TypeScript** с использованием паттерна **Page Object Model (POM)**.

## Структура проекта
- `pages/SmallLoanPage.ts` — Page Object страницы калькулятора и модального окна авторизации.
- `pages/LoanDetailsPage.ts` — Page Object страницы деталей кредита (`Loan Details`).
- `tests/small-loan.spec.ts` — 4 автотеста критического пути.
- `.github/workflows/playwright.yml` — пайплайн CI/CD для GitHub Actions.
- `PROMPTS.md` — промпты, использованные при работе с ИИ.

## Установка и запуск тестов

1. Установите зависимости:
   ```bash
   npm ci
   ```
2. Установите браузеры Playwright:
   ```bash
   npx playwright install --with-deps
   ```
3. Запустите тесты:
   ```bash
   npx playwright test
   ```
4. Посмотрите HTML-отчёт:
   ```bash
   npx playwright show-report
   ```
