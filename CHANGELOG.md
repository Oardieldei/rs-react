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

## 2026-12-10 — Note: scope of the reducer decision

- **Did:** Clarified with student that `useReducer` covers only the saved-locations collection; the search input text is a single simple value managed with `useState` (as required by `docs/TASK.md` Feature 2). Student asked whether a plain `let` variable changed via `onChange` would work — explained it would not: the component is rebuilt on each render, so a plain variable resets and loses the typed text; state is the memory that survives re-renders.
- **Options considered:** n/a — clarification, not a new decision.
- **Decision & justification:** Unchanged (see 2026-12-09 entry). Student set the Search button `type="submit"`; remaining for this slice: controlled input + form `onSubmit` preventing page reload.
- **Concepts explained:** scope of `useReducer` vs `useState`; why component-local plain variables don't persist across renders.
- **TODO:** Finish controlled input + submit handler, then fetch.

## 2026-12-10 — Search form wired (controlled input + submit)

- **Did:** Student made the search input controlled (`useState` + `value`/`onChange`), submit prevents page reload and calls optional `onSearch(query)` prop; temporary `console.log` to remove later. Button `type="submit"` already set earlier.
- **Options considered:** slice defined in previous steps; student implemented handlers with explicit React event types.
- **Decision & justification:** Slice accepted as built; `onSearch` prop is the seam for lifting the searched city to the parent (next slice).
- **Concepts explained:** controlled input; why plain `let` variables don't persist across renders.
- **TODO:** Thread searched city from `Search` up to `Page` state, then connect fetch (Open-Meteo: name → coordinates → weather).

## 2026-12-10 — City lifted to Page, shown in Main; state pushed

- **Did:** Student pushed the skeleton to GitHub. Searched city now flows `Search` → `Header` (forwards `onSearch`) → `Page` (`useState` on the city string) → `Main` (receives `city` prop, shows it when non-empty). `Main` also renders the «Weather Dashboard» heading, which satisfies the starter smoke test.
- **Options considered:** n/a — implementation of the agreed slice; `Page` holds the searched-city state as the common parent of `Header` and `Main`.
- **Decision & justification:** Unchanged; minor cleanup noted (rename `SearchProps` in `Header` to `HeaderProps` to avoid confusion).
- **Concepts explained:** lifting state up (common parent holds the value, passes it down as props, passes a setter-callback down); pre-push hook runs tests, starter smoke test expects a heading.
- **TODO:** Fetch coordinates by city name from Open-Meteo geocoding in `Main` (temporary console output), then weather by coordinates.
