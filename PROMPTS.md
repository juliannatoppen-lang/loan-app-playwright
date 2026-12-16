# Использованные промпты при работе с ИИ

## Промпт 1: Создание структуры Page Object Model
Создай архитектуру фреймворка автотестов на Playwright (TypeScript) с использованием паттерна Page Object Model для веб-приложения https://tallinn-learning.ee. Выдели отдельные классы для страницы калькулятора с окном авторизации (SmallLoanPage) и страницы деталей кредита (LoanDetailsPage).

## Промпт 2: Написание 4 автотестов критического пути
Напиши 4 автотеста на Playwright для проверки критического пути:
1. Открыть калькулятор и проверить значения суммы, срока и ежемесячного платежа по умолчанию.
2. Изменить сумму кредита и проверить, что ежемесячный платёж пересчитался.
3. Нажать Apply Now и проверить, что открылась форма авторизации.
4. Ввести данные авторизации и проверить переход на страницу Loan Details.

## Промпт 3: Оптимизация кода и документация
Упрости код классов Page Object Model и тестов, сделав их компактными и читаемыми, а также составь инструкцию README.md по установке зависимостей и запуску тестов.
## Prompt 4: AI Skill
> Create `SKILL.md` for adding Playwright mock tests: inspect existing Page Objects, use `page.route` and `waitForResponse` before navigation, and assert UI behavior.

## Prompt 5: Mock Tests
> Apply `add-mock-test` skill to test `**/api/loan-calc*` with status 500 empty body, status 200 empty body, and status 200 wrong JSON key.