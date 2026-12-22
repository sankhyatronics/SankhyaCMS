# Architecture overview

Scope: this repository only (`d:\OpenSpec\sankhya-cms`). Facts come from the code and config as of the analysis; anything not verified is listed under [Open questions](#open-questions-for-review).

## 1. Projects

| Project | Kind | Published | Stack |
|---|---|---|---|
| `packages/sankhya-cms` | Shared library: Lit web components (`st-*`), JSON schema contract, theming, custom-elements manifest | npm, `@sankhyatronics/sankhya-cms` | TypeScript 6.0, Lit 3, iconify-icon, marked, DOMPurify, @fontsource/inter; built with tsup (ESM + d.ts) |
| `packages/sankhya-cms-react` | Shared library: React wrappers and `DynamicRenderer` | npm, `@sankhyatronics/sankhya-cms-react` | TypeScript, React 19 (peer), react-router 7+ (peer), @lit/react; built with tsup |
| `storybook/` | Private dev/docs app | Deployed to `sankhyacms.sankhyatronics.com` | Storybook 10 (web-components-vite), Vite 8 |
| `tooling/oxlint-config` | Private config | no | oxlint rules |
| `tooling/typescript-config` | Private config | no | `base`, `library`, `react` tsconfig presets |
| `scripts/` | Repo scripts | no | Node ESM (`version-manager`, `resolve-workspace-deps`) |
| `deploy/` | Static config | no | Apache `.htaccess` redirects and Storybook rewrite rules |

Not present in this repo: applications, APIs, databases, background services, infrastructure-as-code. The only operational assets are two GitHub Actions workflows.

Tooling: pnpm 12 workspace with a `catalog:` for versions, Node 26, Vitest 5 (jsdom), oxlint, `@custom-elements-manifest/analyzer`.

## 2. Dependency map

```mermaid
flowchart LR
  subgraph repo [sankhya-cms repo]
    core["@sankhyatronics/sankhya-cms<br/>Lit st-* + /schema + /theming"]
    react["@sankhyatronics/sankhya-cms-react<br/>wrappers + DynamicRenderer"]
    sb["storybook (private)"]
    oxl["tooling/oxlint-config"]
    tsc["tooling/typescript-config"]
  end
  react -->|workspace dependency| core
  sb -->|workspace dependency| core
  core -. dev .-> oxl
  core -. dev .-> tsc
  react -. dev .-> oxl
  react -. dev .-> tsc
  sb -. dev .-> oxl
  core -->|custom-elements.json| sb
  core -->|custom-elements.json| docs
  subgraph external [outside this repo]
    apps["apps (suite-components)"]
    portals["SankhyaPortals<br/>sankhya-docs/sankhya-cms"]
    docs["docs.sankhyatronics.com/sankhya-cms"]
    suite["Suite Core public bookings API"]
    contact["contact endpoint"]
    gh["GitHub raw content"]
  end
  apps -->|installs published| react
  apps -->|installs published| core
  portals -->|installs published| react
  portals --> docs
  core -. "st-booking: HTTP" .-> suite
  core -. "st-contact-form: HTTP POST" .-> contact
  react -. "fetchGithubContent" .-> gh
```

Direction is one-way: consumers depend on these packages, never the reverse.

### Runtime layering inside the packages

```mermaid
flowchart TB
  json["Page JSON (ComponentNode[])"] --> renderer["DynamicRenderer (React)"]
  schema["sankhya-cms/schema<br/>componentTags, validatePage, patchNodeById"] --> renderer
  renderer --> wrappers["React wrappers (createComponent)"]
  wrappers --> elements["Lit elements st-*"]
  theming["sankhya-cms/theming<br/>THEMES, applyTheme"] --> elements
  css["cms-theme.css, themes.css<br/>--st-cms-* tokens"] --> elements
  elements -->|"events, e.g. onAction"| renderer
  renderer -->|"@action:name resolved against handlers"| host["Host app"]
```

### Release flow

```mermaid
flowchart LR
  rel["GitHub release or manual run"] --> pub["publish.yml<br/>pnpm build, pnpm pack"]
  pub --> npm["npm publish via OIDC<br/>core, then react"]
  man["manual run"] --> sbw["storybook-hostinger.yml<br/>pnpm build"]
  sbw --> host["rsync over SSH to Hostinger"]
```

## 3. Architectural patterns

- **Single implementation in Lit.** Every base component is one custom element. React wraps with `@lit/react` `createComponent`; a guard test (`lit-only.test.tsx`) checks every registered component renders its `st-*` tag.
- **JSON-driven pages.** Flat `ComponentNode` (`type`, `id`, `slot`, `label`, `visible`, `children`, other keys are props). `componentTags` maps `type` to tag. `@action:name` strings resolve to host handlers. Each node is wrapped in an error boundary.
- **Contract in a framework-free subpath.** `sankhya-cms/schema` has no framework dependency, so other bindings can render the same JSON.
- **Content loading.** `fetchLocalContent` and `fetchGithubContent` (in-memory cache, 5 and 10 minute defaults) return `PageContent`.
- **Theming.** Registry and `applyTheme` in `sankhya-cms/theming`; CSS tokens `--st-cms-*`.
- **Logic split.** DOM-free clients (`booking-client.ts`, `contact-form-client.ts`) are separate from elements for unit testing; shared helpers in `src/shared/`.
- **Docs generated, not written.** JSDoc in elements to `custom-elements.json` to Storybook and the SankhyaPortals docs.
- **Subpath exports.** One export per component plus `/schema`, `/theming`, CSS files; `sideEffects: true`.
- **Versioning.** One version for all packages, stamped from the root.

## 4. Conventions and testing

- Lint: oxlint (`no-console` warn except `error`/`warn`, `prefer-const`, `eqeqeq`). No ESLint.
- TypeScript strict, `experimentalDecorators`, `useDefineForClassFields: false`, ES2022, Bundler resolution.
- Tests: Vitest, co-located `*.test.ts(x)`. Core: schema, theming, shared helpers, booking, contact form, cookie consent, footer, mega menu, theme picker. React: renderer, routing, Lit-only guard, render smoke tests. Fixtures: `packages/sankhya-cms/test/fixtures/en/*.json` (real-looking page JSON).
- `publish.yml` runs `pnpm lint` and `pnpm typecheck` before building. No workflow runs the tests.

## 5. Business capabilities found

| Capability | Present? | Notes |
|---|---|---|
| Authentication, authorization | No | no code; `UserContext` holds language, theme and cookie-consent only |
| Multitenancy | No | none |
| Licensing, subscriptions | No | `st-plan-cards` only displays pricing plans. A `licenseserver.json` fixture is page content |
| Booking | Client only | `st-booking` calls Suite Core `{endpoint}/public/v1/bookings/...` (no credentials) |
| Contact / quote | Client only | `st-contact-form` POSTs JSON to an `endpoint`; `st-quote-dialog` builds a `mailto:` |
| Cookie consent | Yes | `st-cookie-consent`, stored in browser storage |
| Theming, i18n | Partly | themes yes; language is a context value and content path, not translated strings |

## 6. Recommended OpenSpec capability inventory

Proposed only. Nothing is written yet; each is a candidate for its own spec when a change touches it. Names are kebab-case folder names under `openspec/specs/`.

### Shared domain (core, framework-free)

| Capability | Covers |
|---|---|
| `page-json-schema` | `ComponentNode`, `componentTags`, `validateNode`/`validatePage`, `patchNodeById`, flat-JSON rules |
| `theming` | theme registry, `applyTheme`, system theme, font loading, `--st-cms-*` tokens |
| `component-documentation` | JSDoc to `custom-elements.json` contract, what the package ships |
| `package-exports-and-release` | export map, tsup source list, version stamping, npm publish, workspace/catalog resolution |

### `sankhya-cms` (Lit elements), grouped

| Capability | Elements |
|---|---|
| `layout-sections` | `st-section`, `st-content-block`, `st-features-section`, `st-feature-item`, `st-feature-split`, `st-bento-grid`, `st-stats`, `st-steps`, `st-flow`, `st-tag-strip`, `st-screenshot-tour` |
| `hero-and-promo` | `st-hero`, `st-promo-banner`, `st-carousel` |
| `navigation` | `st-header`, `st-footer`, `st-mega-menu` (+ column, feature), `st-menu-grid` (+ item), `st-menu-item`, `st-product-nav`, `st-dropdown` |
| `content-display` | `st-card`, `st-items-accordion`, `st-testimonials`, `st-plan-cards`, `st-markdown` |
| `data-display` | `st-kpi-card`, `st-bar-chart`, `st-date-tile`, `st-attention-panel`, `st-chip`, `st-tooltip` |
| `form-controls` | `st-select`, `st-segmented-control`, `st-icon-button`, `st-theme-picker` |
| `contact-form` | `st-contact-form` validation, submission, error handling |
| `appointment-booking` | `st-booking` availability, slot selection, booking calls |
| `quote-request` | `st-quote-dialog` mailto flow |
| `cookie-consent` | `st-cookie-consent` consent states and persistence |

Element names come from `componentTags` and the source folders; the grouping is a suggestion. Specs per element can be split out later where a group grows.

### `sankhya-cms-react`

| Capability | Covers |
|---|---|
| `dynamic-renderer` | node to component resolution, slots, `visible`, `@action:` handlers, per-node error boundary, `registerComponent` |
| `react-wrappers` | props/events mapping for each `st-*`, routing integration (`lit-routing`) |
| `content-loading` | `fetchLocalContent`, `fetchGithubContent`, caching |
| `user-preferences-context` | `UserProvider`: language, theme, cookie consent, storage key prefix |

### `storybook` and delivery

| Capability | Covers |
|---|---|
| `storybook-site` | stories, theming switcher, build input from `custom-elements.json` |
| `storybook-deploy` | manual Hostinger deploy workflow and `.htaccess` |

### Suggested order

Start with `page-json-schema`, `dynamic-renderer`, `theming`, and the two network-facing components (`contact-form`, `appointment-booking`), because their contracts cross package or repo boundaries.

## Open questions for review

1. **No git repository** in this folder yet (to be initialised later), so history and branch conventions were not checked.
2. **TypeScript 7:** tested and still blocked. In a scratch project, `tsup@9.0.0` with `typescript@7.1.2` builds the JS but fails the `.d.ts` step (`ts.parseJsonConfigFileContent is not a function`), because tsup calls the TypeScript JS API, which TS 7 does not have. Adding `@typescript/typescript6` does not help, since tsup still imports `typescript`. Keep the pin at 6.0.x and retest when tsup supports TS 7. Only a minimal project was tested, not these packages.
3. **Tests in CI:** `publish.yml` runs lint and typecheck; tests are not run by any workflow.

Resolved: every `st-*` element now has a Storybook story. The contact and booking `endpoint` values in stories and fixtures are placeholders by design; the consuming app passes the real URL.

## Contact API contract (client side)

Read from `contact-form-client.ts`; the server's own spec is not in this repo, and the real `endpoint` URL is supplied by the consuming app.

- **Request:** `POST {endpoint}` (absolute `http(s)` URL), `mode: cors`, `credentials: omit`, JSON body, `Accept: application/json`. 15 s timeout (`CONTACT_TIMEOUT_MS`). No request is sent if the endpoint is empty or not http(s).
- **Body:** `name`, `email`, `company`, `phone`, `topic`, `message`, `consent: true`, `page`, `locale`, `submittedAt`, `website` (honeypot, must be empty).
- **Limits (mirror the server, change together):** name 100, email 254, company 120, phone 30, message 10 to 2000 characters, counted in Unicode code points.
- **Responses understood:** 200 or 201 with `{ "ok": true, "reference"?: string }`; 400 with `{ "errors": { "<field>": "message", ... } }` (a non-field key becomes a form-level message); 429 with an optional `Retry-After`. Anything else, bad JSON or a network error is shown as "unavailable". Server text is shown only as per-field messages, never as free text.
- **Booking** uses the same pattern against `{endpoint}/public/v1/bookings/...` (Suite Core, 15 s timeout, no credentials).
