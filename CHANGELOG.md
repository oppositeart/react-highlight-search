# Changelog

## 3.0.0

### Breaking changes

- `HighlightSearchWrapper` renders one element (a `div` by default, set with `as`) instead of two nested `div`s. HTML attributes like `className`, `id` and `hidden` go to that element.
- `index` is replaced by `groupId` (`string | number`, automatic when not set).
- `onMatchData` receives `{ total, matches, byGroup, current }` instead of `{ wrapperIndex, matchesFound, spanElements }`. Each match has `groupId`, `term`, `termIndex`, `text`, `range` and `spans`. The type `OnMatchDataPropsType` is replaced by `SearchResult`.
- `setTriggerSearch` is removed. Use `ref.current.refresh()` on the wrapper or the provider; the search still reruns on its own when the content changes.
- Matches no longer cross block elements by default: `matchAcrossElements` defaults to `"inline"`. Use `matchAcrossElements="always"` for the 2.x behavior.
- Matches are highlighted with the CSS Custom Highlight API by default, not with `<span>` tags (Safari and old browsers still get tags). Your own CSS for `.hlsearch-span-el` needs matching `::highlight()` rules, and `match.spans` is empty. Set `renderer="span"` for the 2.x behavior. With your own `spanClassName`, matches still get tags.
- `children` is now `ReactNode`: several children and plain text are allowed.
- `package.json` has an `exports` map: only `react-highlight-search` itself can be imported, not files inside `dist`.

### New

- `HighlightSearchProvider`: shared search settings for several wrappers, one result for all of them in document order, matches per group.
- Built-in navigation: `next()`, `prev()`, `goTo()`, `refresh()` from `useHighlightSearch()` or the provider's ref, an `activeClassName` on the active match, scrolling to a match when you move to it (`scrollToActive`), or already while typing (`scrollOnSearch`), and `onActiveChange`.
- After a search, the first `next()` or `prev()` goes to the first match if it isn't visible (off the screen or in a closed section). `next({ startAtFirst: false })` always goes on to the next one.
- `matchAcrossElements`: `"always"`, `"inline"` or `"never"`.
- `wordMatch`: `"anywhere"`, `"wordStart"` or `"word"`, with Unicode word boundaries.
- A highlight name or class per term (`hlsearch-term-<termIndex>`) and the matched `term` / `termIndex` on every match.
- `ignoreAccents`: `cafe` also finds `café`.
- RegExp search terms: `searchString` takes a `RegExp`, also mixed with strings in an array. `match.term` is `string | RegExp`.
- Inline styles with `spanStyle` and `activeStyle`. They need elements, so matches get `<span>` tags unless `renderer` is set. The same goes for your own class names.
- `spanClassName` (and the new `activeClassName`) accept several classes separated by spaces; 2.x threw an error.
- Highlighting with the CSS Custom Highlight API, which doesn't change the DOM and is about twice as fast as tags. Old browsers get tags automatically. So does Safari, which has the API but leaves some matches unpainted. `renderer` (`"highlight"` or `"span"`) sets the mode for a provider or a single wrapper.
- `debounceMs` for the search terms.
- Excluding content with `data-hlsearch-ignore` (or `ignoreSelector`); changes inside excluded content don't rerun the search.
- A wrapper inside another wrapper is skipped by the outer one.

### Fixes

- The package is marked with `"use client"`, for Next.js and other React Server Components setups.
- The default styles come first in `<head>`, so your CSS wins over them wherever it is loaded.
- Matches in SVG text stay visible when they are wrapped in tags.
- The package loads in Node with `require()` and `import`, for example for server rendering or Jest. 2.x threw an error in both.
- `onMatchData` is called once per search (2.x called it first with 0, then with the result).

## 2.0.2

- Demo animation in the README.
