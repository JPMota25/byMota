# byMota — project conventions

Portfolio built as a dashboard: React 19 + TypeScript + Vite + MUI + Tailwind, managed with pnpm.

## Language

- **English** for code, identifiers, comments, commit messages, branch names, PR titles/descriptions and issues.
- Exceptions: `README.md` (Portuguese) and UI copy (`src/shared/i18n/pt/` / `en/` and the `{ pt, en }` fields in `data.ts` files).

## Git

- [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `refactor:`, `perf:`, `test:`, `docs:`, `chore:`, with an optional scope (`refactor(layout): ...`). Imperative mood, lowercase subject, no trailing period.
- One logical change per commit. No `Co-Authored-By` trailers.
- Branches in lowercase kebab-case:
  - `release/x.y.z` from `main`, merged back into `main` with a `vx.y.z` tag.
  - `feat/<description>` from the open `release/x.y.z`, merged back into it via PR.
  - `bugfix/<description>` from `main`, merged into `main` and the open release.
- Features are tracked as GitHub issues; PRs reference them (`Closes #N`).

## Folder structure

```
src/
├── main.tsx            # providers + RouterProvider
├── router/             # routes (index.tsx) and paths/nav items (routes.ts)
├── pages/<page>/
│   ├── index.tsx       # composition only, default export
│   └── forms/          # types.ts, data.ts, validations.ts, components/
├── shared/
│   ├── components/     # reusable UI (layout/ holds the app shell)
│   ├── constants/
│   ├── i18n/           # pt/ and en/: one file per page (dashboard.ts, labs.ts...) + layout.ts
│   └── theme/
└── test/               # test setup and helpers
```

- Code used by a single page stays in that page's `forms/`. Move it to `shared/` once a second page needs it.
- Tests live next to the file they cover: `Foo.tsx` → `Foo.test.tsx`.

## Naming

| What | Convention | Example |
| --- | --- | --- |
| Component file and component | `PascalCase.tsx`, one exported component per file | `DashboardCard.tsx` |
| Props type | `<Component>Props` | `DashboardCardProps` |
| Hook | `useCamelCase.ts` | `useLocale.ts` |
| Other modules | `camelCase.ts` | `socialLinks.ts` |
| Variables and functions | `camelCase` | `getValidProjects` |
| Booleans | `is` / `has` / `should` / `can` prefix | `isActive`, `hasDemo` |
| Event props / handlers | `onX` / `handleX` | `onNavigate`, `handleClose` |
| Module-level constants | `camelCase`; `UPPER_SNAKE_CASE` only for primitive config keys | `navItems`, `STORAGE_KEY` |
| Types and interfaces | `PascalCase`, no `I` prefix; `interface` for object shapes, `type` for unions/aliases | `NavItem`, `Locale` |
| i18n keys | `camelCase`, grouped by screen | `t.dashboard.contactTitle` |

## Code

- Named exports everywhere; `export default` only for page components (loaded with `React.lazy`).
- Styling with Tailwind classes only: no `sx`, `styled` or per-component CSS. MUI styles live in `@layer mui`, so Tailwind wins without `!important`.
- Shared components expose visual options through a typed `variant`/`tone` prop mapped to class strings. A `className` prop, when present, is for outer spacing only (`mt-3`), never for restyling.
- No hardcoded UI text. Translations live in `src/shared/i18n/pt/` and `en/`, one file per page named after it (`dashboard.ts`, `labs.ts`, `notFound.ts`) plus `layout.ts` for the app shell; each folder's `index.ts` assembles the dictionary. `pt/` is the source of truth and every `en/` file is typed from it (`Dictionary['dashboard']`). A new page gets a new file in both folders. Resolve page content with `l(...)` from `useLocale()`.
- Security: external links use `ExternalLink` or `rel="noopener noreferrer"`; URLs are validated (`https:` only) before becoming an `href` or iframe `src`; no inline scripts (CSP in `vercel.json`).

## Before committing

`pnpm lint`, `pnpm test` and `pnpm build` must pass.
