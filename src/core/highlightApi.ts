import { splitClassNames } from "./classNames";
import { RawMatch, toRange } from "./findMatches";
import { HighlightResult, TERM_CLASS_PREFIX } from "./highlight";
import { TextChunk } from "./textModel";
import { warn } from "./warn";

// CSS Custom Highlight API: one registry per document (CSS.highlights).
// Several providers or wrappers that use the same highlight name share one
// Highlight; each layer adds and removes only its own ranges.

export type HighlightLayer = {
    // Replaces this layer's ranges under that name
    set(name: string, ranges: Range[], priority?: number): void;
    // Removes all ranges of this layer, other layers keep theirs
    clear(): void;
};

type SharedHighlight = {
    highlight: Highlight;
    owners: Map<HighlightLayer, Range[]>;
};

const shared = new Map<string, SharedHighlight>();

export const supportsHighlightApi = () =>
    typeof CSS !== "undefined" &&
    !!CSS.highlights &&
    typeof Highlight === "function";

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

let warned = false;

// "highlight" falls back to "span" without CSS.highlights; says so once
export const warnNoHighlightApi = () => {
    if (!warned) {
        warned = true;
        warn(
            'CSS Custom Highlight API is not supported, renderer="highlight" falls back to "span"',
        );
    }
};

// Same result as applyHighlight, without touching the DOM
export const applyHighlightApi = (
    layer: HighlightLayer,
    chunks: TextChunk[],
    matches: RawMatch[],
    highlightName: string,
): HighlightResult => {
    const ranges = matches.map(match => toRange(chunks, match));
    const byTerm = new Map<number, Range[]>();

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
        highlighted: matches.map(({ term, termIndex, text }, index) => ({
            term,
            termIndex,
            text,
            range: ranges[index],
            spans: [],
        })),
        restore: () => layer.clear(),
    };
};
