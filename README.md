# Git Review

Навчальна платформа для AI-рев’ю GitHub pull requests.

## Вимоги

- Node.js 24 або новіший; рекомендована версія для nvm записана в `.nvmrc`.
- Yarn Classic 1.22.22.

## Локальний запуск

Виконуй команди з кореня `/Users/rshyian/Desktop/git_review`:

```bash
yarn install
yarn dev
```

`yarn dev` запускає два процеси:

- Next.js: `http://localhost:3001`.
- Express API: `http://127.0.0.1:4001`.

За замовчуванням `.env` не потрібні. Приклади налаштувань є в
`apps/web/.env.example` і `apps/api/.env.example`.
Для власних значень скопіюй приклад у `.env.local` для web або `.env` для api.
При зміні `API_PORT` онови також `API_INTERNAL_URL` у web і перезапусти застосунки.

Перевірка API:

```bash
curl http://127.0.0.1:4001/api/health
curl http://localhost:3001/api/health
```

Обидва запити мають повернути:

```json
{"status":"ok","service":"git-review-api"}
```

Next.js проксіює `/api/*` до Express. Браузер може звертатися до API
через той самий origin, наприклад `fetch("/api/health")`.
Бізнес-логіка HTTP API знаходиться в `apps/api`.

## Команди

| Команда з кореня | Що робить |
| --- | --- |
| `yarn dev` | Запускає web та api з автоматичним перезапуском |
| `yarn dev:web` | Запускає тільки Next.js |
| `yarn dev:api` | Запускає тільки Express |
| `yarn lint` | Перевіряє ESLint у web та api |
| `yarn typecheck` | Генерує типи маршрутів Next.js і перевіряє TypeScript |
| `yarn build` | Створює production-збірки web та api |
| `yarn start:web` | Запускає зібраний Next.js |
| `yarn start:api` | Запускає зібраний Express |

Production-команди запускаються після `yarn build`, кожна в окремому терміналі.

## Структура

```text
apps/
  web/       Next.js, React, TypeScript, SCSS Modules, TanStack Query
  api/       Express, TypeScript, Zod
  worker/    Місце для майбутнього BullMQ worker
packages/
  db/        Місце для майбутнього Prisma/PostgreSQL пакета
docs/
  PROJECT_CONTEXT.md
```

Залежності встановлюються з кореня; використовуємо один кореневий `yarn.lock`.
Наприклад, додавання залежності до API: `yarn workspace api add package-name`.

## Межі стартового каркасу

Є frontend, провайдер TanStack Query, SCSS, Express health endpoint,
проксі до API та команди запуску/перевірок.

GitHub OAuth, PostgreSQL/Prisma, Redis/BullMQ, worker, AI API,
Vitest/Playwright, Docker і CI/CD додаватимемо під час відповідних задач.
Папки worker і db поки містять лише опис призначення.

План і навчальний формат: [PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md).
