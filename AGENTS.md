# AGENTS.md

Repository-wide instructions for AI coding agents. `CLAUDE.md` holds the original project rules; `openspec/config.yaml` holds the OpenSpec context and rules. Architecture: `docs/architecture.md`.

## What this repo is

A public pnpm monorepo of UI building blocks for JSON-driven portals. It is a component library, not an application: no backend, database, auth, multitenancy or licensing code lives here.

| Path | Role |
|---|---|
| `packages/sankhya-cms` | `@sankhyatronics/sankhya-cms`: Lit web components (`st-*`), the JSON schema contract (`/schema`), theming (`/theming`), `custom-elements.json` |
| `packages/sankhya-cms-react` | `@sankhyatronics/sankhya-cms-react`: thin React wrappers and the `DynamicRenderer` JSON renderer |
| `storybook/` | private Storybook for the Lit components |
| `tooling/oxlint-config`, `tooling/typescript-config` | private shared lint and tsconfig presets |
| `scripts/` | version stamping, `workspace:`/`catalog:` resolving for publish |
| `deploy/` | legacy `.htaccess` redirects and the Storybook `.htaccess` |

## Commands

Node 26, pnpm 12.

```
pnpm install
pnpm lint | typecheck | test | build
pnpm update-version      # stamp root version into every package
pnpm --filter @sankhyatronics/sankhya-cms migrate-json
```

`pnpm build` builds core first, then React, then Storybook (`--workspace-concurrency=1`).

## Hard rules

- Every base component is implemented once, in Lit. React only wraps (props/events to `st-*` tags). Never add UI logic to the React side.
- Backward compatible: apps and SankhyaPortals install the published versions. New options are optional.
- Dependency direction is one-way. Never import `suite-*`, `auth-core`, `api-client` or other `apps` packages here.
- The JSON contract lives in `sankhya-cms/schema` and stays framework-free. A new base component needs: the Lit element, a `componentTags` entry, a React wrapper. Guard tests fail if they disagree.
- A new component: a folder under `packages/sankhya-cms/src/`, an `exports` entry in the package.json, and an entry in the `tsup` source list of the `build` script.
- Document properties, slots and events with JSDoc in the element. `custom-elements.json` is generated from it (`cem analyze`) and feeds Storybook and the SankhyaPortals docs. Do not hand-write component docs in this repo.
- oxlint only (no ESLint). Dependency versions go in the `catalog:` of `pnpm-workspace.yaml`. TypeScript stays on 6.0.x (TS 7 breaks tsup's dts build).
- The client-side limits in `booking-client.ts` and `contact-form-client.ts` mirror the server's. Change both together; the server stays authoritative.

## Conventions

- Elements: Lit, `@customElement('st-...')`, one folder per component (`Name.ts`, optional `NameEvents.ts`, `index.ts`). Styling through `--st-cms-*` custom properties.
- Keep DOM-free logic apart from the element so it can be unit-tested.
- Tests: Vitest, beside the source as `*.test.ts(x)`; element tests use `// @vitest-environment jsdom`.
- Page JSON is flat (`ComponentNode`: `type`, `id`, `slot`, `visible`, `children`, other keys are props; `@action:name` strings resolve against `handlers`).

## Do not

- Commit or print secrets. Deploy secrets (`HOSTINGER_WEB_*`, npm OIDC) live in GitHub settings.
- Edit generated output: `dist/`, `storybook/storybook-static/`, `packages/sankhya-cms/custom-elements.json`, lockfiles by hand.
- Document or specify auth, multitenancy, licensing or subscriptions here; they are not part of this repo.

## OpenSpec

Planned changes live in `openspec/changes/`, current behaviour in `openspec/specs/` (empty so far). Use the OpenSpec skills (`propose`, `apply`, `archive`). Specs describe observable behaviour of the packages' public surface, not internals. The suggested capability inventory is in `docs/architecture.md`.
