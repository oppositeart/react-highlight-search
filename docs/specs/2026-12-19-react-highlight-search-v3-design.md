# react-highlight-search 3.0: provider, navigation, cleaner API

Status: design, not implemented. Library: `react-highlight-search` (current version 2.0.2).
The demo in this repo (`react-highlight-search-demo`) is where the pain points below were found.

## Intent

Make the library convenient for the way it was meant to be used: **one `HighlightSearchWrapper` per section**
(accordion section, tab, card), with a shared search across all of them. Today in 2.x the user has to
assemble the results of several wrappers by hand and write match navigation themselves.
In the demo that took about 40 lines plus workarounds. 3.0 moves this into the library.

Reference scenarios:

1. **Accordion** (this demo): categories of permissions, each in its own wrapper; the search opens
   the categories that have matches; ↑/↓ moves through matches.
2. **Settings tabs**: `Security / Performance / Appearance / General`, each tab in its own wrapper.
   **All tabs stay mounted**, inactive ones are hidden by the app with `hidden`. Tabs with matches get a
   marker (`Security • 2`); ↑/↓ moves through matches across tabs, switching the tab.

## Goals

- `HighlightSearchProvider`: shared search settings and aggregated results across wrappers.
- Built-in navigation (next / prev / current), importable as a hook.
- Control over matching across element boundaries (three modes).
- One DOM element per wrapper instead of two nested `div`s.
- Excluding content from the search with an attribute.
- Replace `setTriggerSearch` with a ref; rename `index`.
- Fix: `onMatchData` is called once per search (today: first with 0, then with the result).
- Which term produced a match, and a class per term (different colors for different words).
- Word-aware matching: anywhere, from the start of a word, or whole words.
- An alternative renderer on the CSS Custom Highlight API that does not touch the DOM.
- A debounce for the search terms.
- Accent-insensitive search, RegExp terms and inline styles (added 2026-12-22, approved by the author).

## Non-goals

- Searching content that is not in the DOM (unmounted tabs, virtualized lists). Considered and dropped:
  the reference tabs scenario keeps all tabs mounted. A `countMatches(text, ...)` helper for data-level
  search is not part of 3.0.
- Fuzzy search, search inside `<input>`/`<textarea>` values.
- Showing/hiding sections or tabs. The library only reports which group the active match is in;
  opening the section or switching the tab is the app's job.

## Anti-goals

- The library must not change the app's DOM beyond the highlight spans and classes on them
  (no forced opening of `hidden` content, no inline styles on app elements).
- No new runtime dependencies; the bundle stays around a few kB.
- No regression in a single-wrapper setup: one wrapper without a provider keeps working
  with the same ease as in 2.x (with renamed props).

## Constraints

- Peer dependency stays `react >= 16.14`. Do not use APIs that require React 18/19
  (`useSyncExternalStore`, `useId`, ref as a regular prop). Use `forwardRef`.
- The search stays DOM-based with a `MutationObserver`, as in 2.x.
- This is a breaking release: **3.0** with a "Migrating from 2.x" section in the README.
- `wordMatch` needs regex lookbehind and Unicode property escapes (ES2018; Safari 16.4+). Document it.

## Approaches considered

| Approach | Trade-offs | Decision |
| --- | --- | --- |
| One wrapper around everything, groups found via a selector (`groupBy: "[data-section]"`) | Navigation and totals are free, but section identity is tied to DOM attributes and matches can cross section boundaries | Rejected |
| Wrapper per section without a provider (status quo 2.x) | Section identity via `index`, isolation per section, but aggregation and navigation are on the user | Rejected |
| **Provider over per-section wrappers** | Simple like one wrapper, isolated like several; more code in the library | **Chosen** |
| Compatible 2.1 (provider only) vs 3.0 (provider + breaking fixes) | 2.1 keeps old code working but leaves the extra divs, `index`, `setTriggerSearch`, the double callback | **3.0**: the requested changes (removing wrappers, renaming `index`, removing `setTriggerSearch`) break the API anyway |

## Design

### Components and hook

```tsx
import {
  HighlightSearchProvider,
  HighlightSearchWrapper,
  useHighlightSearch,
} from "react-highlight-search";

<HighlightSearchProvider
  searchString={terms}
  onMatchData={handleResult}
  onActiveChange={(match) => match && setOpenTab(match.groupId)}
>
  <SearchBar /> {/* uses useHighlightSearch() for ↑/↓ and the counter */}
  {tabs.map((tab) => (
    <HighlightSearchWrapper key={tab.id} groupId={tab.id} as="section" hidden={tab.id !== openTab}>
      …
    </HighlightSearchWrapper>
  ))}
</HighlightSearchProvider>
```

### `HighlightSearchProvider` props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `searchString` | `string \| RegExp \| (string \| RegExp)[]` | required | See RegExp terms below |
| `ignoreCase` | `boolean` | `true` | |
| `searchMinLength` | `number` | `1` | Per term |
| `matchAcrossElements` | `"always" \| "inline" \| "never"` | `"inline"` | See below |
| `wordMatch` | `"anywhere" \| "wordStart" \| "word"` | `"anywhere"` | See below |
| `renderer` | `"highlight" \| "span"` | `"highlight"`, `"span"` in Safari | See below |
| `debounceMs` | `number` | `0` | See below |
| `ignoreSelector` | `string` | `"[data-hlsearch-ignore]"` | See below |
| `spanClassName` | `string` | `"hlsearch-span-el"` | |
| `ignoreAccents` | `boolean` | `false` | See below |
| `spanStyle` | `CSSProperties` | | See below |
| `activeStyle` | `CSSProperties` | | See below |
| `activeClassName` | `string` | `"hlsearch-span-el--active"` | Added to every span of the active match, in addition to `spanClassName` |
| `scrollToActive` | `boolean \| ScrollIntoViewOptions` | `{ block: "nearest" }` | `false` disables scrolling |
| `scrollOnSearch` | `boolean` | `false` | Also scroll to the first match of every new search |
| `onMatchData` | `(data: SearchResult) => void` | | Once per search, after all wrappers have finished |
| `onActiveChange` | `(match: Match \| null) => void` | | When the active match changes |
| `children` | `ReactNode` | | |
| `ref` | `HighlightSearchProviderHandle` | | `{ next(options?), prev(options?), goTo(i), refresh() }` |

Wrappers inside the provider inherit all search settings. A wrapper may override any of them for itself.

### `HighlightSearchWrapper` props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `groupId` | `string \| number` | auto (mount order) | Replaces `index`. An identifier, not a position |
| `as` | element type | `"div"` | The only DOM element the wrapper renders |
| any HTML attributes | | | `className`, `hidden`, `id`, `aria-*`… go to that element |
| `searchString` | `string \| string[]` | inherited | Unchanged from 2.x. Required without a provider; inside a provider optional, overrides the provider's terms for this group |
| other search settings | | inherited | `ignoreCase`, `searchMinLength`, `matchAcrossElements`, `wordMatch`, `renderer`, `debounceMs`, `ignoreSelector`, `spanClassName`: override for this group |
| `onMatchData` | `(data: SearchResult) => void` | | Results of this group only |
| `children` | `ReactNode` | | No longer limited to one element |
| `ref` | `HighlightSearchWrapperHandle` | | `{ element, refresh() }` |

Without a provider the wrapper works standalone, as in 2.x: it takes the search settings from its own
props and reports through its own `onMatchData`. Navigation requires a provider: a single wrapper
is wrapped in a provider to get it.

### Data

```ts
type Match = {
  groupId: string | number;
  term: string | RegExp;    // the search term that matched (an equal RegExp, not the same object)
  termIndex: number;        // its index in searchString after removing duplicates and empty terms
  text: string;             // the matched text
  range: Range;             // covers the whole match, with any renderer
  spans: HTMLSpanElement[]; // renderer "span": one match can be split into several spans; "highlight": []
};

type SearchResult = {
  total: number;                                 // number of matches, not spans
  matches: Match[];                              // in document order
  byGroup: Record<string | number, number>;      // matches per group, 0 for groups without matches
  current: number;                               // index in matches, -1 when there are none
};
```

`useHighlightSearch()` returns `SearchResult & { next, prev, goTo, refresh }`.
Called outside a provider it throws an error with a clear message.

### Navigation

- `next()` / `prev()` move through `matches` in document order and wrap around.
- When the search terms change, `current` becomes `0` (or `-1` with no matches).
- When the search reruns because the content changed and the terms did not, the
  active match stays the same one if its own section did not change, even when matches appear or
  disappear before it (`current` follows it, no `onActiveChange`, no scroll). If its own section
  changed, `current` keeps its position, clamped to the new number of matches.
- Only `next()`, `prev()` and `goTo()` scroll, also when the match is already the active one. A new
  search does not scroll, so the page stays in place while the user types. With `scrollOnSearch` it
  scrolls to its first match; the first render and content changes never scroll.
- After a search, the first `next()` / `prev()` goes to the first match if it is not visible (off the
  screen, scrolled out of a box, or in a closed section), so it is not skipped. When scrolling can't show
  it (closed section or `scrollToActive={false}`), `onActiveChange` is called with it again.
  `startAtFirst: false` always goes on to the next match.
- Order: on a change of the active match the provider adds `activeClassName` to its spans, calls
  `onActiveChange(match)`, and only then `next()` / `prev()` / `goTo()` scroll, **after the app had a chance to render**
  (next animation frame after the resulting React update). This lets the app open the section or switch
  the tab first. If the match is still not visible at that point (an element with `display: none`
  on the way up), the provider does not scroll.

### `matchAcrossElements`

| Mode | Behavior | Example |
| --- | --- | --- |
| `"always"` | Text of all text nodes is joined, as in 2.x | `Hello <b>World</b>` is found; `"sview"` is found at the junction of `Agents` and `View Agents` |
| `"inline"` (default) | Joined within inline elements; a separator at the boundary of a non-inline element and at `<br>` | `Hello <b>World</b>` is found; `"sview"` is not |
| `"never"` | Each text node is searched on its own | Neither is found |

"Inline" is decided by `getComputedStyle(el).display`: values starting with `inline` (`inline`,
`inline-block`, `inline-flex`…) and `contents` count as inline; everything else, including `none`, is a
boundary. Computed styles are read once per element per search.

A boundary is a separator that never matches: no match spans two blocks, so `"Hello World"` is not
found in `<div>Hello</div><div>World</div>` or `Hello<br>World`, and all spans of one match sit inside
one block. Whitespace inside text nodes is matched as is (raw `textContent`, as in 2.x), without
collapsing. *(Design calls, not confirmed by the author: simplest text model, predictable counts.)*

### Terms

Every match reports its `term` and `termIndex`. `termIndex` counts the terms of `searchString` in the
order given, after removing duplicates and terms shorter than `searchMinLength`. With
`searchString={["view", "export"]}` every match of `export` has `termIndex: 1`.

Highlights of a term get the class `hlsearch-term-<termIndex>` in addition to `spanClassName`
(renderer `"span"`), or are also registered under the highlight name `hlsearch-term-<termIndex>`
(renderer `"highlight"`). The prefix is fixed and documented. When two terms start at the same place
the longer one wins, as in 2.x.

### `wordMatch`

| Mode | Behavior | `"view"` in `"View Agents, preview"` |
| --- | --- | --- |
| `"anywhere"` | As in 2.x | 2 matches |
| `"wordStart"` | The match must start at the start of a word | 1 match (`View`) |
| `"word"` | The match must start and end at word boundaries | 1 match (`View`) |

A word character is a Unicode letter, digit or `_` (`[\p{L}\p{N}_]`), so word boundaries work for Cyrillic
and other scripts, not only for ASCII like JavaScript's `\b`. Chunk boundaries from
`matchAcrossElements` also count as word boundaries.

### `ignoreAccents`

Default `false`. `"cafe"` matches `café` and the other way around, composed or decomposed.
`match.text`, spans and ranges cover the original text, including combining marks.

- Removes the marks U+0300–U+036F after canonical decomposition, so Latin, Greek, Cyrillic and
  Vietnamese accents are ignored and scripts whose marks are letters (Devanagari, Korean, Japanese) are not.
- `ł`, `ø`, `đ` have no decomposition and are mapped to `l`, `o`, `d`. `ё` equals `е`.
- `й`, `ї`, `ў` are letters of their own and stay different from `и`, `і`, `у`.
- One letter never becomes two: `ß` and `æ` don't match `ss` and `ae`.

Considered: a `sanitize(text)` callback as in react-highlight-words. More flexible, but every user
would have to write it.

### RegExp terms

`searchString` takes a RegExp, or an array that mixes strings and RegExps. Strings stay literal.
Considered: a `regex` flag. Rejected, it would turn every term into a pattern.

- A RegExp uses its own flags. `ignoreCase`, `ignoreAccents`, `wordMatch` and `searchMinLength`
  apply to strings only. `g` and `y` make no difference.
- Overlaps: the match that starts first wins, then the longer one, then the earlier term.
- Empty matches are skipped.
- RegExps are compared by pattern and flags, so an inline `/abc/` doesn't rerun the search.
- `^` and `$` are the edges of a chunk of `matchAcrossElements`: a block in `"inline"` mode.
- A slow pattern blocks the page; the README warns against running untrusted ones.

### `spanStyle` and `activeStyle`

React style objects set on the highlight spans. `spanStyle` is a search setting (provider or wrapper),
`activeStyle` is a provider prop applied on top of it to the active match, next to `activeClassName`.
Inline styles win over classes, so with a `spanStyle` background the active match needs `activeStyle`.

- Changing a style updates the existing spans: no new search, the active match stays.
- They need elements: when `renderer` is not set, using either one switches to `"span"`. With an explicit
  `renderer="highlight"` both are ignored, with a development warning.

### Class names

`spanClassName` and `activeClassName` accept several classes separated by spaces. When a match stops
being active, only the classes that `activeClassName` added are removed. Classes need elements: when
`renderer` is not set, a name other than the default one switches to `"span"`, like inline styles. With an
explicit `renderer="highlight"` each name is registered as a highlight name.

### `renderer`

- `"span"`: wraps matches in `<span>` elements, as in 2.x. Any CSS works on the spans.
- `"highlight"` (default): uses the CSS Custom Highlight API. The library registers `StaticRange`s (live
  ranges make every DOM removal slow with thousands of matches) under highlight names
  and does not change the DOM at all: no split text nodes, no gaps in flex layouts, no mutations that
  React or the observer can see. Styling goes through `::highlight(name)`, which supports only a
  limited set of properties (color, background-color, text-decoration, text-shadow).
  Highlight names: `spanClassName`, `activeClassName` (higher priority) and `hlsearch-term-<i>`.
  `Match.spans` is empty; navigation, scrolling and visibility checks use `Match.range`.
- When the browser has no `CSS.highlights`, or the content is in another document, `"highlight"` falls
  back to `"span"`.
- WebKit (Safari, all iOS browsers) has the API but doesn't paint highlights in text whose box is anonymous:
  next to a block, directly inside flex or grid boxes, buttons (bugs 290307 and 307455), nor in SVG. There the
  default is `"span"`; an explicit `renderer="highlight"` is respected. Painting can't be detected from a
  script, so the engine is recognized by `navigator.vendor`.
- Scrolling goes to the match's range, not to its parent element, which can be longer than the screen.
- `CSS.highlights` is one registry per document. Several providers or standalone wrappers with the same
  names share one `Highlight` per name; each instance adds and removes only its own ranges, so the time of a
  search doesn't depend on the number of other wrappers. `CSS.highlights` is the only shared state, so two
  copies of the library on one page work too.
- Changing the renderer, class names or inline styles keeps the active match; only a change of the terms or
  the matching options starts at the first match.
- Default styles are injected for both renderers.

### `debounceMs`

- A change of `searchString` is applied after `debounceMs` ms without further changes. `0` applies it
  immediately, as today.
- Clearing the search (no terms left) is applied immediately, without waiting.
- Only changes of the terms are debounced. Reruns because content changed, `refresh()` and changes of
  other settings run immediately.
- The debounce runs where `searchString` is set: on the provider for inherited terms, on a wrapper for
  its own `searchString`.

### Excluding content

- Subtrees matching `ignoreSelector` (default `[data-hlsearch-ignore]`) are not searched.
- Mutations inside such subtrees do not rerun the search. This allows live counters and badges
  as plain text next to searched content.

### Refs instead of `setTriggerSearch`

Wrapper and provider use `forwardRef` + `useImperativeHandle`. `refresh()` takes **no arguments**:
what to search always comes from `searchString` (confirmed by the author: 2.x `triggerSearch` was never
called with text other than `searchString`). It is only needed when something the `MutationObserver`
can't see changes, e.g. a class switching an element between inline and block in `"inline"` mode.
Inside a provider the same `refresh()` is available from `useHighlightSearch()`.

Considered and dropped: a declarative `refreshKey` prop (the author: it may confuse users) and
observing `class`/`style`/`hidden` attributes automatically (reruns on every section toggle, still blind to
stylesheet changes). The ref and the hook are the only ways to rerun a search manually.

### One DOM element

The wrapper renders exactly one element (`as`, default `div`) and puts its ref on it.
The two nested `div`s of 2.x are gone.

### Fixes

- `onMatchData` is called once per search with the final result (2.x calls it first with 0).
- The provider batches the results of all wrappers from one change of the search terms into
  one `onMatchData` call.

### Removed in 3.0

| 2.x | 3.0 |
| --- | --- |
| `index` | `groupId` |
| `wrapperIndex` in match data | `match.groupId`, `byGroup` |
| `matchesFound` | `total` |
| `spanElements` | `matches[].spans` (flatten if needed) |
| `setTriggerSearch` | `ref.current.refresh()`; the search reruns on its own when content changes |
| `children: ReactElement` | `children: ReactNode` |

### Documentation

README for 3.0: quick start with one wrapper; accordion and settings tabs as examples with a provider;
the props tables above; `wordMatch`, `renderer` (with a `::highlight()` styling example and the
browser support note) and per-term colors; a section on flex layouts (a highlight splits a text node, so put text that sits
in a flex container with `gap` into its own element); "Migrating from 2.x" with the table above.

## Release scope

The work ends with a built, tested 3.0 on a branch / pull request of the library repo, with the version
bumped, a changelog entry, a package contents dry-run (`npm pack --dry-run`) and a bundle size check.
Publishing to npm, tagging and the GitHub release are a separate step that needs the author's explicit
go-ahead. *(Design call: a published major can't be taken back.)*

## Left to the builder

- Internal structure: how wrappers register with the provider (context + registration), how the search
  of several wrappers is batched (microtask or frame), how document order between groups is determined
  (`compareDocumentPosition`).
- Default styles for `activeClassName` (in line with the current default `#7ec9ff`).
- Storybook stories for the new scenarios and tests.
- After release: move this demo to the per-section wrappers with a provider (separate task).
