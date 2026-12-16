# Практична робота № 7 — Верезій Владислав, група 456

Розпакуйте ZIP. Відкрийте PowerShell у папці kss-pr07 (там, де package.json).

1. `npm.cmd ci`
2. `npm.cmd run check` — очікується 5 модульних і 43 e2e-тести.
3. `npm.cmd start` — залиште сервер запущеним.
4. У другому терміналі: `node demo.mjs` (або відкрийте requests.http у VS Code із REST Client).
   Очікувані статуси: 200, 201, 403, 200, 200, 401, 200. Зробіть скріншоти.
5. Відкрийте DevTools → Network, перейдіть до http://localhost:3000/api/v1/health.
   Оберіть health → Timing і Headers: Server-Timing. Зробіть скріншот.
6. Створіть порожній публічний репозиторій kss-pr07 у своєму GitHub, потім у PowerShell:
   ```powershell
   git init -b main
   git add .
   git commit -m "feat: complete practice07 request pipeline"
   git remote add origin https://github.com/vlad878wq/kss-pr07.git
   git push -u origin main
   ```
7. Відкрийте репозиторій і зробіть скріншот.

Залежності встановлюються локально. Тести стартового завдання не змінювалися.
Автентифікація навчальна (UUID у пам’яті та демонстраційні паролі); не використовуйте її для реальних даних.
