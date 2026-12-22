# React Highlight Search

Fast search highlighting for React. Finds text anywhere inside your components, highlights it with the [CSS Custom Highlight API](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Custom_Highlight_API) without changing the DOM, and lets users move between the matches. Safari and old browsers get `<span>` tags instead.

[![npm version](https://img.shields.io/npm/v/react-highlight-search.svg)](https://www.npmjs.com/package/react-highlight-search)
[![bundle size](https://img.shields.io/bundlephobia/minzip/react-highlight-search)](https://bundlephobia.com/package/react-highlight-search)
[![license](https://img.shields.io/npm/l/react-highlight-search.svg)](https://github.com/oppositeart/react-highlight-search/blob/main/LICENSE)

Wrap any markup in `HighlightSearchWrapper`, pass a search string, and every match is highlighted, however deeply it is nested. Put several wrappers (one per accordion section, tab or card) in a `HighlightSearchProvider` to get one search across all of them, with match counts per section and ↑/↓ navigation.

**[Live demo](https://oppositeart.github.io/react-highlight-search/?path=/docs/overview--docs)** · [Deep search](https://oppositeart.github.io/react-highlight-search/?path=/docs/example-deep-search-example--docs) · [Accordion](https://oppositeart.github.io/react-highlight-search/?path=/docs/example-accordion-example--docs) · [Settings tabs](https://oppositeart.github.io/react-highlight-search/?path=/docs/example-settings-tabs-example--docs) · [Multi-term](https://oppositeart.github.io/react-highlight-search/?path=/docs/example-multi-term-search-example--docs) · [RegExp and accents](https://oppositeart.github.io/react-highlight-search/?path=/docs/example-regexp-and-accents-example--docs) · Playground: [provider](https://oppositeart.github.io/react-highlight-search/?path=/docs/example-highlightsearchprovider--docs), [wrapper](https://oppositeart.github.io/react-highlight-search/?path=/docs/example-highlightsearchwrapper--docs)

<p align="center">
  <img src="https://raw.githubusercontent.com/oppositeart/react-highlight-search/main/docs/demo.webp" alt="Typing a search term highlights every match inside the wrapped content" width="400">
</p>

## Features

- **Fast**: the browser paints the matches with the CSS Custom Highlight API, no elements are added. That is about twice as fast as wrapping them in tags: 7,700 matches in 1,100 rows take about 30 ms, painting included (measured in Chromium)
- **Works in Safari and old browsers too**: they get `<span>` tags automatically, and you can [choose the mode](#renderers) yourself with `renderer`
- **Deep search**: finds text at any nesting level, also across inline elements like `Hello <b>World</b>`
- **One search, many sections**: a provider collects the results of every wrapper, counts matches per section and keeps them in document order
- **Built-in navigation**: `next()`, `prev()`, `goTo()` and the current match from a hook or a ref; the active match gets its own style, and moving to a match scrolls it into view
- **Multiple terms**, each with its own name to style, so every word can have its own color
- **Whole words or word starts**, with Unicode word boundaries (Cyrillic, Greek…)
- **Literal matching**: characters like `.`, `(` or `$` are plain text; pass a `RegExp` when you want a pattern
- **Accent-insensitive search**: `cafe` finds `café` with `ignoreAccents`
- **Styling** with `::highlight()` rules, classes or inline styles
- **Stays in sync**: highlights update when the wrapped content re-renders
- **Excluding content** with one attribute, debounced typing, TypeScript types, no dependencies
- Works with React 16.14 and newer

## Installation

```bash
npm install react-highlight-search
# or
yarn add react-highlight-search
# or
pnpm add react-highlight-search
```

## Quick start

One wrapper is all you need to highlight matches:

```jsx
import React, { useState } from "react";
import { HighlightSearchWrapper } from "react-highlight-search";

const App = () => {
    const [searchString, setSearchString] = useState("");
    const [total, setTotal] = useState(0);

    return (
        <>
            <input
                value={searchString}
                onChange={e => setSearchString(e.target.value)}
                placeholder="Search..."
            />
            <p>Matches found: {total}</p>

            <HighlightSearchWrapper
                searchString={searchString}
                onMatchData={result => setTotal(result.total)}
            >
                Hello World!
                <ul>
                    <li>Search Me..</li>
                    <li>
                        Search Me Again! <span>Search Me!</span>
                    </li>
                </ul>
            </HighlightSearchWrapper>
        </>
    );
};
```

The wrapper renders one `<div>` (change it with `as`) around its children. Matches get a light blue background, the active match an orange one. See [Styling](#styling) to change them, and [Renderers](#renderers) to choose between highlighting without DOM changes (the default, except in Safari) and `<span>` tags.

### Next.js and server rendering

The package is marked with `"use client"`, so you can import `HighlightSearchWrapper` and `HighlightSearchProvider` in Server Components too. Callbacks like `onMatchData`, a `RegExp` in `searchString` and `useHighlightSearch()` still need a Client Component of your own. The content is rendered on the server as usual, and matches are highlighted in the browser.

## Search across sections, with navigation

Put a `HighlightSearchProvider` around several wrappers. The wrappers take the search settings from the provider, and the provider reports the results of all of them together. `useHighlightSearch()` gives any component inside the provider the results and the navigation:

```jsx
import {
    HighlightSearchProvider,
    HighlightSearchWrapper,
    useHighlightSearch,
} from "react-highlight-search";

const SearchBar = ({ value, onChange }) => {
    const { total, current, next, prev } = useHighlightSearch();

    return (
        <div>
            <input value={value} onChange={e => onChange(e.target.value)} />
            {total ? current + 1 : 0} of {total}
            <button onClick={prev}>↑</button>
            <button onClick={next}>↓</button>
        </div>
    );
};
```

### Accordion

Each section is a wrapper with a `groupId`. Closed sections stay mounted (hidden), so they are searched too. Sections with matches open, and when ↑/↓ moves into a closed section, `onActiveChange` opens it:

```jsx
const [searchString, setSearchString] = useState("");
const [byGroup, setByGroup] = useState({});
const [opened, setOpened] = useState({});

const isOpen = id => opened[id] ?? byGroup[id] > 0;

<HighlightSearchProvider
    searchString={searchString}
    onMatchData={result => setByGroup(result.byGroup)}
    onActiveChange={match =>
        match && setOpened(prev => ({ ...prev, [match.groupId]: true }))
    }
>
    <SearchBar value={searchString} onChange={setSearchString} />
    {sections.map(section => (
        <div key={section.id}>
            <button
                onClick={() =>
                    setOpened(prev => ({ ...prev, [section.id]: !isOpen(section.id) }))
                }
            >
                {section.title} {byGroup[section.id] > 0 && `• ${byGroup[section.id]}`}
            </button>
            <HighlightSearchWrapper
                as="ul"
                groupId={section.id}
                hidden={!isOpen(section.id)}
            >
                {section.items.map(item => (
                    <li key={item}>{item}</li>
                ))}
            </HighlightSearchWrapper>
        </div>
    ))}
</HighlightSearchProvider>
```

### Settings tabs

All tabs stay mounted, the inactive ones are hidden. Tabs with matches get a counter, and ↑/↓ switches the tab when the next match is in another one:

```jsx
const [searchString, setSearchString] = useState("");
const [activeTab, setActiveTab] = useState("security");
const [byGroup, setByGroup] = useState({});

<HighlightSearchProvider
    searchString={searchString}
    onMatchData={result => setByGroup(result.byGroup)}
    onActiveChange={match => match && setActiveTab(match.groupId)}
>
    <SearchBar value={searchString} onChange={setSearchString} />
    {tabs.map(tab => (
        <button key={tab.id} onClick={() => setActiveTab(tab.id)}>
            {tab.title} {byGroup[tab.id] > 0 && `• ${byGroup[tab.id]}`}
        </button>
    ))}
    {tabs.map(tab => (
        <HighlightSearchWrapper
            key={tab.id}
            as="section"
            groupId={tab.id}
            hidden={activeTab !== tab.id}
        >
            {tab.content}
        </HighlightSearchWrapper>
    ))}
</HighlightSearchProvider>
```

The library never opens or shows hidden content itself. It tells you which group the active match is in, and opening the section or switching the tab is up to your app. When you move to a match, it scrolls there after your app had a chance to render (on the next animation frame), and only if the match is visible by then.

### How navigation works

- `next()` and `prev()` move through all matches in document order and wrap around. `goTo(index)` jumps to a match; an index out of range is ignored.
- When the search terms or the matching options change, `current` goes back to `0` (or `-1` without matches). Changing only how matches look (`renderer`, class names, inline styles) keeps the active match.
- When content changes in another section, the active match stays the same one and `current` follows it, without scrolling. When its own section changes, `current` keeps its position, limited to the new number of matches.
- When the active match changes, the provider shows it with `activeClassName` and calls `onActiveChange(match)`.
- `next()`, `prev()` and `goTo()` scroll to the match, `goTo()` even if it is already the active one. A new search doesn't scroll, so the page doesn't jump while the user types.
- With `scrollOnSearch`, every new search scrolls to its first match too. The first render and content changes don't.
- After a search, the first `next()` or `prev()` goes to the first match if it isn't visible, and to the next one if it is. "Not visible" means off the screen, scrolled out of view in a box, or in a closed section.
    - If scrolling can't show the first match (its section is closed, or `scrollToActive` is `false`), `onActiveChange` is called with it again, so your app can open the section.
    - `next({ startAtFirst: false })` always goes on to the next match. `prev()` takes the same option.

## Props

### `HighlightSearchProvider`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `searchString` | `string \| RegExp \| (string \| RegExp)[]` | (required) | Text or [pattern](#regular-expressions) to search for. Pass an array to highlight several terms. |
| `ignoreCase` | `boolean` | `true` | Ignore letter case. |
| `ignoreAccents` | `boolean` | `false` | `cafe` also finds `café`. See [below](#ignoreaccents). |
| `searchMinLength` | `number` | `1` | Minimum length of a term before it is searched. Applies to each term. |
| `matchAcrossElements` | `"always" \| "inline" \| "never"` | `"inline"` | Whether a match can cross element boundaries. See [below](#matchacrosselements). |
| `wordMatch` | `"anywhere" \| "wordStart" \| "word"` | `"anywhere"` | Match anywhere, from the start of a word, or whole words. See [below](#wordmatch). |
| `renderer` | `"highlight" \| "span"` | `"highlight"`, `"span"` in Safari | How matches are shown: with the CSS Custom Highlight API, or in `<span>` tags. See [Renderers](#renderers). |
| `debounceMs` | `number` | `0` | Wait this long after the last change of `searchString`. See [Debounce](#debounce). |
| `ignoreSelector` | `string` | `"[data-hlsearch-ignore]"` | Subtrees matching this selector are not searched. |
| `spanClassName` | `string` | `"hlsearch-span-el"` | Class of every match, or several separated by spaces. Your own classes use tags, see [Your own class names](#your-own-class-names). With `renderer="highlight"`, the name for `::highlight()`. |
| `spanStyle` | `CSSProperties` | | Inline style of every match. Uses tags, see [Inline styles](#inline-styles). |
| `activeClassName` | `string` | `"hlsearch-span-el--active"` | The same for the active match, in addition to `spanClassName`. |
| `activeStyle` | `CSSProperties` | | Inline style of the active match, on top of `spanStyle`. Uses tags too. |
| `scrollToActive` | `boolean \| ScrollIntoViewOptions` | `{ block: "nearest" }` | Options for scrolling to a match. `false` turns all scrolling off. |
| `scrollOnSearch` | `boolean` | `false` | Also scroll to the first match of every new search, not only on `next()`, `prev()` and `goTo()`. |
| `onMatchData` | `(result: SearchResult) => void` | | Called once per search, after all wrappers have finished. |
| `onActiveChange` | `(match: Match \| null) => void` | | Called when the active match changes, and when the first `next()` or `prev()` goes to a match [that your app has to show](#how-navigation-works). |
| `ref` | `HighlightSearchProviderHandle` | | `{ next(options?), prev(options?), goTo(index), refresh() }` |

Wrappers inside a provider use all of its search settings. A wrapper can override any of them for itself.

### `HighlightSearchWrapper`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `searchString` | `string \| RegExp \| (string \| RegExp)[]` | from the provider | Needed without a provider. Inside a provider it overrides the provider's terms for this wrapper. |
| `ignoreCase`, `ignoreAccents`, `searchMinLength`, `matchAcrossElements`, `wordMatch`, `renderer`, `debounceMs`, `ignoreSelector`, `spanClassName`, `spanStyle` | | from the provider, else the defaults above | Override for this wrapper. |
| `groupId` | `string \| number` | automatic (`"auto-1"`…) | Identifies the wrapper in the results (`match.groupId`, `byGroup`). |
| `as` | element type | `"div"` | The one element the wrapper renders. A component has to pass its `ref` and all other props to a DOM element. |
| any HTML attribute | | | `className`, `id`, `hidden`, `aria-*`… go to that element. |
| `onMatchData` | `(result: SearchResult) => void` | | Results of this wrapper only, once per search. |
| `children` | `ReactNode` | | Content to search in. |
| `ref` | `HighlightSearchWrapperHandle` | | `{ element, refresh() }` |

Without a provider, a wrapper works on its own: it uses its own props and reports through its own `onMatchData`. To get navigation, put it in a provider, even if it is the only one.

### `useHighlightSearch()`

Returns the provider's `SearchResult` plus `next(options?)`, `prev(options?)`, `goTo(index)` and `refresh()`. The option is [`startAtFirst`](#how-navigation-works). It throws when used outside a `HighlightSearchProvider`.

### Results

```ts
type SearchResult = {
    total: number; // number of matches, not spans
    matches: Match[]; // in document order
    byGroup: Record<string | number, number>; // matches per group, 0 for groups without matches
    current: number; // index of the active match in matches, -1 when there are none
};

type Match = {
    groupId: string | number;
    term: string | RegExp; // the search term that matched (an equal RegExp, not the same object)
    termIndex: number; // its index in searchString, after removing duplicates and terms that are too short
    text: string; // the matched text
    range: Range; // covers the whole match, with any renderer
    spans: HTMLSpanElement[]; // the <span> tags with renderer="span"; one match can be split into several. Empty in highlight mode
};
```

`range` is created when you first read it. Reading it for thousands of matches makes later changes of the page slower, because the browser keeps every range up to date; use `text` when it is enough.

A wrapper's own `onMatchData` gets the same shape for its group, with `current` set to the active match's index within the group (or `-1`).

All types are exported:

```ts
import type {
    Match,
    SearchResult,
    SearchStringType,
    Renderer,
    HighlightSearchProviderHandle,
    HighlightSearchWrapperHandle,
} from "react-highlight-search";
```

## Matching

### `matchAcrossElements`

| Mode | Behavior | `Hello <b>World</b>` | `<div>Agents</div><div>View</div>`, search `"sview"` |
| --- | --- | --- | --- |
| `"always"` | All text of the wrapper is joined, as in 2.x | found | found |
| `"inline"` (default) | Text is joined within inline elements only | found | not found |
| `"never"` | Each text node is searched on its own | not found | not found |

In `"inline"` mode, an element counts as inline when its computed `display` starts with `inline` (`inline`, `inline-block`, `inline-flex`…) or is `contents`. Everything else, including `display: none` and `<br>`, is a boundary that no match crosses. Whitespace is matched as it is in the text nodes, without collapsing.

### `wordMatch`

| Mode | Behavior | `"view"` in `"View Agents, preview"` |
| --- | --- | --- |
| `"anywhere"` (default) | Anywhere, as in 2.x | 2 matches |
| `"wordStart"` | The match starts at the start of a word | 1 match (`View`) |
| `"word"` | The match starts and ends at word boundaries | 1 match (`View`) |

A word character is any Unicode letter, digit or `_`, so word boundaries work for all scripts, not only Latin. A section boundary from `matchAcrossElements` also counts as a word boundary. `wordMatch` needs regular expression lookbehind (Safari 16.4+, all current browsers).

### `ignoreAccents`

With `ignoreAccents`, accents make no difference in the text or in the search term: `cafe` finds `café`, and `café` finds `cafe`. The highlight and `match.text` still show the original text.

It works for Latin, Greek, Cyrillic and Vietnamese accents, and for `ł`, `ø` and `đ`. Letters that only look accented stay different (`й` and `и`, `ї` and `і`), and so do marks in other scripts, like Hindi or Japanese. One letter never matches two: `ß` doesn't match `ss`.

### Regular expressions

```jsx
<HighlightSearchWrapper searchString={["invoice", /\d{4}-\d{2}/]}>{content}</HighlightSearchWrapper>
```

Strings are always matched literally; a `RegExp` is a pattern. You can mix them in one array.

- A `RegExp` uses its own flags: add `i` to ignore case. `ignoreCase`, `ignoreAccents`, `wordMatch` and `searchMinLength` apply to strings only.
- When matches overlap, the one that starts first wins, then the longer one. Empty matches are skipped.
- `^` and `$` are the start and end of a block in the `"inline"` mode of `matchAcrossElements`.
- An inline `/abc/` is fine: the search runs again only when the pattern or the flags change.

To search for a pattern typed by the user, create the `RegExp` yourself and catch the error of an unfinished pattern. **Don't run patterns you don't trust**: some of them take so long that they freeze the page.

### Multiple terms

```jsx
<HighlightSearchWrapper searchString={["view", "export"]}>{content}</HighlightSearchWrapper>
```

Each term is matched on its own. Duplicate terms and terms shorter than `searchMinLength` are ignored. When two terms start at the same place, the longer one wins (`"cats"` over `"cat"`). A new array with the same terms on every render doesn't restart the search, so an inline array is fine.

Every match reports its `term` and `termIndex`, and gets the highlight name (or class, with tags) `hlsearch-term-<termIndex>`. With `["view", "export"]`, matches of `export` have `termIndex: 1` and the name `hlsearch-term-1`.

## Styling

Override the default colors in your CSS. The first two rules style the default mode, the other two style the `<span>` tags, which Safari and old browsers get, so keep both:

```css
::highlight(hlsearch-span-el) {
    background-color: #ffe066;
}
::highlight(hlsearch-span-el--active) {
    background-color: #ff9f1c;
}

.hlsearch-span-el {
    background-color: #ffe066;
}
.hlsearch-span-el--active {
    background-color: #ff9f1c;
}
```

- `::highlight()` supports only `color`, `background-color`, `text-decoration` and `text-shadow`. For anything else, like padding, rounded corners or bold text, use [`renderer="span"`](#renderers).
- Keep the two kinds of rules apart, as above: a browser that doesn't know `::highlight()` drops the whole rule it is in.
- The default styles come first in `<head>`, so rules like these win over them wherever your CSS is loaded.

### Your own class names

```jsx
<HighlightSearchProvider searchString="fox" spanClassName="match" activeClassName="current">
```

`spanClassName` and `activeClassName` replace the default names. Classes need elements, so with your own names matches are shown in `<span>` tags, and any CSS for `.match` and `.current` works. To keep the faster default mode, set `renderer="highlight"` and write `::highlight(match)` and `::highlight(current)` rules instead.

### A color per term

```css
::highlight(hlsearch-term-0) { background-color: #ffe066; }
::highlight(hlsearch-term-1) { background-color: #b2f2bb; }
::highlight(hlsearch-span-el--active) { background-color: #ff9f1c; }

/* the same for tags */
.hlsearch-term-0 { background-color: #ffe066; }
.hlsearch-term-1 { background-color: #b2f2bb; }
/* put the active rule after the term rules, so it wins */
.hlsearch-span-el--active { background-color: #ff9f1c; }
```

### Inline styles

```jsx
<HighlightSearchProvider
    searchString="fox"
    spanStyle={{ background: "gold", borderRadius: 3 }}
    activeStyle={{ background: "orange" }}
>
```

`spanStyle` is set on every match, `activeStyle` on top of it on the active one. Both are React style objects, so `padding: 4` is `4px`. Changing them doesn't restart the search.

Inline styles win over classes. If `spanStyle` sets a background, set one in `activeStyle` too, or the active match will look like the others.

Inline styles need elements, so with `spanStyle` or `activeStyle` matches are shown in `<span>` tags, unless you set `renderer` yourself. With `renderer="highlight"` they have no effect.

### Flex layouts

In the default mode the layout never changes. With `<span>` tags, a highlight splits a text node into several nodes. In a flex container with `gap`, each part becomes a flex item, so gaps appear inside the text. Put text that sits in such a container into its own element (`<span>Label</span>`) if you use tags.

## Renderers

There are two ways to show matches, and `renderer` chooses between them, for a whole provider or for one wrapper:

```jsx
<HighlightSearchProvider searchString={searchString} renderer="span">
```

| | `"highlight"` (default) | `"span"` |
| --- | --- | --- |
| How | [CSS Custom Highlight API](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Custom_Highlight_API) | Wraps matches in `<span>` tags |
| Speed | About twice as fast | |
| DOM | Not changed at all: no split text nodes, no gaps in flex layouts | Text nodes are split |
| Styling | `::highlight(name)`: colors, `text-decoration`, `text-shadow` | Any CSS |
| `match.spans` | Empty, use `match.range` | The tags of the match |
| Browsers | Chrome and Edge 105+, Firefox 140+. Safari 17.2+ only in part, see below | All |

Without `renderer`, the library uses `"highlight"` and switches to tags by itself in three cases:

- **The browser can't do it.** Old browsers get tags, also with `renderer="highlight"`. So does content rendered into another document, like an iframe or a popup window.
- **The browser is Safari**, or any browser on iPhone and iPad, which all use Safari's engine. It has the API, but doesn't paint matches in text next to a block element, or directly inside a flex or grid box, a button or SVG ([WebKit bug 290307](https://bugs.webkit.org/show_bug.cgi?id=290307), [307455](https://bugs.webkit.org/show_bug.cgi?id=307455)). If your content has none of these, `renderer="highlight"` turns the faster mode on there too.
- **You use [your own class names](#your-own-class-names) or [inline styles](#inline-styles)** (`spanClassName`, `activeClassName`, `spanStyle` or `activeStyle`), which need elements.

Set `renderer="span"` when you want CSS that `::highlight()` doesn't support, or when your code needs the elements in `match.spans`.

The highlight names are `spanClassName`, `hlsearch-term-<termIndex>` (drawn above it) and `activeClassName` (drawn on top). With tags, the same names are classes. Default styles are included for both. Several providers on one page share the highlight names; each one adds and removes only its own matches.

## Debounce

`debounceMs` applies a change of `searchString` only after it stayed the same for that many milliseconds, which helps with long pages and fast typing:

```jsx
<HighlightSearchProvider searchString={value} debounceMs={200}>
```

- Clearing the search (no terms left) is applied at once.
- Only the terms are debounced. Reruns because the content changed, `refresh()` and changes of other settings run at once.
- The debounce runs where `searchString` is set: on the provider for the shared terms, on a wrapper for its own `searchString`.

## Excluding content

Add `data-hlsearch-ignore` to anything that should not be searched:

```jsx
<HighlightSearchWrapper searchString={searchString}>
    <h3>
        Results <span data-hlsearch-ignore>({count})</span>
    </h3>
    {content}
</HighlightSearchWrapper>
```

Changes inside an ignored element don't rerun the search either, so live counters and badges next to searched content are fine. Use `ignoreSelector` to pick another selector. A wrapper inside another wrapper is skipped by the outer one, so its matches belong to the inner wrapper.

## Refs and manual refresh

The search reruns on its own when `searchString`, the settings or the wrapped content change. It can't see changes made only by CSS, for example a class that switches an element between `inline` and `block` in `"inline"` mode. For those, call `refresh()`:

```jsx
const searchRef = useRef(null);

<HighlightSearchProvider ref={searchRef} searchString={searchString}>
    {sections}
</HighlightSearchProvider>

// later
searchRef.current.refresh();
```

Inside a provider, `refresh()` is also available from `useHighlightSearch()`. A wrapper's ref gives `{ element, refresh() }`, where `element` is the element it renders.

## Migrating from 2.x

| 2.x | 3.0 |
| --- | --- |
| `index` | `groupId` |
| `wrapperIndex` in match data | `match.groupId`, `byGroup` |
| `matchesFound` | `total` |
| `spanElements` | `matches[].spans` with `renderer="span"` (use `matches.flatMap(m => m.spans)` for a flat list), or `matches[].range` |
| `setTriggerSearch` | `ref.current.refresh()`; the search reruns on its own when the content changes |
| `children: ReactElement` | `children: ReactNode`, several children and text are fine |
| Two nested `<div>`s around the children | One element, `<div>` by default, set with `as`, takes HTML attributes |
| `onMatchData` called twice per search (first with 0) | Called once per search |
| Matches are always wrapped in `<span class="hlsearch-span-el">` | Default `renderer="highlight"`: no tags, except in Safari and old browsers. With CSS for `.hlsearch-span-el`, add [`::highlight()` rules](#styling), or set `renderer="span"` for the 2.x behavior. With your own `spanClassName` nothing changes |
| Matches cross every element boundary | Default `matchAcrossElements="inline"`: matches stay within inline content. Use `"always"` for the 2.x behavior |
| Hand-made previous/next navigation | `HighlightSearchProvider` + `useHighlightSearch()` |
| Type `OnMatchDataPropsType` | `SearchResult` |

## Migrating from 1.x

- **`matchParentElement` was removed** from the match data. Use `match.range.startContainer.parentElement` instead.
- **Search strings are matched literally.** Characters like `.`, `*` or `(` used to act as regular expression syntax; now they are plain text.
- **No manual re-trigger needed.** The search reruns on its own when the wrapped content or the options change.

## License

[MIT](https://github.com/oppositeart/react-highlight-search/blob/main/LICENSE) © Vladyslav Dotsenko
