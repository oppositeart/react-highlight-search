import { splitClassNames } from "./classNames";
import { RawMatch, toStaticRange } from "./findMatches";
import { HighlightResult, TERM_CLASS_PREFIX } from "./highlight";
import { TextChunk } from "./textModel";

// CSS Custom Highlight API: one registry per document (CSS.highlights).
// Several providers or wrappers that use the same highlight name share one
// Highlight; each layer adds and removes only its own ranges. The registry
// is the only shared state, so two copies of the library work together too.

export type HighlightLayer = {
    // Replaces this layer's ranges under that name
    set(name: string, ranges: AbstractRange[], priority?: number): void;
    // Removes all ranges of this layer, other layers keep theirs
    clear(): void;
};

// Old browsers don't have it. CSS.highlights belongs to one window, so it
// can't show matches in another document (a popup or an iframe) either
export const supportsHighlightApi = (doc: Document = document) =>
    typeof CSS !== "undefined" &&
    !!CSS.highlights &&
    typeof Highlight === "function" &&
    doc === document;

// Safari and every iOS browser have the API, but don't paint highlights in
// text next to a block, or right inside a flex or grid box, a button or SVG
// (WebKit bugs 290307 and 307455). Scripts can't see what is painted, so
// the engine is checked; navigator.vendor is the same in all versions of it
export const paintsAllHighlights = () =>
    typeof navigator === "undefined" ||
    navigator.vendor !== "Apple Computer, Inc.";

export const createHighlightLayer = (): HighlightLayer => {
    const own = new Map<
        string,
        { highlight: Highlight; ranges: AbstractRange[] }
    >();

    // Touches only the ranges of this layer, so the time doesn't depend on
    // how many other wrappers there are
    const remove = (name: string) => {
        const entry = own.get(name);

        if (!entry) {
            return;
        }

        const { highlight, ranges } = entry;
        own.delete(name);

        if (highlight.size === ranges.length) {
            highlight.clear();
        } else {
            ranges.forEach(range => highlight.delete(range));
        }
        if (!highlight.size && CSS.highlights.get(name) === highlight) {
            CSS.highlights.delete(name);
        }
    };

    return {
        set(name, ranges, priority = 0) {
            remove(name);

            if (!name || !ranges.length) {
                return;
            }

            let highlight = CSS.highlights.get(name);

            if (!highlight) {
                highlight = new Highlight();
                CSS.highlights.set(name, highlight);
            }

            highlight.priority = priority;
            for (const range of ranges) {
                highlight.add(range);
            }
            own.set(name, { highlight, ranges });
        },

        clear() {
            Array.from(own.keys()).forEach(remove);
        },
    };
};

// Base highlight < per-term highlights (custom colors) < active match
export const BASE_PRIORITY = 0;
export const TERM_PRIORITY = 1;
export const ACTIVE_PRIORITY = 2;

// What is known about a match without spans, by its (empty) spans array
type Painted = {
    // Lets the provider sort matches without creating a live Range for each
    position: StaticRange;
    // The highlight names it has without being active
    names: string[];
};

const painted = new WeakMap<HTMLSpanElement[], Painted>();

export const paintedOf = (spans: HTMLSpanElement[]) => painted.get(spans);

// The text can be shorter by now, until the search reruns
const inside = (node: Node, offset: number) =>
    Math.min(offset, (node as Text).length);

const toLiveRange = (position: StaticRange): Range => {
    const { startContainer, startOffset, endContainer, endOffset } = position;
    const range = document.createRange();

    range.setStart(startContainer, inside(startContainer, startOffset));
    range.setEnd(endContainer, inside(endContainer, endOffset));

    return range;
};

// Same result as applyHighlight, without touching the DOM. Uses static
// ranges: the browser updates every live Range on every DOM change, which
// makes removing content very slow with thousands of matches
export const applyHighlightApi = (
    layer: HighlightLayer,
    chunks: TextChunk[],
    matches: RawMatch[],
    highlightName: string,
): HighlightResult => {
    const ranges = matches.map(match => toStaticRange(chunks, match));
    const byTerm = new Map<number, StaticRange[]>();

    matches.forEach(({ termIndex }, index) => {
        const list = byTerm.get(termIndex) || [];
        list.push(ranges[index]);
        byTerm.set(termIndex, list);
    });

    const names = splitClassNames(highlightName);

    names.forEach(name => layer.set(name, ranges, BASE_PRIORITY));
    byTerm.forEach((list, termIndex) =>
        layer.set(TERM_CLASS_PREFIX + termIndex, list, TERM_PRIORITY),
    );

    return {
        highlighted: matches.map(({ term, termIndex, text }, index) => {
            const spans: HTMLSpanElement[] = [];
            let range: Range | undefined;
            painted.set(spans, { position: ranges[index], names });

            return {
                term,
                termIndex,
                text,
                spans,
                get range() {
                    return (range = range || toLiveRange(ranges[index]));
                },
            };
        }),
        restore: () => layer.clear(),
    };
};
