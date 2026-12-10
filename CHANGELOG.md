# Decision log — Weather Dashboard (Task 1)

## 2026-12-09 — State tool for saved-locations collection

- **Did:** Decision recorded; no feature code written yet.
- **Options considered:** `useState` vs `useReducer` for the saved-locations collection + per-item fetch lifecycle. Criteria given: consistency of add/remove/refetch, expressing per-item `idle → loading → success/error` lifecycle, unit-testability of update logic. Reading pointed to: `docs/hooks.md` → _Basic Hooks_ (`useState`) and _Advanced Hooks_ (`useReducer`); `docs/README.md` → state tool row.
- **Decision & justification:** Student chose `useReducer` — "все в одном месте, централизированная логика и более простой способ управлять всем этим делом".
- **Concepts explained:** props vs state; `useState` (pass a computed value) vs `useReducer` (dispatch an intent/action, one pure function computes next state); common mistakes (mutating instead of setter; side effects inside reducer).
- **Skills used:** /explain
- **TODO:** Sketch component decomposition (what components exist, what state each holds, where fetch happens, how errors surface) before writing code.

## 2026-12-09 — Component layout plan

- **Did:** Agreed visual decomposition; no code written yet.
- **Options considered:** Three visual blocks proposed by student, checked against `docs/TASK.md` features 2–7 (units selector must sit next to the Search button; Error Boundary + test button required). Reading pointed to: `docs/TASK.md` functional requirements.
- **Decision & justification:** Student's layout — header: search input + button (centered), units toggle and error-trigger button top-right; main: current city weather (text placeholder before a city is chosen); saved-locations block bottom-right.
- **Concepts explained:** plan shaping only; loading/error/success are states inside the blocks.
- **TODO:** Error Boundary placement, fallback and recovery is its own pending decision — decide when building that feature. Next slice: empty component shells, then wire logic step by step.

## 2026-12-10 — Component shells built

- **Did:** Student built empty shells: `Header` (search form, units button, error button), `Main`, `Saves`; `App` renders `Page`, which composes the three. No logic yet.
- **Options considered:** Student's own layout (see previous entry); review found the search button inside the form defaults to `type="button"`, so it will need `type="submit"` (or a click handler) when search is wired, and the input will become controlled.
- **Decision & justification:** Skeleton accepted as-is; fill in slice by slice.
- **Concepts explained:** composition (App → Page → blocks), semantic tags; correct command is `pnpm format:fix` to write formatting (`pnpm format` only checks).
- **TODO:** Wire search input (controlled) + submit; then fetch with loading/error states.
