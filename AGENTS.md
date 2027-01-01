# AGENTS.md

Wurm Utilities: a client-only React + TypeScript app (Vite, Chakra UI v2) with calculators for
Wurm Online. It has no backend, is hosted on GitHub Pages, and keeps user data in `localStorage`.

## Commands

Requires Node 26 LTS and npm 11.20+.

- `npm ci`: install exactly what the lockfile specifies
- `npm run dev`: start the dev server
- `npm run lint`: ESLint, zero warnings allowed
- `npm test`: Vitest; for one file, `npm test -- src/__test__/util/Tunnels.spec.ts`
- `npm run build`: type check and production build

Run lint, test and build before finishing a change. CI runs all three.

## Layout

- `src/util/`: calculation logic as plain functions, without React
- `src/components/`: one component per page; shared inputs in `common/`, treasure map in `map/`
- `src/main.tsx`: routes; uses a hash router because GitHub Pages has no server-side routing
- `src/Domain.ts`, `src/Storage.ts`: shared types and server data, `localStorage` access
- `src/__test__/`: tests, mirroring `src/`

## Conventions

- 2-space indent, single quotes, no semicolons, 100-column lines, LF line endings.
- Put calculations in `src/util/` and add tests for them.
- Keep stored `localStorage` data readable by new versions; users have no other copy.
- Keep `base: '/wurm-utils/'` in `vite.config.ts`; the deployed site depends on it.

## Dependencies

- Commit `package-lock.json` with every `package.json` change, and run `npm audit`.
- Upgrade one major version at a time. Do not use `npm audit fix --force`.
- Stay on TypeScript 6 until `typescript-eslint` supports 7, and on Chakra UI v2 with
  framer-motion 12 until a planned Chakra v3 migration.
- Ask before adding a runtime dependency.

## Git

- Work targets `develop`. The Release workflow merges to `master`, bumps the version and deploys,
  so do not bump the version by hand.
