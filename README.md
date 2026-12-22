# SankhyaCMS

Open-source building blocks for JSON-driven portals.

| Package | What it is |
|---|---|
| `@sankhyatronics/sankhya-cms` | Lit web components (`st-*`) — the single implementation of every base component |
| `@sankhyatronics/sankhya-cms-react` | Thin React wrappers over the Lit components plus the JSON renderer |

| Workspace | What it is |
|---|---|
| `storybook/` | Storybook for every Lit component; prop/slot/event tables come from `custom-elements.json` |


Documentation lives in the [SankhyaPortals](https://github.com/sankhyatronics/SankhyaPortals) repo (`sankhya-docs/sankhya-cms`) and is published at https://docs.sankhyatronics.com/sankhya-cms/. Its component pages are generated from the `custom-elements.json` shipped in the `@sankhyatronics/sankhya-cms` package.

## Rules

- Base components are **Lit only**. React packages wrap them; they never re-implement them.
- **Node 26**, pnpm 12. `pnpm install && pnpm build`.
- **oxlint** only (shared config in `tooling/oxlint-config`); no ESLint.
- Page content uses the **simplified flat JSON** schema (`ComponentNode`: flat props, `children`, `slot`, `@action:`).
- Dependencies are kept at latest; versions live in the `catalog:` of `pnpm-workspace.yaml`.

## Commands

```
pnpm install
pnpm lint | typecheck | build | test
pnpm update-version   # stamps the root version into every package
```

Publishing runs from `.github/workflows/publish.yml` on a GitHub release (or a manual run, which defaults to a dry run). It publishes to npmjs with trusted publishing (OIDC), so no `NPM_TOKEN` secret is needed.

## Publishing from local

```
pnpm build
pnpm publish --filter @sankhyatronics/sankhya-cms pack --no-git-checks
pnpm publish --filter @sankhyatronics/sankhya-cms-react --no-git-checks
```