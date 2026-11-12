# AGENTS.md

## Project

- Interactive calculator in Angular 22 with **standalone components** only (no NgModules).
- Styling uses **Tailwind CSS utilities**; no UI component libraries (Angular Material, Bootstrap, PrimeNG, CDK, etc.).
- The button keypad must be a **CSS Grid** (`grid grid-cols-4 ...`).
- No dependencies beyond Angular and Tailwind unless the user explicitly approves. Do not add state, icon, or component packages for a problem a few lines of TS/CSS solve.

## Current state

- Unscaffolded: only this file and `.opencode/skills/`. No `package.json`, `angular.json`, `src/`, or Git repo yet. Do not assume an app structure exists.

## Toolchain (verified locally)

- Node 24.22.1, npm 11.19.1, Angular CLI 22.2.4 (`ng` on PATH; no local install needed).

## Scaffolding (required before any app work)

- From the repo root: `ng new calculadora --directory . --style=tailwind --ssr=false --routing=false --defaults`
- `--directory .` is required; otherwise the CLI nests the app in `calculadora/calculadora/`.
- `--style=tailwind` is a valid `ng new` option in Angular 22 that installs and wires Tailwind v4 during scaffolding — no manual PostCSS/`tailwind.config` step.
- Angular 22 defaults: standalone, Vitest, `--file-name-style-guide=2025`. Do not add `AppModule`, Karma, or `.component`-suffixed files.

## After scaffolding

- Re-read `package.json` and `angular.json`; they override this file for commands and builder options.
- `npm start` (`ng serve`), `npm run build`, `npm test`.
- One spec: `ng test --include=src/app/<name>.spec.ts` (confirm the `unit-test` builder options in `angular.json`; add `--watch=false` for a one-shot run).

## Components and file naming

- Every component lives under `src/app/`. Keep this small app flat; as it grows, group by feature in lowercase kebab-case folders. Never create `components/`, `services/`, or `directives/` type folders.
- File names are lowercase kebab-case. A component's files share one base name: `src/app/calculator-display.ts`, `.html`, `.css`, `.spec.ts`.
- No PascalCase, spaces, or `.component` suffix (Angular 2025 style guide). Class is `CalculatorDisplay`; selector is `app-calculator-display`.
- One component per file; keep `.spec.ts` next to the code it tests.

## Angular conventions

- Use `inject()` for DI, not constructor parameter injection.
- Inputs/outputs: `input()`, `output()`, `model()`; declare Angular-initialized properties `readonly`.
- Mark members read only by the template `protected`; keep the public API minimal.
- `ChangeDetectionStrategy.OnPush` on every component. Derive state with `computed()`, not getters with logic.
- Templates: `@if` / `@for` (always `track`) / `@switch`. No `*ngIf`, `*ngFor`, `NgClass`, or `NgStyle`; use `[class.x]` and `[style.x]`.
- Name handlers for the action (`calculateResult`, not `handleClick`).
- Keep calculator math out of the component: pure functions in a `*.ts` file (or an injected service). Components present state and forward events.
- Strict TypeScript, no `any`. Cover division by zero, overflow/too many digits, decimals, and chained operations.
- Implement lifecycle interfaces (`OnInit`, ...) and keep hooks as one-line delegations to named methods.

## Tailwind

- Style in templates with utilities. `src/styles.css` holds `@import "tailwindcss";` plus design tokens under `@theme`.
- No `@apply` and no `tailwind.config.*` unless a real need appears (v4 is CSS-first).
- Component `.css` only for what utilities cannot express (keyframes, complex selectors).
- Prefer `focus-visible:`, `disabled:`, and `motion-reduce:` variants over hand-written state classes.
- Don't use arbitrary values when an existing token or scale works.

## Project skill

- Frontend changes should follow `.opencode/skills/frontend-best-practices/SKILL.md` (ID `frontend-best-practices`, e.g. `@frontend-best-practices`). It holds the accessibility, interaction, and testing checklist.

## Notes

- No CI, lint config, `.cursorrules`, or `.github/copilot-instructions.md` exist yet. Don't assume `ng lint` or a formatter is available without checking.
