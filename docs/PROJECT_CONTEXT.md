# Git Review — контекст проєкту

Оновлено: 2026-12-07.

## Актуальна папка

Користувач явно обрав `/Users/rshyian/Desktop/git_review`.
Це новий проєкт, створений із порожньої папки. Попередні матеріали
з інших папок git_review не підтверджують стан цього репозиторію.

## Навчальний формат

Спілкуємося українською. Працюємо невеликими кроками:
пояснення → користувач реалізує → спільне рев’ю.
Асистент пише код на пряме прохання; стартове налаштування проєкту
користувач прямо доручив асистенту.

## MVP

Платформа для ручного запуску AI-рев’ю публічних JavaScript/TypeScript PR у GitHub:

1. Вхід тільки через GitHub OAuth; перший вхід створює користувача в нашій БД.
2. Вибір репозиторію та pull request, перегляд змінених файлів і diff.
3. Ручний запуск рев’ю та показ стану queued/running/completed/failed.
4. Показ зауважень і перегляд історії запусків.

Запуск пов’язуємо з конкретними base SHA та head SHA. Плануємо
запобігання дублюванню активних запусків, повторні спроби та позначення
результатів, які вже не відповідають поточній версії PR.

## Архітектура та стек

Один Git-репозиторій, Yarn Classic 1.22.22 і Yarn Workspaces:

- apps/web — Next.js App Router, React, TypeScript, SCSS + CSS Modules.
- TanStack Query — серверні дані у frontend; useState/useReducer та URL — локальний стан.
- apps/api — Node.js + Express + TypeScript: HTTP API, GitHub OAuth, перевірка доступу та інтеграція GitHub.
- apps/worker — плановий окремий Node.js/TypeScript процес: BullMQ jobs, AI API, збереження результатів.
- packages/db — планові Prisma schema, міграції та спільний доступ до PostgreSQL.
- Redis + BullMQ — планова черга завдань.
- Zod — валідація API, конфігурації та структурованих відповідей AI.
- Vitest і Playwright — додаватимемо відповідно до функціональних задач.
- ESLint — перевірка коду.
- Stylelint 17 перевіряє порядок CSS-властивостей у `apps/web/src/**/*.scss` за правилами Recess Order.
  `yarn styles:check` перевіряє файли, а `yarn styles:fix` виправляє порядок.
  Обидві команди доступні з кореня репозиторію та з `apps/web`.

Потік: frontend → Express API → черга → worker → AI API → PostgreSQL.
Frontend отримує статус і результати через Express API.
Worker обробляє чергу; HTTP Express сервер для цього йому не потрібний.

## AI та деплой

Початковий кандидат — OpenAI API з GPT-6.2 Sol; кандидат для порівняння —
Claude Sonnet 5.5. Остаточно оберемо модель після оцінювання однакових PR:
знайдені помилки, хибні зауваження, коректність файлів/рядків, затримка й вартість.
У першій реалізації підключаємо одного провайдера; модель викликає worker.

Плановий хостинг — Oracle Cloud Infrastructure, Docker і Docker Compose.
Перед деплоєм перевірити актуальні квоти та доступність ресурсів.
Конкретна бібліотека OAuth і налаштування CI/CD ще не обрані.

## Дизайн і Jira

- Figma: https://www.figma.com/design/v78ERZBOnhL7s4aw4Ql4zC/Git-Review-MVP
- Починаємо зі світлого інтерфейсу; макет використовує DM Sans і JetBrains Mono.
- Jira: https://rostyslavshyian.atlassian.net, проєкт Git Review, ключ SCRUM.
- Створені UI-задачі: SCRUM-5 Button Header, SCRUM-6 Button Panel,
  SCRUM-7 Navigation item, SCRUM-8 Changed file row, SCRUM-9 Finding card.
- Перед роботою з тікетом чи спринтом перевіряти його поточний стан.

## Стартовий каркас

Створено apps/web і apps/api. Є SCSS, провайдер TanStack Query,
Express health endpoint `/api/health`, проксі `/api/*` з Next.js до Express,
TypeScript/ESLint і спільні команди запуску та збірки.

apps/worker і packages/db містять лише README з призначенням.
Авторизація, база, черга та AI-рев’ю ще не реалізовані.
Команди й локальні адреси описані в кореневому README.md.

Під час стартового налаштування успішно перевірено `yarn lint`,
`yarn typecheck`, `yarn build` і спільний запуск через `yarn dev`.
Сторінка відкривається в браузері без console errors/warnings;
API напряму й через Next.js повертає очікувані відповіді 200, 400 та 404.

Найближчий крок після каркасу — перший Button за Figma (SCRUM-5),
потім решта UI-компонентів і екран PR на тестових даних.
