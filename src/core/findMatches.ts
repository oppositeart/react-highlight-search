import { SearchStringType, SearchTerm, WordMatch } from "../types";
import { foldAccents, FoldedText } from "./foldAccents";
import { normalizeTerms } from "./terms";
import { TextChunk } from "./textModel";

export type RawMatch = {
    // Index of the chunk the match is in, offsets within its text
    chunk: number;
    start: number;
    end: number;
    text: string;
    term: SearchTerm;
    termIndex: number;
};

export type MatchOptions = {
    ignoreCase: boolean;
    ignoreAccents?: boolean;
    minLength: number;
    wordMatch: WordMatch;
};

// A word character: a Unicode letter, digit or "_"
const WORD_CHAR = "[\\p{L}\\p{N}_]";

// Escape RegExp special characters so a term is matched literally
export const escapeRegExp = (text: string) =>
    text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// The first match at or after a position, null when there are no more
type Found = {
    start: number;
    end: number;
    term: SearchTerm;
    termIndex: number;
};
type Scan = (from: number) => Found | null;

// First non-empty match that starts at or after the position
const execFrom = (regexp: RegExp, text: string, from: number) => {
    let position = from;

    while (position <= text.length) {
        regexp.lastIndex = position;
        const match = regexp.exec(text);

        if (!match) {
            return null;
        }
        // With the u flag a search from the middle of an emoji steps back
        if (match[0] && match.index >= from) {
            return match;
        }
        const next = Math.max(match.index, position);
        position = next + ((text.codePointAt(next) || 0) > 0xffff ? 2 : 1);
    }

    return null;
};

// One RegExp for all string terms: one capture group per term, longer terms
// first so the longer one wins when two terms start at the same place
const createStringScanner = (
    terms: SearchTerm[],
    { ignoreCase, ignoreAccents, wordMatch }: MatchOptions,
) => {
    const ordered = terms
        .map((term, termIndex) => ({ term, termIndex }))
        .filter(({ term }) => typeof term === "string")
        .map(({ term, termIndex }) => ({
            term,
            termIndex,
            pattern: ignoreAccents
                ? foldAccents(term as string).text
                : (term as string),
        }))
        // A term of accents only has nothing left to search for
        .filter(({ pattern }) => pattern)
        .sort((a, b) => b.pattern.length - a.pattern.length);

    if (!ordered.length) {
        return null;
    }

    const alternation = ordered
        .map(({ pattern }) => `(${escapeRegExp(pattern)})`)
        .join("|");
    const before = wordMatch === "anywhere" ? "" : `(?<!${WORD_CHAR})`;
    const after = wordMatch === "word" ? `(?!${WORD_CHAR})` : "";
    const regexp = new RegExp(
        `${before}(?:${alternation})${after}`,
        ignoreCase ? "giu" : "gu",
    );

    return (text: string): Scan => {
        const folded = ignoreAccents ? foldAccents(text) : null;
        const searched = folded ? folded.text : text;
        // Where to continue in the folded text: the first character that
        // starts there or later. Binary search, it runs after every match.
        const toFolded = ({ starts }: FoldedText, from: number) => {
            let low = 0;
            let high = starts.length;

            while (low < high) {
                const middle = (low + high) >> 1;
                if (starts[middle] < from) {
                    low = middle + 1;
                } else {
                    high = middle;
                }
            }
            return low;
        };

        return from => {
            const match = execFrom(
                regexp,
                searched,
                folded ? toFolded(folded, from) : from,
            );

            if (!match) {
                return null;
            }

            const { term, termIndex } =
                ordered[
                    match.findIndex(
                        (value, i) => i > 0 && value !== undefined,
                    ) - 1
                ];
            const end = match.index + match[0].length;

            return {
                start: folded ? folded.starts[match.index] : match.index,
                end: folded ? folded.ends[end - 1] : end,
                term,
                termIndex,
            };
        };
    };
};

// A RegExp term is searched in the original text with its own flags
const createRegExpScanner = (term: RegExp, termIndex: number) => {
    // A copy, so the app's lastIndex is neither used nor changed
    const regexp = new RegExp(
        term.source,
        term.flags.replace(/[gy]/g, "") + "g",
    );

    return (text: string): Scan =>
        from => {
            const match = execFrom(regexp, text, from);

            return (
                match && {
                    start: match.index,
                    end: match.index + match[0].length,
                    term,
                    termIndex,
                }
            );
        };
};

// The one that starts first, then the longer one, then the earlier term
const byPriority = (a: Found, b: Found) =>
    a.start - b.start || b.end - a.end || a.termIndex - b.termIndex;

export const findMatches = (
    chunks: TextChunk[],
    searchString: SearchStringType | undefined,
    options: MatchOptions,
): RawMatch[] => {
    const terms = normalizeTerms(searchString, options.minLength);
    const scanners = [
        createStringScanner(terms, options),
        ...terms.map((term, index) =>
            term instanceof RegExp ? createRegExpScanner(term, index) : null,
        ),
    ].filter(Boolean) as ((text: string) => Scan)[];
    const matches: RawMatch[] = [];

    if (!scanners.length) {
        return matches;
    }

    chunks.forEach(({ text }, chunk) => {
        const sources = scanners.map(scanner => {
            const scan = scanner(text);
            return { scan, next: scan(0) };
        });

        for (;;) {
            const [best] = sources
                .map(({ next }) => next)
                .filter((next): next is Found => !!next)
                .sort(byPriority);

            if (!best) {
                break;
            }

            matches.push({
                chunk,
                ...best,
                text: text.slice(best.start, best.end),
            });

            // Matches never overlap: look again after this one
            sources.forEach(source => {
                if (source.next && source.next.start < best.end) {
                    source.next = source.scan(best.end);
                }
            });
        }
    });

    return matches;
};

// Index of the text node at a position in a chunk. Binary search: with
// matchAcrossElements="always" one chunk has every text node of the wrapper.
// atEnd picks the node that ends at the position rather than the next one.
export const segmentAt = (
    { segments }: TextChunk,
    offset: number,
    atEnd: boolean,
) => {
    let low = 0;
    let high = segments.length - 1;

    while (low < high) {
        const middle = (low + high) >> 1;
        const { end } = segments[middle];

        if (atEnd ? end >= offset : end > offset) {
            high = middle;
        } else {
            low = middle + 1;
        }
    }
    return low;
};

// Text node and offset for a position in a chunk
export const locate = (chunk: TextChunk, offset: number, atEnd: boolean) => {
    const segment = chunk.segments[segmentAt(chunk, offset, atEnd)];

    return { node: segment.node, offset: offset - segment.start };
};

// A Range covering the whole match, in the DOM as the text model saw it
export const toStaticRange = (
    chunks: TextChunk[],
    match: RawMatch,
): StaticRange => {
    const chunk = chunks[match.chunk];
    const start = locate(chunk, match.start, false);
    const end = locate(chunk, match.end, true);

    return new StaticRange({
        startContainer: start.node,
        startOffset: start.offset,
        endContainer: end.node,
        endOffset: end.offset,
    });
};
