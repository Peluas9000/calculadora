# AGENTS.md

## Stack and layout

- Angular 22, standalone components only (no NgModules), signals + `OnPush`, Vitest with jsdom, Tailwind v4 via PostCSS.
- One flat app in `src/app/`: `App` (`app-root`) is a shell rendering `Calculadora` (`app-calculadora`), which owns all calculator state and math.
- No UI/component libraries, ESLint config, or CI. Don't add packages for what a few lines of TS/CSS solve.

## Commands

- `npm start` — dev server on http://localhost:4200.
- `npm run build` — production build (the default configuration) into `dist/calculadora`. This is also the only typecheck.
- `npm test -- --watch=false` — one-shot tests. Bare `npm test` watches in a TTY.
- Single spec: `npm test -- --watch=false --include=src/app/calculadora.spec.ts` (or `--filter='Calculadora'`).
- Formatter is Prettier (`.prettierrc`: single quotes, width 100, `angular` parser for HTML) but there is no npm script: `npx prettier --write <files>`.

## Code conventions

- Angular 2025 naming: `calculadora.ts` / `.html` / `.css` / `.spec.ts` next to each other, class `Calculadora`, no `.component` suffix.
- Template-facing members are `protected readonly` signals; handlers are named for the action (`calculateResult`, `removeLastDigit`). Keep pure math (`evaluate`, `formatNumber`, `countDigits`) as module-level functions at the bottom of `calculadora.ts`, not in the class.
- Use `inject()` for DI, `input()` / `output()` / `model()`, and `@if` / `@for` (with `track`) instead of `*ngIf` / `NgClass`.
- `tsconfig.json` does NOT enable `strict` or `strictTemplates`, despite the skill's "strict mode" wording. Don't assume strict null checks, and don't flip `strict` on casually.
- Specs rely on Vitest globals (`describe` / `it` / `expect` unimported) via `tsconfig.spec.json`; environment is jsdom.

## Calculator behavior (tests depend on it)

- Operators are typed `'+' | '-' | '*' | '/'`; the template renders `− × ÷`. Tests find buttons by their visible glyph, so changing labels or symbols requires updating `calculadora.spec.ts`.
- Display is `<output aria-live="polite">`; tests read its `textContent`.
- Limits: `MAX_DIGITS = 12` input digits, `MAX_PRECISION = 12` output precision. Division by zero / non-finite results show `'Error'`; the next digit press resets. Chained operations evaluate left-to-right as each operator is pressed.

## Styling

- Tailwind v4 is CSS-first: `src/styles.css` holds only `@import 'tailwindcss';`. No `tailwind.config.*`, no `@apply`.
- Use v4 names (`bg-linear-to-br`, `rounded-4xl`, `shadow-2xl`), glass tokens already in `calculadora.html`, and state variants (`hover:`, `active:`, `focus-visible:`, `motion-reduce:`). Component `.css` files are intentionally empty; only add CSS for keyframes/selectors utilities can't express.

## Repo-specific resources

- UI changes should follow `.opencode/skills/frontend-best-practices/SKILL.md` (skill `frontend-best-practices`); the `inspector` subagent is read-only.
- `opencode.json` configures the Context7 MCP server, which needs `CONTEXT7_API_KEY` in the environment.
