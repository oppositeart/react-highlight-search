import { splitClassNames } from "./classNames";
import { RawMatch, toStaticRange } from "./findMatches";
import { HighlightResult, TERM_CLASS_PREFIX } from "./highlight";
import { TextChunk } from "./textModel";

// CSS Custom Highlight API: one registry per document (CSS.highlights).
// Several providers or wrappers that use the same highlight name share one
// Highlight; each layer adds and removes only its own ranges.

export type HighlightLayer = {
    // Replaces this layer's ranges under that name
    set(name: string, ranges: AbstractRange[], priority?: number): void;
    // Removes all ranges of this layer, other layers keep theirs
    clear(): void;
};

type SharedHighlight = {
    highlight: Highlight;
    owners: Map<HighlightLayer, AbstractRange[]>;
};

const shared = new Map<string, SharedHighlight>();

// Old browsers don't have it. CSS.highlights belongs to one window, so it
// can't show matches in another document (a popup or an iframe) either
export const supportsHighlightApi = (doc: Document = document) =>
    typeof CSS !== "undefined" &&
    !!CSS.highlights &&
    typeof Highlight === "function" &&
    doc === document;

// Rebuilds one name from the ranges of all its layers
const rebuild = (name: string) => {
    const entry = shared.get(name);

    if (!entry) {
        return;
    }

    entry.highlight.clear();
    entry.owners.forEach(ranges =>
        ranges.forEach(range => entry.highlight.add(range)),
    );

    if (entry.highlight.size) {
        if (CSS.highlights.get(name) !== entry.highlight) {
            CSS.highlights.set(name, entry.highlight);
        }
    } else {
        if (CSS.highlights.get(name) === entry.highlight) {
            CSS.highlights.delete(name);
        }
        shared.delete(name);
    }
};

export const createHighlightLayer = (): HighlightLayer => {
    const names = new Set<string>();

    const layer: HighlightLayer = {
        set(name, ranges, priority = 0) {
            if (!name) {
                return;
            }

            let entry = shared.get(name);

            if (!entry) {
                entry = { highlight: new Highlight(), owners: new Map() };
                shared.set(name, entry);
            }

            entry.highlight.priority = priority;

            if (ranges.length) {
                entry.owners.set(layer, ranges);
                names.add(name);
            } else {
                entry.owners.delete(layer);
                names.delete(name);
            }

            rebuild(name);
        },

        clear() {
            names.forEach(name => {
                shared.get(name)?.owners.delete(layer);
                rebuild(name);
            });
            names.clear();
        },
    };

    return layer;
};

// Base highlight < per-term highlights (custom colors) < active match
export const BASE_PRIORITY = 0;
export const TERM_PRIORITY = 1;
export const ACTIVE_PRIORITY = 2;

// Where a match without spans is, by its (empty) spans array. Lets the
// provider sort and compare matches without creating a live Range for each
const positions = new WeakMap<HTMLSpanElement[], StaticRange>();

export const positionOf = (spans: HTMLSpanElement[]) => positions.get(spans);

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

    splitClassNames(highlightName).forEach(name =>
        layer.set(name, ranges, BASE_PRIORITY),
    );
    byTerm.forEach((list, termIndex) =>
        layer.set(TERM_CLASS_PREFIX + termIndex, list, TERM_PRIORITY),
    );

    return {
        highlighted: matches.map(({ term, termIndex, text }, index) => {
            const spans: HTMLSpanElement[] = [];
            let range: Range | undefined;
            positions.set(spans, ranges[index]);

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
