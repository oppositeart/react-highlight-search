import { splitClassNames } from "./classNames";
import { SearchTerm } from "../types";
import { RawMatch, segmentAt } from "./findMatches";
import { TextChunk } from "./textModel";

export const TERM_CLASS_PREFIX = "hlsearch-term-";

export type Highlighted = {
    term: SearchTerm;
    termIndex: number;
    text: string;
    range: Range;
    spans: HTMLSpanElement[];
};

export type HighlightResult = {
    highlighted: Highlighted[];
    // Removes the highlights. Text nodes React changed meanwhile keep their text.
    restore(changedNodes?: Set<Node>): void;
};

type Piece = { start: number; end: number; match: number };

type ChangedNode = { node: Text; originText: string; inserted: Node[] };

const spansRange = (spans: HTMLSpanElement[]) => {
    const range = document.createRange();
    const first = spans[0].firstChild as Text;
    const last = spans[spans.length - 1].firstChild as Text;

    range.setStart(first, 0);
    range.setEnd(last, last.length);

    return range;
};

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

// HTML elements are not shown inside SVG text, <tspan> is its span
const createSpan = (parent: Node) =>
    (parent as Element).namespaceURI === SVG_NAMESPACE
        ? (document.createElementNS(
              SVG_NAMESPACE,
              "tspan",
          ) as unknown as HTMLSpanElement)
        : document.createElement("span");

// Wraps every match in spans. New nodes are inserted before the original
// text node, which stays in place holding the text after the last match,
// so React can still update, move or remove the node it rendered.
export const applyHighlight = (
    chunks: TextChunk[],
    matches: RawMatch[],
    spanClassName: string,
): HighlightResult => {
    // Match pieces per text node, in text order
    const pieces = new Map<Text, Piece[]>();

    matches.forEach((match, index) => {
        const chunk = chunks[match.chunk];

        for (
            let i = segmentAt(chunk, match.start, false);
            i < chunk.segments.length && chunk.segments[i].start < match.end;
            i++
        ) {
            const { node, start, end } = chunk.segments[i];
            const list = pieces.get(node) || [];
            list.push({
                start: Math.max(match.start, start) - start,
                end: Math.min(match.end, end) - start,
                match: index,
            });
            pieces.set(node, list);
        }
    });

    const spansByMatch: HTMLSpanElement[][] = matches.map(() => []);
    const changed: ChangedNode[] = [];
    const classNames = splitClassNames(spanClassName);

    pieces.forEach((list, node) => {
        const parent = node.parentNode;
        const originText = node.data;
        const inserted: Node[] = [];
        let last = 0;

        if (!parent) {
            return;
        }

        list.forEach(({ start, end, match }) => {
            if (start > last) {
                const before = document.createTextNode(
                    originText.slice(last, start),
                );
                parent.insertBefore(before, node);
                inserted.push(before);
            }

            const span = createSpan(parent);
            span.classList.add(
                ...classNames,
                TERM_CLASS_PREFIX + matches[match].termIndex,
            );
            span.appendChild(
                document.createTextNode(originText.slice(start, end)),
            );
            parent.insertBefore(span, node);
            inserted.push(span);
            spansByMatch[match].push(span);

            last = end;
        });

        node.data = originText.slice(last);
        changed.push({ node, originText, inserted });
    });

    // The browser updates every live Range on each DOM removal, so with a
    // Range per match restore() would be quadratic. Create it when it's read.
    const highlighted = matches.map(({ term, termIndex, text }, index) => {
        const spans = spansByMatch[index];
        let range: Range | undefined;

        return {
            term,
            termIndex,
            text,
            spans,
            get range() {
                return (range = range || spansRange(spans));
            },
        };
    });

    const restore = (changedNodes?: Set<Node>) => {
        changed.forEach(({ node, originText, inserted }) => {
            inserted.forEach(child => {
                child.parentNode?.removeChild(child);
            });
            if (!changedNodes?.has(node)) {
                node.data = originText;
            }
        });
        changed.length = 0;
    };

    return { highlighted, restore };
};
