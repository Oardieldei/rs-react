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

## 2026-12-10 — CI failure diagnosed: coverage below 80%

- **Did:** GitHub CI failed on push (email report). Reproduced locally with the same steps as `.github/workflows/ci.yml`: lint, format check and build pass; `pnpm coverage` fails — statements/lines 77.77% vs required 80% (tests themselves pass 1/1). Uncovered: `Search.tsx` submit/change handlers (lines 12–18, 22).
- **Options considered:** none — diagnosis only. Fix is adding a small behavior test for `Search` (type a city, submit, expect `onSearch` called), which is part of Feature 8 work anyway. Lowering the coverage threshold was not considered.
- **Decision & justification:** Unresolved (not student's call) — student to write the test; recorded here so the red CI has an honest trail.
- **Concepts explained:** CI runs lint/format/coverage/build on every push; coverage gate threshold; the Node 20 deprecation line in the email is only a warning.
- **TODO:** Student adds `Search` test to lift coverage ≥80%, then push; afterwards continue with the API slice.

## 2026-12-10 — Props chain vs Context for the search input

- **Did:** No code change; student decided the searched-city value keeps travelling by props (`Page` → `Header` → `Search`).
- **Options considered:** prop drilling vs `useContext` ("box"). Criteria given: how often the value changes (context re-renders all consumers on change), chain depth (two levels here), whether middlemen actually use the value. Reading pointed to: `docs/hooks.md` → _Basic Hooks_ → "Context in Hooks".
- **Decision & justification:** Student chose prop drilling — "хук будет нагромождением без пользы" (context would be over-engineering for a fast-changing value over a two-level chain).
- **Concepts explained:** prop drilling vs context box (`createContext` + Provider + `useContext`); context suits infrequently changing shared data.
- **Skills used:** /explain
- **TODO:** API slice — fetch coordinates by city name in `Main`, then weather; plus the deferred `Search` test for coverage.

## 2026-12-10 — Geocoding fetch in Main (console stage)

- **Did:** Student added `src/api/cityApi.ts` (`getCityInfo`: typed geocoding response, `response.ok` check) and a `useEffect` in `Main` keyed on `city` (guards empty input) that logs the geocoding result to the console.
- **Options considered:** n/a — first fetch slice; separation into an api module was the student's choice.
- **Decision & justification:** Unchanged; review notes: URL should use `encodeURIComponent` for names with spaces/symbols, and `&language=ru` was suggested for Russian names in the response (student omitted it — names come back in English).
- **Concepts explained:** fetch in an effect reacting to prop change; empty-value guard; stale-response protection deferred to the real weather-display slice (Feature 6 criteria).
- **TODO:** Weather request by coordinates, then loading/error UI states; deferred `Search` test for coverage.

## 2026-12-10 — Effect cleanup strategy: ignore stale responses

- **Did:** Student chose how effects handle stale fetch responses; implementation is the next step. Also fixed earlier review notes in `cityApi.ts`: `encodeURIComponent` on the city name and `&language=ru` when the query contains Cyrillic.
- **Options considered:** (1) ignore stale responses via a per-effect-run flag checked after `await`; (2) abort requests with `AbortController` (real cancellation, needs signal plumbing). Criteria: wasted traffic vs code complexity. Reading pointed to: `docs/hooks.md` → _Basic Hooks_ → `useEffect` (cleanup).
- **Decision & justification:** Student chose ignoring — "Трафик будет съедаться минимально, а лишнее нагромождение помешает моему обучению".
- **Concepts explained:** effect cleanup function runs before re-run/unmount; the ignore flag must live inside the effect so each run has its own; errors from ignored requests should also be dropped.
- **TODO:** Student adds the ignore flag to the `Main` effect; then weather request by coordinates.

## 2026-12-10 — Ignore-flag cleanup implemented in Main

- **Did:** Student implemented the chosen stale-response protection in `Main`: `let ignore = false` inside the effect, checked after `await` in both `try` and `catch`, cleanup flips it to `true`. Fixes to `cityApi.ts` (URL encoding, `language=ru` for Cyrillic queries) included.
- **Options considered:** n/a — implementation of the previous entry's decision.
- **Decision & justification:** Unchanged (ignore stale responses). Student explained the mechanism back correctly: each effect run checks its own `ignore`; the next effect's start triggers the previous effect's cleanup, which flips the previous run's variable.
- **Concepts explained:** per-effect-run closure over the flag variable; React runs cleanup before re-running the effect; the sync effect returns cleanup immediately while the async load continues in the background.
- **TODO:** Weather request by coordinates (loading/error UI afterwards); deferred `Search` test for CI coverage.

## 2026-12-10 — Weather fetched and assembled; displayed next

- **Did:** Student added `weatherApi.ts` (typed weather response), guarded missing geocoding result (throws «Город не найден») and missing `current_weather` (throws «Погода не дошла») so types narrow correctly, and assembled one clean object (name, country, temperature, windspeed, weathercode) logged to console. Ignore-flag checks cover both success and error paths.
- **Options considered:** Assembling a single domain object vs passing raw API responses up — student proposed assembly; default units are °C / km/h, `temperature_unit` comes with the units toggle later; `weathercode` numbers will map to human words in UI.
- **Decision & justification:** Student's assembly proposal accepted — "потом будет проще с таким объектом работать".
- **Concepts explained:** array access `results[0]` + narrowing guards make types legal; WMO weathercode meanings (0 clear, 1–3 cloudy, 61 rain, 71 snow, 95 storm).
- **TODO:** Put assembled object into state and render it in `Main`; then loading indicator + human-readable error (Feature 3); deferred `Search` test for CI coverage.

## 2026-12-11 — Weather object in state, rendered in Main

- **Did:** Student stored the assembled object in `useState<WeatherInfo | null>(null)` in `Main` and renders its fields when present; fixed the `country` type mismatch with `place.country ?? ''` (geocoding country is optional). In `catch`, info is reset to `null` — review noted this reset sits outside the `ignore` check, so a stale failed request could wipe fresh data; student to move it inside the guard.
- **Options considered:** country as optional `country?: string` vs `?? ''` fallback — student chose the fallback.
- **Decision & justification:** Object stored with `useState` (single value); `useReducer` remains reserved for the saved-locations collection per earlier decision. Student also worked out that destructuring names in `useState` are arbitrary — position (value, setter) is what matters.
- **Concepts explained:** objects are stored/replaced whole (mutation doesn't trigger re-render; React compares references); `null` initial state means "nothing loaded yet"; type narrowing with `??`.
- **TODO:** Loading indicator + human-readable error in `Main` (Feature 3); move `setInfo(null)` inside the ignore guard; deferred `Search` test for CI coverage.

## 2026-12-11 — Catch guard fixed; pre-push check

- **Did:** Student moved `setInfo(null)` inside the `ignore` check in `catch`. Verified locally: typecheck/build and tests pass; lint only warns (`Main` exceeds max lines per function — future custom-hook extraction candidate). Format check fails on `Main.tsx` — student to run `pnpm format:fix` before committing (pre-commit hook would block otherwise).
- **Options considered:** n/a — verification step.
- **Decision & justification:** Unchanged; CI coverage remains below 80% by student's earlier choice to defer the `Search` test.
- **Concepts explained:** pre-commit (lint+format) vs pre-push (tests) vs CI (all + coverage gate) checks.
- **TODO:** `pnpm format:fix`, commit, push; then loading/error UI (Feature 3) and the deferred `Search` test.

## 2026-12-11 — Extract weather fetch into a custom hook

- **Did:** Decision recorded; implementation next. Background: `Main` passes lint with a max-lines warning (67 > 50); its effect holds the whole fetch chain.
- **Options considered:** keep fetch inline in `Main`, vs extract into a custom hook (e.g. `useWeather`). Criteria given: the same fetch+refetch logic is needed per saved item (Features 4/6), hook testability in isolation, component size. Reading pointed to: `docs/hooks.md` → _Custom Hooks_.
- **Decision & justification:** Student chose extraction — "переиспользуемая логика лучше" and wants to learn custom hooks.
- **Concepts explained:** a custom hook is just a function named `use*` that calls other hooks inside — a way to move hook-using logic out of a component.
- **TODO:** Student creates `useWeather` hook with current behavior (info only); then add loading/error states (Feature 3); deferred tests (student will write them after all logic is done).

## 2026-12-11 — useWeather extraction done (pure move)

- **Did:** Student moved the fetch chain into `src/hooks/useWeather.ts` (`useWeather(city)` returns `info`); `Main` shrank to calling the hook and rendering. Behavior unchanged. Format check clean; lint now only warns that `useWeather` itself is slightly over the max-lines limit (52 > 50) — non-blocking, loader extraction is future cleanup. Minor: error log text still says `Main.tsx` — to rename.
- **Options considered:** n/a — implementation of the previous decision.
- **Decision & justification:** Unchanged. Student's mental model confirmed: a custom hook is a plain `use*`-named function calling built-in hooks — "обёртка" for reuse/extraction.
- **Concepts explained:** custom hook = function + built-in hooks inside; name prefix `use` is what permits hook calls.
- **TODO:** Add loading/error states to the hook and render them in `Main` (Feature 3); rename stale log text; deferred tests.

## 2026-12-11 — Loading/error states via useWeather (Feature 3)

- **Did:** Student extended `useWeather` with `isLoading` and `error` states (set at effect start, cleared on success, error text from `err instanceof Error` check in `catch`, `finally` clears loading) and renders loading/error/info in `Main`. Hook now returns `{ info, isLoading, error }`.
- **Options considered:** n/a — implementation of Feature 3; review notes: `console.error` still present (TASK requires clean console — remove), `setIsLoading(false)` duplicated in success branch and `finally` (harmless), `Main` destructures via intermediate variables (direct destructuring is cleaner).
- **Decision & justification:** Unchanged; student's conceptual question resolved — the hook "returns multiple times" because React re-runs the component/hook function after every state change, each run returning the current box values (initial → loading → data/error), and the screen redraws to match.
- **Concepts explained:** re-render cycle (state change → function re-runs → fresh return values → screen redraw); which hook returns what (`useWeather` returns the bundle, `useEffect` inside only triggers work); multiple `useState` boxes are normal.
- **TODO:** Remove `console.error`; wire units toggle into fetch (`temperature_unit`); then saved-locations slice (Feature 4) with the logged `useReducer` decision; deferred tests.

## 2026-12-11 — Derived isLoading (lint fix), welcome placeholder

- **Did:** Student extracted the fetch chain into `src/api/getFullInfo.ts` (plain async function, no hooks; hook now only manages state), fixed the missing-`await` type error, removed stale `console.error`, and replaced stored `isLoading` with a derived value (`loadedCity` state set in success/error branches; `isLoading = city set && loadedCity !== city`) after oxlint `set-state-in-effect` blocked the commit. `setError(null)` moved into the success branch; `Main` mutually excludes loading/error/info and shows a welcome placeholder initially. Verified: lint clean, types/build/tests pass; `useWeather.ts` still needs `pnpm format:fix` before commit.
- **Options considered:** storing `isLoading` + sync reset in effect (lint-rejected) vs deriving it from `loadedCity` during render — latter implemented. Promise `.then/.catch` vs async/await clarified as the same pattern in two notations.
- **Decision & justification:** Unchanged architecture; the derived-loading shape is the lint-compliant expression of the same behavior.
- **Concepts explained:** `set-state-in-effect` rule (no synchronous setState at effect start; derive during render, set in async callbacks); re-render returns fresh values each time; api functions vs hooks boundary (network-only logic = plain function).
- **TODO:** `pnpm format:fix`, commit, push. Next slices: units toggle wiring, saved-locations with `useReducer` + `useLocalStorage`, Error Boundary; deferred tests.

## 2026-12-12 — Units toggle wired (refetch on switch)

- **Did:** Student wired the °C/°F button: `fahrenheit` state in `Page` → `Header` (label + click) and → `Main` → `useWeather(city, tempType)` → `getFullInfo`/`weatherApi` (`temperature_unit=fahrenheit`). First attempt didn't refetch on toggle because the effect depended only on `[city]`; fixed by adding `tempType` to deps and generalizing the loaded-marker to a combined key (`loadedFor = "city|tempType"`, derived `isLoading` compares against it).
- **Options considered:** derived-loading key as one combined string vs two markers with `||` — student chose the combined key. Units persistence: task requires units stored per saved location (Feature 2/4 shape), not persisted globally; current-search units live in `useState`.
- **Decision & justification:** Student chose the combined-string key — "он правильнее и надёжнее, а мне нужно учиться писать правильно".
- **Concepts explained:** effect dependency array must include every input the fetch depends on (including units); loading derivation must key on the full request identity, not just the city.
- **TODO:** Run `pnpm format:fix` (5 files), commit, push. Next: saved-locations slice (Feature 4, `useReducer` decision already logged) and the pending Error Boundary design decision; tests still deferred by student.

## 2026-12-13 — Error Boundary design decided (Feature 7)

- **Did:** Decision recorded; implementation next. Distinguished the two error kinds: network errors already handled (`catch` → UI text), render errors not yet — the Error button must crash a component during render so the boundary catches it (a bad-city fetch would not demo the boundary since `catch` intercepts it first).
- **Options considered:** Boundary placement: around main content only / around whole app / per-block. Fallback: text only, text+buttons. Recovery: page reload vs in-place reset. Reading pointed to: `docs/README.md` → React Error Boundary link.
- **Decision & justification:** Student chose boundary around the whole app — "для наглядности, чтобы это было похоже на реальную ошибку, а не на демонстрацию текста в блоке"; fallback = text + two buttons («обновить (ошибка)» / «обновить (успех)»); recovery via fixing state, not page reload.
- **Concepts explained:** class-only component with `getDerivedStateFromError` + `componentDidCatch`; crash flag state must live above the boundary (in `Page`) since children unmount on catch; recovery needs both flag reset and boundary error cleared.
- **TODO:** Student implements `ErrorBoundary` class + crash flag wiring; saved-locations slice (Feature 4) afterwards; tests still deferred.

## 2026-12-13 — Error Boundary implemented (Feature 7)

- **Did:** Student implemented `ErrorBoundary` (class component; `getDerivedStateFromError` + `componentDidCatch` logging) wrapping the whole app per the design decision, a separate `ErrorScreen` fallback with a single «Пофиксить» button (the redundant re-crash fallback button was dropped by student's own reasoning), crash flag `shouldThrow` in `Page` armed by the Header Error button and thrown during `Main` render, and recovery via boundary `handleReset` (calls `onReset` to lower the flag + clears own `hasError`). Verified locally: lint clean, typecheck/build and tests pass; formatting of the five touched files still needs `pnpm format:fix`.
- **Options considered:** per earlier entry; implementation corrected two placements during review — throw must live in a boundary child (not in `Page` itself, which sits above the boundary), and `handleReset` is defined inside the boundary class (it needs both `props.onReset()` and own `setState`), passed down to `ErrorScreen`; direction of propagation clarified (Page → onReset down; handleReset internal, onFix/resetPage down to screen).
- **Decision & justification:** Unchanged (whole-app boundary, heal-in-place). Student independently dropped the redundant fallback button after seeing it would do nothing.
- **Concepts explained:** boundary catches only descendants; two distinct states (`shouldThrow` in Page vs `hasError` in class); children unmount on catch, ancestor state survives.
- **TODO:** `pnpm format:fix`, commit, push. Next: saved-locations slice (Feature 4) with logged `useReducer` + `useLocalStorage` hook; tests still deferred by student.

## 2026-12-13 — Saved-locations design choices (Feature 4/5)

- **Did:** Student added a (not yet wired) save button in `Main` shown on successful weather. Design choices recorded before implementation.
- **Options considered:** Refresh policy on load: show cached weather + manual per-item refresh vs auto-refetch all on load. Task places no limit on saved count (checked `docs/TASK.md`); duplicates policy open.
- **Decision & justification:** Student chose cache-first ("лучше кэш, чем спамить запросами к серверу") — cached `weather` with `fetchedAt` shown after reload, refreshed per item on demand. Cap: maximum 5 saved cities ("чтобы не париться с версткой"). Re-saving an existing city updates its entry instead of duplicating.
- **Concepts explained:** localStorage stores the list (identity: name/coords/units); weather inside is a stale-able cache keyed by `fetchedAt`; task imposes no count limit.
- **TODO:** Implementation order: add latitude/longitude to assembled weather object → `useLocalStorage` hook → `useReducer` collection state in `Page` (with cap/dedupe in reducer) → wire save button → list UI with remove/refetch; tests still deferred.

## 2026-12-13 — Reducer built; cap policy revised to evict-oldest

- **Did:** Student added latitude/longitude to the assembled weather object, built `useLocalStorage` (generic; review fixed literal `'key'` read, stringified fallback, missing export — student to finish those fixes), created shared `src/types.ts`, and wrote `savedReducer` with five actions (add/remove/refetchStart/refetchSuccess/refetchError). Verified: lint clean, typecheck/build pass. Review caught and student fixed: dedupe check must precede eviction (updating an existing city must not evict), and eviction must be pure (`slice(1)`, not mutating `state.shift()`).
- **Options considered:** Full-list policy revised by student: silent ignore when full → evict-oldest (first) when adding a new city beyond 5. Reducer purity: id/timestamp enter via action payload from outside, keeping the reducer pure/testable.
- **Decision & justification:** Student chose evict-oldest — silent refusal would make saving "просто не работать" with no feedback. Dedupe by name updates the existing entry preserving its `id`.
- **Concepts explained:** reducer purity (no mutation, no clock/randomness inside); immutability via map/filter/slice; functional setter pattern needed to combine `useReducer` logic with the storage hook.
- **TODO:** Extend `useLocalStorage` setter to functional updates (mirror `useState`, so Page can do `setSaved(prev => savedReducer(prev, action))`); wire state in `Page`, save button dispatch, `Saves` list UI with remove/refetch + per-item effects; tests still deferred.

## 2026-12-14 — Saved list wired: storage, reducer, render + remove (intermediate)

- **Did:** Student finished `useLocalStorage` (lazy initializer with try/catch parse, functional setter `(v | (prev => v))` mirroring `useState`, writes JSON on set), wired collection state in `Page` (`useLocalStorage<SavedLocation[]>` + `dispatch = action => setSaved(prev => savedReducer(prev, action))`), passed `savedCities`/`dispatch` to `Saves`, and built the extracted `SavedCity` row component (name, cached temp with per-item unit suffix, status text, working remove button). Verified at last check: typecheck/build and lint clean (format needs `pnpm format:fix` before commit).
- **Options considered:** none new — implementation of logged decisions; review fixes en route: hook initializer must read by variable `key` (not literal `'key'`) and fall back to the value itself (not its stringified form); dispatch prop type reused as `(action: Action) => void` in both `Saves` and `SavedCity`; list `key` belongs in the `map`, not inside the row component; status text indexed by `status`, error text shown separately.
- **Decision & justification:** Unchanged (cache-first, cap 5 evict-oldest, dedupe-update by name preserving `id`). Student's understanding of the update chain confirmed: events flow up (button → dispatch), data flows down (props from `Page`), one state holder.
- **Concepts explained:** functional-updater setter pattern; `key` identity in lists; props-down/events-up data flow; effects of re-render cascade on reference change.
- **TODO:** Wire Main's save button to dispatch `add` (build `SavedLocation` from current weather: fresh id, coords, current units, weather snapshot with `fetchedAt`); per-item refetch button + effect (dispatch start/success/error); then `pnpm format:fix`, commit, push; tests still deferred.

## 2026-12-14 — Save flow wired (add from Main)

- **Did:** Student built `toSavedLocation(info, isFahrenheit)` in `src/reducer/addCity.ts` (fresh UUID, coords from `WeatherInfo`, units derived from the flag, weather snapshot `{tempC, code, fetchedAt}`, status `success`), moved `WeatherInfo` into shared `src/types.ts` (without the stray `tempType` field), and wired Main's «Сохранить город» button to `dispatch({type:'add', ...})` via a `dispatch` prop from `Page`. Verified: typecheck/build and lint clean. Save path now end-to-end: search → weather → save → reducer (dedupe/cap) → `Page` state → `localStorage` → row in `Saves`.
- **Options considered:** assembly inline in `Main` vs separate pure builder function — student chose separate function (cleaner `Main`, testable). `tempC` stores the fetched temperature as-is; the °C/°F suffix at render comes from the item's own `units`.
- **Decision & justification:** Unchanged (cache-first, evict-oldest cap 5, dedupe by name). Minor cleanup owed: drop the dummy `error: ''` field in the builder (absent field is correct).
- **Concepts explained:** pure builder injecting impure bits (UUID, clock) before dispatch keeps the reducer pure; type annotation on the result object prevents literal widening (`string` vs `Status`).
- **TODO:** Per-item refetch: button in `SavedCity` dispatches `refetchStart`; effect on `status==='loading'` fetches weather by stored coords/units (no geocoding) and dispatches success/error — Feature 6 pattern. Then `pnpm format:fix` + commit/push. Remaining overall: unit tests (Feature 8, coverage gate currently red), styling, deploy, PR.

## 2026-12-14 — Per-item refetch: separate hook chosen

- **Did:** Decision recorded; implementation next. Explained the refetch chain (button → `refetchStart` → status `loading` → effect fetches by stored coords → success/error dispatch) and that per-item refetch must run through `useEffect` per Feature 6 (async click handler alone is not compliant).
- **Options considered:** effect inline in `SavedCity` vs separate custom hook `useRefetch` encapsulating the effect. Criteria: component size/simplicity now vs modularity/testability.
- **Decision & justification:** Student chose the separate hook — "буду учиться модульности".
- **Concepts explained:** effect keyed on `status` transition to `loading`; guard-return for other statuses; ignore-flag reuse; units boolean derived from `item.units`; missing `current_weather` treated as an error result.
- **TODO:** Student implements `useRefetch` + «Обновить» button (disabled while loading); then format/commit/push; tests (Feature 8) remain the big outstanding block.

## 2026-12-14 — Per-item refetch implemented (Feature 6 complete)

- **Did:** Student built `useRefetch(item, dispatch)` hook (effect keyed on `item.id`/`item.status`, guard-return unless `loading`, ignore-flag cleanup, fetches by stored coords with units from `item.units`, dispatches success with fresh snapshot or error), called it from `SavedCity`, added «Обновить» button (`refetchStart`, disabled while loading), and refactored `Button` props to extend `React.ButtonHTMLAttributes` with `...rest` forwarding (so `disabled`/`onClick` pass through). Verified: typecheck/build pass; lint shows only exhaustive-deps warnings in `useRefetch` (non-blocking).
- **Options considered:** effect inline in `SavedCity` vs separate hook — student chose the hook (recorded earlier). Status line in the row was dropped during fixes (error text still shown); loading is signalled by the disabled button.
- **Decision & justification:** Unchanged. Student's understanding confirmed: calling `useRefetch(savedCity, dispatch)` at component top wires the hook's effect into the row lifecycle.
- **Concepts explained:** `...rest` prop forwarding in wrapper components; effect-by-status-transition pattern; exhaustive-deps warnings meaning.
- **TODO:** `pnpm format:fix`, commit, push. Remaining overall: unit tests (Feature 8 — coverage gate red until then; reducer/hook/Search are the natural first targets), styling pass, deploy + PR.

## 2026-12-14 — useCallback polish; localStorage slice complete

- **Did:** Student stabilized identities to silence exhaustive-deps: `set` in `useLocalStorage` wrapped in `useCallback([key])`, `dispatch` in `Page` wrapped in `useCallback([setSavedCities])`, full deps listed in `useRefetch`. Verified: lint clean (no warnings), typecheck/build pass. One syntax slip fixed en route (missing paren in the `useCallback` arrow params).
- **Options considered:** n/a — polish; earlier noted as harmless due to the ignore-flag guard.
- **Decision & justification:** Unchanged; student chose to do the polish to "учиться писать правильно".
- **Concepts explained:** `useCallback` memoizes function identity until deps change; effect deps must list everything the effect reads.
- **TODO:** `pnpm format:fix`, commit, push. Remaining: unit tests (Feature 8), styling, deploy, PR.

## 2026-12-14 — Test scope measured; strategy decision pending

- **Did:** Measured coverage baseline with only the starter smoke test: statements 32.72% (165 total), lines 34.19%, branches 16.85%, functions 25% — all below Feature 8 gates (statements ≥80%, others ≥50%). Zero-coverage areas: all `src/api`, `src/reducer`, `useRefetch`, `SavedCity` at 9%.
- **Options considered:** Mocking level: fetch-level mocks (tests URL building/ok-checks; more setup) vs api-module mocks via `vi.mock` (simpler for hook/component tests). Order: pure logic first (reducer, builders, api) for fastest coverage vs components first.
- **Decision & justification:** Unresolved (not student's call) — presented to student; choice recorded when made.
- **Concepts explained:** coverage gates per metric; behavior tests (RTL + userEvent) vs implementation details; no real network in tests.
- **TODO:** Student picks mocking level/order, then writes tests slice by slice: reducer+builder → api (fetch mock) → hooks (renderHook) → components (RTL) → boundary.

## 2026-12-14 — Unit tests complete; coverage gates passed (Feature 8)

- **Did:** Student wrote the full test suite (71 tests, 15 files): reducer + `toSavedLocation` (pure logic, incl. eviction invariant caught by the >5 test), api layer with stubbed `fetch` (success/`!ok`/not-found/units-in-URL/Cyrillic encoding) and module mocks for `getFullInfo`, hooks via `renderHook` (`useLocalStorage`: read/write/corrupt-JSON fallback; `useWeather`/`useRefetch`: loading/success/error/stale-ignore), components via RTL (`Search`, `SavedCity`, `Header`/`Main` states, `ErrorBoundary` fallback+reset, `Page` integration). Final coverage: statements 96.42%, lines 97.45%, branches 85.05%, functions 92.45% — all Feature 8 gates passed (≥80% statements/lines, ≥50% branches/functions). Lint shows warnings only (long test functions, require-await in mocks); format clean; build green.
- **Options considered:** Mocking level decided per-file as issues arose (fetch stubs for api units, module mocks for orchestration/hooks) — student's stated approach ("решать вопросы по мере появления").
- **Decision & justification:** Student targeted the task minimum ("исходить из необходимого покрытия по заданию") and exceeded it; eviction >5 test drove the reducer fix to restore the ≤5 invariant.
- **Concepts explained:** fetch stubbing (`vi.stubGlobal` + response literals), `renderHook` testing, behavior assertions via RTL roles, ignore-branch coverage via stale-response tests.
- **TODO:** Push. Remaining submission items: styling pass (optional polish, e.g. weathercode words), deploy (required — −20 if missing), PR into `functional-components`.

## 2026-12-14 — Requirements audit: logic complete except tests/deploy

- **Did:** Cross-checked implementation against `docs/TASK.md` (logic only; tests/styles excluded by student). Verified by grep: no `any`/`ts-ignore`, exactly one class component (`ErrorBoundary`). Smoke test passes.
- **Options considered:** n/a — audit.
- **Decision & justification:** n/a — audit. Findings: F2 layout/search/units selector ✓ (units apply to search, stored per-location); F3 fetch in units + loading indicator + human-readable errors with clean console ✓ (boundary logging is the required exception); F4 add/remove/refetch + fixed `SavedLocation` shape + pure `useReducer` ✓; F5 `useLocalStorage` persistence ✓; F6 search + per-item refetch via `useEffect` with ignore-cleanup ✓; F7 boundary class + fallback + test button + logging ✓. Known display simplification: weathercode shown as a number (word mapping belongs to the styling pass).
- **Concepts explained:** n/a — audit.
- **TODO:** Unit tests (Feature 8, coverage gate), styling pass, deploy + PR into `functional-components`.

## 2026-12-14 — Deploy to GitHub Pages via GitHub Actions

- **Did:** Added `base: '/rs-react/'` to `vite.config.ts`; created `.github/workflows/deploy.yml` (trigger: push to `functional-components_oardieldei` + `workflow_dispatch`; `pnpm install --frozen-lockfile` → `pnpm build` → upload `dist` artifact → deploy Pages); added favicon link in `index.html`. Verified locally: build green, asset paths in `dist/index.html` under `/rs-react/`, coverage gates passed; format check still red on `index.html`/`deploy.yml` (fix pending).
- **Options considered:** GitHub Pages via GitHub Actions vs other static hosting — task requires a public deploy linked from the PR; criteria: free, native to the repo, build runs in CI.
- **Decision & justification:** GitHub Pages (via GitHub Actions) — student chose it "чтобы начать работать с gh actions и проверить, как собирается сборка при деплое на гитхабе".
- **Concepts explained:** Vite `base` for a project subpath on GitHub Pages; Actions pipeline: checkout → setup-node/pnpm → install → build → upload artifact → deploy-pages.
- **TODO:** `pnpm format:fix`, commit, push; Settings → Pages → Source: GitHub Actions; verify deployed site; PR into `functional-components` with the deploy link.

## 2026-12-14 — Deploy switched to the course Pages workflow; own workflow removed

- **Did:** Removed own `.github/workflows/deploy.yml` and `base: '/rs-react/'` from `vite.config.ts`. The own workflow published only its `dist` as the whole Pages site, overwriting the course multi-module site (root served the app, `/functional-components/` returned 404). Deployment now relies on the course `pages.yml` (on `main`): after green CI on `functional-components_*` branches it builds the module with `--base=/rs-react/functional-components/`, saves it into the `pages-builds` branch (`site/functional-components`), and publishes the accumulated site.
- **Options considered:** (A) remove own workflow, rely on the course `pages.yml`; (B) keep own workflow but adapt it to the `pages-builds` structure with `base: '/rs-react/functional-components/'`; (C) deploy to separate hosting (Netlify/Vercel). Criteria: multi-module single-site structure, live link required in PR, risk of overwriting other modules, student's learning goal with Actions.
- **Decision & justification:** Variant A — student: "С Actions я уже немного разобрался и деплой прошел, а теперь сделаем так, как изначально нужно было по заданию, лишнее уберем".
- **Concepts explained:** one Pages deployment replaces the entire site, so two publishers conflict; course split of save-to-`pages-builds` and publish-accumulated-site; `--base` CLI override beats config `base`.
- **TODO:** commit + push; wait for CI → course `workflow_run` publish; verify `https://oardieldei.github.io/rs-react/functional-components/`; put that link in the PR.

## 2026-12-14 — Deploy verified live at the course subpath; PR opened

- **Did:** Fixed access to the course deployment: the `github-pages` environment rejected deploys from `functional-components_oardieldei` (annotations on the PR) until its deployment-branch policy allowed the branch. Then re-running the old own-deploy run (attempt 3 — a re-run executes the workflow file from that run's commit, where `deploy.yml` still existed) overwrote the course site again; re-triggering the course publish restored it. Site verified live at `https://oardieldei.github.io/rs-react/functional-components/`. PR #1 (`functional-components_oardieldei` → `functional-components`) is open.
- **Options considered:** unchanged from the previous entry (variant A already chosen and logged).
- **Decision & justification:** Unchanged (variant A). Student confirmed the deployed app works at the subpath link.
- **Concepts explained:** environment deployment-branch protection rules gate jobs before any step runs; re-running an old workflow run resurrects the workflow version from its commit; last publisher wins because a Pages deployment replaces the whole site.
- **TODO:** Fill the PR body: deployment link (subpath URL above), requirement checkboxes with points, score.

## 2026-12-14 — Styling pass complete; weather-code labels; tests synced

- **Did:** Added `src/styles/` with an aggregator `style.css` (`@import` of per-component CSS files) imported once in `main.tsx`; wired `className`s in components (header/main/search/saves/button states); centered the save button (`display: block; width: fit-content; margin: 0 auto`). Added `getWeatherLabel(code)` in `src/api/getWeatherLabel.ts` mapping WMO codes to coarse labels (Ясно/Облачно/Туман/Дождь/Снег/Гроза/Неизвестный тип погоды), fixing the 85/86 snow-shower misclassification and adding the unknown-code fallback. Renamed visible texts (ErrorScreen "Запланированная ошибка!", SavedCity idle "Не обновлялось") and set `toSavedLocation` status to `'idle'`; synced the 3 affected existing tests and added `getWeatherLabel.test.ts` (17 cases). Final verification: 88 tests pass (16 files), coverage statements 96.49% / branches 86.66% / functions 92.59% / lines 97.5% (all task gates passed), lint warnings only, build green with CSS bundle.
- **Options considered:** style organization (folder + CSS aggregator vs per-component TS imports vs one global file); weather-label granularity (exact WMO labels vs coarse groups — student asked for general labels like "ясно"/"облачно"); status semantics for freshly saved cities (`'success'` vs `'idle'`).
- **Decision & justification:** Folder with aggregator — student proposed "папка с файлами стилей, один общий файл с импортами всех остальных"; coarse weather groups as implemented in `getWeatherLabel`; `'idle'` kept in `toSavedLocation` with tests updated to match.
- **Concepts explained:** Vite CSS handling (import in TS entry, dev injection, prod bundle + auto `<link>` in built index.html); CSS `@import` order and cascade; global (non-scoped) classes and BEM naming; `margin: auto` centers only block-level shrink-to-fit boxes; TS narrowing of `info: WeatherInfo | null` applies only inside the guard, not above it; WMO code groups are non-contiguous (rain 80–82 sits between snow 71–77 and snow showers 85–86), so a plain threshold ladder needs a separate rung; tests assert user-visible texts, so renames require test sync.
- **TODO:** `pnpm format:fix` (tabs in `getWeatherLabel.test.ts`), commit + push the styling changes; fill the PR body (see previous entry).
