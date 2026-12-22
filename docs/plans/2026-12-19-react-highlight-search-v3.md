# react-highlight-search 3.0 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship `react-highlight-search` 3.0: a provider that aggregates per-section wrappers, built-in match navigation, three `matchAcrossElements` modes, `wordMatch`, per-term classes, a CSS Custom Highlight API renderer, `debounceMs`, content exclusion, one DOM element per wrapper, refs instead of `setTriggerSearch`, `groupId` instead of `index`.

**Architecture:** A framework-free core (text model → matching → highlight apply/restore) under `src/core/`, used by `HighlightSearchWrapper`. Wrappers register with an optional `HighlightSearchProvider` through React context; the provider merges group results in document order, owns navigation state and exposes it through a ref and `useHighlightSearch()`.

**Tech Stack:** TypeScript, React (peer `>=16.14`), Rollup (existing build), Vitest browser mode with Playwright Chromium, `@testing-library/react@12` (supports React 16.14).

**Spec:** `docs/superpowers/specs/2026-12-19-react-highlight-search-v3-design.md` (originally written in the demo repo `react-highlight-search-demo`; copy it into the library repo in Task 0).

## Global Constraints

- Peer dependency stays `react >= 16.14`. No React 18/19-only APIs (`useSyncExternalStore`, `useId`, ref as a prop). Use `forwardRef` + `useImperativeHandle`.
- No new runtime dependencies. Bundle stays "a few kB".
- Search stays DOM-based with a `MutationObserver`.
- Library must not change app DOM beyond highlight spans and classes on them; it never opens hidden content.
- Defaults: `ignoreCase: true`, `searchMinLength: 1`, `matchAcrossElements: "inline"`, `wordMatch: "anywhere"`, `renderer: "span"`, `debounceMs: 0`, `ignoreSelector: "[data-hlsearch-ignore]"`, `spanClassName: "hlsearch-span-el"`, `activeClassName: "hlsearch-span-el--active"`, `scrollToActive: { block: "nearest" }`, `as: "div"`.
- `refresh()` takes no arguments.
- Term class / highlight name prefix: `hlsearch-term-<termIndex>`.
- Word characters for `wordMatch`: `[\p{L}\p{N}_]` with the `u` flag; needs ES2018 (Safari 16.4+).
- Version `3.0.0`. Publishing, tagging and GitHub release are NOT part of this plan; stop at a pushed branch / PR and ask the author.

## Review Focus

1. **React re-renders text that is currently highlighted** (a label changes while a search is active): no React `removeChild`/`insertBefore` errors, the new text shows, and it is searched again. Test in Task 3.
2. **A wrapper unmounts while it holds the active match** (a tab is removed): its matches disappear from the provider result, `current` is clamped, no crash. Test in Task 5.
3. **A wrapper mounts while a search is active** (a section added later): it is searched with the current terms and its matches take their document-order place. Test in Task 4.
4. **Two providers on one page with `renderer="highlight"`** (they share `CSS.highlights` names): clearing or unmounting one keeps the other's highlights. Test in Task 6.
5. **A wrapper nested inside another wrapper**: the outer one skips the inner subtree, so nothing is highlighted twice and each match belongs to the innermost group. Test in Task 1 (skip) and Task 4 (grouping).

---

## File structure (proposal: adapt paths to the existing repo layout, keep the responsibilities)

| File | Responsibility |
| --- | --- |
| `src/types.ts` | All public types |
| `src/core/textModel.ts` | Walks a root element, returns text chunks per `matchAcrossElements` mode, honoring `ignoreSelector` and nested wrappers |
| `src/core/findMatches.ts` | Terms → literal, case-aware matches with chunk offsets |
| `src/core/highlight.ts` | Span renderer: wraps matches in spans; restores the DOM |
| `src/core/highlightApi.ts` | Highlight renderer: shared `CSS.highlights` registry with per-instance ranges |
| `src/components/HighlightSearchWrapper.tsx` | One element, search lifecycle, observer, standalone or registered |
| `src/components/HighlightSearchProvider.tsx` | Context, settings inheritance, aggregation, navigation, ref |
| `src/hooks/useHighlightSearch.ts` | Hook over provider context |
| `src/styles.ts` | Default CSS injection (existing 2.x mechanism) |
| `src/index.ts` | Public exports |
| `README.md`, `CHANGELOG.md` | Docs, migration |

### Public types (`src/types.ts`), used by every task

```ts
export type SearchStringType = string | string[];
export type MatchAcrossElements = "always" | "inline" | "never";
export type WordMatch = "anywhere" | "wordStart" | "word";
export type Renderer = "span" | "highlight";
export type GroupId = string | number;

export type SearchSettings = {
  searchString?: SearchStringType;
  ignoreCase?: boolean;
  searchMinLength?: number;
  matchAcrossElements?: MatchAcrossElements;
  wordMatch?: WordMatch;
  renderer?: Renderer;
  debounceMs?: number;
  ignoreSelector?: string;
  spanClassName?: string;
};

export type Match = {
  groupId: GroupId;
  term: string; termIndex: number; text: string;
  range: Range;              // whole match, any renderer
  spans: HTMLSpanElement[];  // [] with renderer "highlight"
};

export type SearchResult = {
  total: number;                        // matches, not spans
  matches: Match[];                     // document order
  byGroup: Record<GroupId, number>;     // 0 for registered groups without matches
  current: number;                      // index in matches, -1 when none
};

export type HighlightSearchWrapperHandle = { element: HTMLElement | null; refresh(): void };
export type HighlightSearchProviderHandle = {
  next(): void; prev(): void; goTo(index: number): void; refresh(): void;
};
```

---

### Task 0: Repository and test setup

**Files:**
- Create: `vitest.config.ts`, `docs/specs/2026-12-19-react-highlight-search-v3-design.md` (copy of the spec), `docs/plans/2026-12-19-react-highlight-search-v3.md` (copy of this plan)
- Modify: `package.json` (devDependencies, `"test"` script)

- [ ] **Step 1:** Locate the library source (`react-highlight-search`, GitHub `oppositeart/react-highlight-search`). If no local checkout is given, ask the author for the path or permission to clone. Create branch `v3` from the default branch.
- [ ] **Step 2:** Read the current source, `rollup.config.*`, stories. Note where 2.x keeps the CSS injection and the escape/offset helpers: reuse them.
- [ ] **Step 3:** Add Vitest browser mode (`vitest`, `@vitest/browser`, `playwright`, `@testing-library/react@12`), keep `react`/`react-dom` devDependencies at `16.14` so tests run on the peer floor. `"test": "vitest run"`.
- [ ] **Step 4:** Write `src/smoke.test.tsx`: renders the 2.x wrapper with `searchString="b"` over `<p>abc</p>`, expects one `.hlsearch-span-el` with text `b`.
- [ ] **Step 5:** Run `npm test`. Expected: 1 passed. Run `npm run build`. Expected: success.
- [ ] **Step 6:** Commit: `chore: test setup for 3.0`.

### Task 1: Text model

**Files:** Create `src/types.ts`, `src/core/textModel.ts`, `src/core/textModel.test.ts`

**Interfaces:**
- Produces:
  ```ts
  type TextChunk = { text: string; segments: { node: Text; start: number; end: number }[] };
  buildTextModel(root: Element, options: { mode: MatchAcrossElements; ignoreSelector: string }): TextChunk[]
  WRAPPER_ATTRIBUTE = "data-hlsearch-wrapper"   // set by every wrapper on its element (Task 3)
  ```

- [ ] **Step 1: Failing tests** (render HTML into a container, call `buildTextModel`, compare `chunks.map(c => c.text)`):
  - `always joins everything`: `<div>Agents<label>View Agents</label></div>` → `["AgentsView Agents"]`
  - `inline joins inline elements`: `<p>Hello <b>World</b></p>` → `["Hello World"]`
  - `inline breaks at blocks and br`: `<div>Agents</div><div>View</div>` → `["Agents", "View"]`; `Hello<br>World` → `["Hello", "World"]`
  - `inline treats display:none as a boundary`: `<span>a</span><span style="display:none">b</span><span>c</span>` → `["a", "b", "c"]`
  - `inline-block and contents count as inline`: `<span style="display:inline-block">a</span><span style="display:contents">b</span>` → `["ab"]`
  - `never splits every text node`: `<p>Hello <b>World</b></p>` → `["Hello ", "World"]`
  - `skips ignored subtrees`: `<p>a<span data-hlsearch-ignore>X</span>b</p>`, mode `inline` → `["ab"]`
  - `skips nested wrappers`: `<p>a<span data-hlsearch-wrapper>X</span>b</p>` → no chunk contains `X`
  - `skips script, style, template content`
  - `segments map offsets to nodes`: for `"Hello World"` the second segment is the `World` node with `start: 6, end: 11`
- [ ] **Step 2:** Run `npx vitest run src/core/textModel.test.ts`. Expected: FAIL (module missing).
- [ ] **Step 3:** Implement `buildTextModel`. Depth-first walk of `root.childNodes`. Element is a boundary when mode is `never` (every text node is its own chunk) or, in `inline`, when `getComputedStyle(el).display` does not start with `inline` and is not `contents`, or the element is `<br>`. Read each element's computed style once per call. The root itself is never a boundary. An ignored element is skipped but still follows the boundary rule for chunking.
- [ ] **Step 4:** Run the test file. Expected: all pass.
- [ ] **Step 5:** Commit: `feat(core): text model with matchAcrossElements modes`.

### Task 2: Matching and highlighting

**Files:** Create `src/core/findMatches.ts`, `src/core/highlight.ts`, tests next to them

**Interfaces:**
- Consumes: `TextChunk` (Task 1)
- Produces:
  ```ts
  type RawMatch = { chunk: number; start: number; end: number; text: string; term: string; termIndex: number };
  normalizeTerms(terms: SearchStringType | undefined, minLength: number): string[]  // dedupe, drop short, keep order
  findMatches(chunks: TextChunk[], terms: SearchStringType | undefined,
              options: { ignoreCase: boolean; minLength: number; wordMatch: WordMatch }): RawMatch[]
  toRange(chunks: TextChunk[], match: RawMatch): Range
  type Highlighted = { term: string; termIndex: number; text: string; range: Range; spans: HTMLSpanElement[] };
  applyHighlight(chunks: TextChunk[], matches: RawMatch[], spanClassName: string):
    { highlighted: Highlighted[]; restore(changedNodes?: Set<Node>): void }
  ```

- [ ] **Step 1: Failing tests**
  - `findMatches`: `"a.b"` does not match `"axb"`;
    `["view","export"]` → matches of `export` have `term: "export"`, `termIndex: 1`; `["", "x", "x", "view"]` → `view` has `termIndex: 1`;
    `wordMatch` over `"View Agents, preview"` with `"view"`: `anywhere` 2, `wordStart` 1, `word` 1; `"age"` with `word` → 0, with `wordStart` → 1;
    Cyrillic: `"смотр"` with `wordStart` over `"Просмотр смотреть"` → 1 (`смотреть`);
    a chunk boundary counts as a word boundary (`<div>pre</div><div>view</div>`, `word` → 1); `["a.b","a.b",""]` over `"a.b a.b"` → 2 matches; `["cat","cats"]` over `"cats"` → one match `"cats"`; `ignoreCase:false` + `"Agent"` over `"agent"` → 0; `minLength:3` + `["ab","abc"]` over `"ab abc"` → 1; `minLength: 0` behaves as 1; `undefined` / `""` / `[]` → `[]`.
  - `applyHighlight`: `<p>Hello <b>World</b></p>` (mode `inline`), term `"lo Wo"` → one highlighted match with 2 spans, texts `"lo "` and `"Wo"`, both with `spanClassName` and `hlsearch-term-0`, `range.toString() === "lo Wo"`; `restore()` returns `innerHTML` to the original string and keeps the original `Text` node objects in place (identity check).
- [ ] **Step 2:** Run both test files. Expected: FAIL.
- [ ] **Step 3:** Implement. Matching: `normalizeTerms` (filter non-strings and terms shorter than `max(minLength, 1)`, dedupe, keep order → `termIndex`), then sort a copy by length desc, escape, wrap each in a capture group so the matched term is known, join with `|`, flags `gu` + `i` when `ignoreCase`, run per chunk. `wordStart` adds `(?<![\p{L}\p{N}_])` before the alternation, `word` adds it before and `(?![\p{L}\p{N}_])` after. Highlight: same strategy as 2.x — insert new text/span nodes *before* the original text node and shrink the original node to the remaining tail, never remove React-owned nodes; `restore(changedNodes)` removes inserted nodes and puts the original text back unless the node is in `changedNodes` (React changed it meanwhile).
- [ ] **Step 4:** Run tests. Expected: pass.
- [ ] **Step 5:** Commit: `feat(core): literal matching and reversible highlighting`.

### Task 3: `HighlightSearchWrapper` standalone

**Files:** Rewrite `src/components/HighlightSearchWrapper.tsx`; create `src/components/HighlightSearchWrapper.test.tsx`; modify `src/styles.ts` (add default `.hlsearch-span-el--active` style)

**Interfaces:**
- Consumes: Tasks 1–2
- Produces:
  ```ts
  type HighlightSearchWrapperProps = SearchSettings & {
    groupId?: GroupId;
    as?: React.ElementType;
    onMatchData?: (data: SearchResult) => void;
    children?: React.ReactNode;
  } & Omit<React.HTMLAttributes<HTMLElement>, keyof SearchSettings | "children">;
  HighlightSearchWrapper: React.ForwardRefExoticComponent<… & React.RefAttributes<HighlightSearchWrapperHandle>>
  // internal, used by Task 4:
  type GroupResult = { groupId: GroupId; highlighted: Highlighted[] };   // Highlighted from Task 2
  runSearch(): GroupResult
  ```

- [ ] **Step 1: Failing tests**
  - `renders exactly one element`: `<HighlightSearchWrapper as="ul" className="x" id="y">` → container's only child is `ul.x#y` with `data-hlsearch-wrapper`.
  - `accepts several children and text`.
  - `calls onMatchData once per search`: change `searchString` from `""` to `"b"` → spy called once with `{ total: 1, current: -1, byGroup: { [groupId]: 1 } }`, `matches[0].spans[0].textContent === "b"`.
  - `reruns when content text changes`: rerender children text `"abc"` → `"bbb"` → last call `total: 3`, no console errors (Review Focus 1: the text sits in a highlighted node during the rerender).
  - `ignored subtree mutations do not rerun`: changing text inside `[data-hlsearch-ignore]` does not call `onMatchData`.
  - `ref.refresh() reruns`, `ref.element` is the rendered element.
  - `auto groupId`: without `groupId` the reported group id is stable across rerenders.
  - `debounceMs` (fake timers): `debounceMs={300}`, typing `"a"`, `"ab"` within 300 ms → no search until 300 ms after `"ab"`, then one `onMatchData`; changing to `""` clears highlights immediately; a content change reruns immediately.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement with `forwardRef` + `useImperativeHandle`. One element via `React.createElement(as, { ...rest, ref, "data-hlsearch-wrapper": "" }, children)`. Search runs in an effect keyed on the serialized settings (JSON of `searchString` as in 2.x) and on `MutationObserver` (`childList`, `characterData`, `subtree`) records, ignoring records whose target is inside an ignored subtree or is a span this wrapper inserted. Before each search: `restore(changedNodes)` from `characterData` records, then `takeRecords()` after highlighting so own mutations never loop. Standalone: report `SearchResult` with `current: -1`. Auto `groupId`: a module counter assigned once per instance in a ref. Debounce: keep the applied terms in state, update them through a timer when `debounceMs > 0` and the new terms are non-empty; clear the timer on unmount.
- [ ] **Step 4:** Run. Expected: pass. Run the Task 1–2 tests again.
- [ ] **Step 5:** Commit: `feat: single-element HighlightSearchWrapper with ref and groupId`.

### Task 4: `HighlightSearchProvider` aggregation

**Files:** Create `src/components/HighlightSearchProvider.tsx`, `src/components/context.ts`, `src/components/HighlightSearchProvider.test.tsx`; modify the wrapper to register

**Interfaces:**
- Consumes: wrapper `runSearch()` (Task 3)
- Produces:
  ```ts
  type HighlightSearchProviderProps = SearchSettings & {
    activeClassName?: string;
    scrollToActive?: boolean | ScrollIntoViewOptions;
    onMatchData?: (data: SearchResult) => void;
    onActiveChange?: (match: Match | null) => void;
    children?: React.ReactNode;
  };
  // context value used by Task 5 and the hook
  type ProviderContextValue = {
    settings: Required<SearchSettings>;
    register(groupId: GroupId, element: HTMLElement, runSearch: () => GroupResult): () => void;
    report(groupId: GroupId, result: GroupResult): void;
    state: SearchResult; next(): void; prev(): void; goTo(i: number): void; refresh(): void;
  };
  ```

- [ ] **Step 1: Failing tests**
  - `wrappers inherit settings`: provider `searchString="a"`, two wrappers without props → both highlight.
  - `wrapper settings override`: one wrapper with `searchString="b"` highlights only `b`.
  - `one onMatchData per terms change for all groups`: 3 wrappers, change terms → provider spy called once, `total` = sum, `byGroup` has all 3 ids (0 for empty).
  - `matches are in document order across groups`: wrappers rendered in order `B, A` with `groupId` `"a"`/`"b"` → `matches[0].groupId === "b"`.
  - `late-mounted wrapper is searched and placed in order` (Review Focus 3).
  - `nested wrapper owns its matches` (Review Focus 5): outer `"o"` containing inner `"i"`, both text `"x"` → `byGroup` `{ o: 1, i: 1 }`, total 2.
  - `works in StrictMode` (double effects): totals not doubled.
  - `duplicate groupId warns in development`.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement. Wrappers register in an effect and unregister on cleanup. Merge settings `provider < wrapper`. When settings change, every registered wrapper reruns; group results are collected and flushed once (batch per macrotask/microtask, builder's choice). Order groups by `compareDocumentPosition` of their elements; spans inside a group are already in order.
- [ ] **Step 4:** Run. Expected: pass; earlier suites pass.
- [ ] **Step 5:** Commit: `feat: HighlightSearchProvider aggregates wrappers`.

### Task 5: Navigation, active match, hook

**Files:** Create `src/hooks/useHighlightSearch.ts`, `src/components/navigation.test.tsx`; modify the provider; update `src/index.ts`

**Interfaces:**
- Consumes: provider context (Task 4)
- Produces: `useHighlightSearch(): SearchResult & { next(): void; prev(): void; goTo(i: number): void; refresh(): void }`; provider `ref: HighlightSearchProviderHandle`; exports in `src/index.ts`: `HighlightSearchProvider`, `HighlightSearchWrapper`, `useHighlightSearch`, all types from `src/types.ts`.

- [ ] **Step 1: Failing tests** (spy on `Element.prototype.scrollIntoView`)
  - `current starts at 0 on new terms, -1 with no matches`.
  - `next/prev wrap around`: 3 matches, `prev()` from 0 → 2, `next()` from 2 → 0; `goTo(5)` is ignored.
  - `active spans get activeClassName, previous lose it`.
  - `onActiveChange fires before scroll`: `onActiveChange` unhides the group's element; the scroll spy is called after that, once, with `{ block: "nearest" }`.
  - `no scroll when the match stays hidden` and `scrollToActive={false}` never scrolls.
  - `content rerun keeps current, clamped`: at `current: 2` of 3, text change leaves 2 matches → `current: 1`; same terms with more matches keep `2`.
  - `active group unmounts` (Review Focus 2): its matches leave the result, `current` clamped, `onActiveChange` called with the new active match or `null`.
  - `hook outside provider throws` with message containing `HighlightSearchProvider`.
  - `wrapper onMatchData current` is the index of the active match within that group, else -1.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement. On active change: swap `activeClassName`, call `onActiveChange`, then `requestAnimationFrame` → if `match.range.getClientRects().length > 0` and `scrollToActive !== false`, call `scrollIntoView(options)` on `match.spans[0]` (Task 6 adds the range-based path for the highlight renderer).
- [ ] **Step 4:** Run the whole suite. Expected: pass.
- [ ] **Step 5:** Commit: `feat: match navigation and useHighlightSearch`.

### Task 6: CSS Custom Highlight API renderer

**Files:** Create `src/core/highlightApi.ts`, `src/core/highlightApi.test.ts`; modify the wrapper (renderer switch), the provider (active highlight), `src/styles.ts` (default `::highlight()` styles)

**Interfaces:**
- Consumes: `RawMatch`, `toRange` (Task 2), navigation (Task 5)
- Produces:
  ```ts
  supportsHighlightApi(): boolean
  createHighlightLayer(): {
    set(name: string, ranges: Range[]): void;   // replaces this layer's ranges under that name
    clear(): void;                              // removes all ranges of this layer, other layers keep theirs
  }
  ```

- [ ] **Step 1: Failing tests**
  - `renderer="highlight"` does not change the DOM: `innerHTML` before and after a search is identical; `CSS.highlights.get("hlsearch-span-el").size` equals `total`; `Match.spans` is `[]`, `Match.range.toString()` is the matched text.
  - per-term names: `["view","export"]` → `CSS.highlights.get("hlsearch-term-1")` contains only `export` ranges.
  - active match: after `next()` the active range is the only one in `CSS.highlights.get("hlsearch-span-el--active")`, and that highlight has a higher `priority` than the base one.
  - shared registry (Review Focus 4): two providers on one page; clearing provider A's search keeps provider B's ranges; unmounting A removes only A's ranges.
  - fallback: with `CSS.highlights` stubbed as `undefined`, `renderer="highlight"` renders spans and `console.warn` is called once.
  - text change reruns: changing text in highlight mode updates ranges (the observer still sees React's mutations).
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement. A module-level registry `name → { highlight: Highlight; owners: Map<layer, Range[]> }`; `set` rebuilds that name's `Highlight` from all owners' ranges; remove a name from `CSS.highlights` when no owner has ranges. Navigation and scrolling use `match.range` (`range.getClientRects().length > 0` for visibility, scroll via `range.startContainer.parentElement`).
- [ ] **Step 4:** Run the whole suite. Expected: pass.
- [ ] **Step 5:** Commit: `feat: CSS Custom Highlight API renderer`.

### Task 7: Docs and release preparation

**Files:** Modify `README.md`, `package.json` (`"version": "3.0.0"`), stories; create `CHANGELOG.md`

- [ ] **Step 1:** README per the spec's "Documentation" section: quick start (single wrapper), accordion and settings-tabs examples with a provider, props tables, `matchAcrossElements` table, `wordMatch` table, per-term colors, `renderer` with a `::highlight()` styling example and browser support, `debounceMs`, excluding content, refs, flex-layout note, "Migrating from 2.x" table (`index`→`groupId`, `wrapperIndex`→`match.groupId`/`byGroup`, `matchesFound`→`total`, `spanElements`→`matches[].spans`, `setTriggerSearch`→`ref.current.refresh()`, `children` now `ReactNode`).
- [ ] **Step 2:** Update Storybook stories: replace 2.x examples, add accordion and tabs stories with ↑/↓ through `useHighlightSearch()`, plus controls for `wordMatch`, `renderer` and `debounceMs`, and a multi-term story with a color per term.
- [ ] **Step 3:** `CHANGELOG.md` entry for 3.0.0 (breaking changes first).
- [ ] **Step 4:** Run `npm test`, `npm run build:production`, `npm pack --dry-run`. Expected: tests pass; the tarball contains only `dist`, `README.md`, `LICENSE`, `package.json`; report the minified and gzipped size of `dist/index.esm.mjs` (2.x: ~4 kB / <2 kB).
- [ ] **Step 5:** Commit: `docs: 3.0 README, migration and changelog`. Push the branch / open a PR only if the author agreed. **Do not publish to npm or create a tag.**
