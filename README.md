# helpdesk-api

Серверна частина служби технічної підтримки коледжу на NestJS 12.
Навчальний проєкт освітнього компонента «Розробка клієнт-серверних застосувань» (розділ 3).

```
npm install
npm run start:dev      # http://localhost:3000/api/v1/health
npm run check          # oxlint + tsc + модульні та e2e-тести (Vitest)
```

Потрібен Node.js 24 LTS. Проєкт створено командою `nest new` (ES Modules, Vitest, oxlint, TypeScript 6).
Вимоги поточної практичної роботи – у файлі SPEC.md.

## Практична робота №7 — конвеєр обробки запиту

Реалізовано RequestIdMiddleware, AuthGuard, RolesGuard, LoggingInterceptor,
ParsePositiveIntPipe і ProblemDetailsFilter. Власник заявки та коментаря
визначається за автентифікованим користувачем. Лише health і login публічні.
Сценарій завдання 8: `node demo.mjs` при запущеному сервері або файл
`requests.http` у REST Client. Детальні кроки — RUN.md.

Автор: Верезій Владислав, група 456.
