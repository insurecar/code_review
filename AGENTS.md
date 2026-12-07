# Git Review project instructions

## Project identity

- The active project root is `/Users/rshyian/Desktop/git_review`, explicitly selected by the user on 2026-12-07.
- Read `docs/PROJECT_CONTEXT.md` before planning, implementation, review, or Jira work.
- Check the current directory, Git state, and existing files before editing. Preserve user changes.

## Collaboration

- Communicate in Ukrainian and use small, concrete tasks.
- This is a learning project. By default explain a task, let the user implement it, then review their work.
- Implement, fix, or set up code when the user explicitly asks for it. The initial project setup was explicitly authorized.
- Obtain explicit authorization before committing or pushing. Do not stage files automatically.
- After agreed architecture changes or completed milestones, update the project context and distinguish implemented behavior from plans.

## Architecture and tooling

- One Git repository and Yarn Classic 1.22.22 workspaces. Install dependencies from the root and keep one root yarn.lock.
- apps/web: Next.js frontend, React, TypeScript, SCSS Modules, TanStack Query.
- apps/api: Node.js, Express, TypeScript; owns HTTP endpoints and future GitHub authentication.
- apps/worker: planned separate BullMQ process for background AI review.
- packages/db: planned shared Prisma/PostgreSQL package for api and worker.
- Follow apps/web/AGENTS.md and read the installed Next.js documentation before writing Next.js code.
- Place reusable UI primitives in apps/web/src/components/ui with colocated .module.scss files.
- Use yarn lint, yarn typecheck, and yarn build for appropriate verification. Avoid unnecessary tests that mirror scaffolding.
- Future feature branches use the rshyian/ prefix.

## Jira

- The agreed project is Git Review, key SCRUM, at https://rostyslavshyian.atlassian.net.
- Create only the tickets the user requests. Verify issue and sprint state before changing it.
- Keep implementation status factual and return links for requested Jira changes.
