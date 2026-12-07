# Web

Next.js App Router, React, TypeScript, SCSS Modules і TanStack Query.

Запуск із кореня монорепозиторію: `yarn dev:web`.
Адреса: http://localhost:3001.
`yarn dev` запускає також Express API.

Запити `/api/*` проксіюються до Express. Адресу бекенду можна змінити
через API_INTERNAL_URL у .env.local; приклад є у .env.example.

Компоненти UI додаємо в src/components/ui з власними .module.scss.
Глобальні стилі — src/app/globals.scss.

Повні команди та структура описані в кореневому README.md.
