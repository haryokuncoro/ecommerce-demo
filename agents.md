# AI Agent Guide

## Project Context

This project is a Next.js e-commerce demo built with the App Router. Keep the implementation simple, maintainable, and aligned with modern Next.js best practices.

## Core Principles

- Use the App Router in the `app/` directory.
- Prefer server components by default; only use client components when interactivity is required.
- Keep components small, reusable, and focused on a single responsibility.
- Keep business logic simple for an MVP and avoid unnecessary complexity.
- Do not introduce a real database or backend services unless explicitly requested.
- Use mock/static data for demo flows such as products, cart, and transactions.

## Folder Conventions

- `app/` contains routes and page-level UI.
- Keep route files such as `app/page.tsx` focused on composition.
- Prefer splitting reusable UI into clearly named components under a `components/` folder when appropriate.
- Put utility functions in a `lib/` or `utils/` folder if they are reused.

## Next.js Best Practices

- Use `metadata` for page metadata when needed.
- Prefer semantic HTML and accessible labels.
- Use `next/image` for local or optimized image assets when practical.
- Avoid unnecessary client-side state when server-rendered data is enough.
- Keep route handling simple and avoid over-engineering.
- Use Tailwind classes consistently for styling in this project.

## Coding Expectations

- Write clean, readable TypeScript.
- Prefer explicit names over unclear abbreviations.
- Keep files focused and avoid mixing unrelated concerns.
- Make small, incremental changes instead of large rewrites.
- Preserve existing app structure unless a refactor is required.

## MVP Guidance

- Focus on the core shopping flow: product list, search, product detail, cart, checkout, and transaction history.
- Use mock product data and in-memory cart state unless a broader backend is requested.
- Prioritize user experience and clarity over production-scale features.
- Treat this as a frontend demo/prototype, not a full production commerce system.

## Validation

Before considering work complete:

- run `bun run lint`
- fix any errors that block the app or violate project conventions
- keep the app easy to run and understand for future contributors

## Output Expectations

- Keep edits simple and production-safe.
- Explain changes briefly and clearly.
- Avoid adding unused dependencies or infrastructure not required for the MVP.
