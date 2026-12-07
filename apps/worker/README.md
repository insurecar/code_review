# Worker

Плановий Node.js/TypeScript процес для обробки завдань BullMQ.
Він отримуватиме завдання через Redis, викликатиме AI API та зберігатиме
статус і результати рев’ю в PostgreSQL через packages/db.

Worker ще не реалізований і не запускається командою yarn dev.
