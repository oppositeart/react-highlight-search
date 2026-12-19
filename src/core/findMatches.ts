import { SearchStringType, WordMatch } from "../types";
import { TextChunk } from "./textModel";

export type RawMatch = {
    // Index of the chunk the match is in, offsets within its text
    chunk: number;
    start: number;
    end: number;
    text: string;
    term: string;
    termIndex: number;
};

export type MatchOptions = {
    ignoreCase: boolean;
    minLength: number;
    wordMatch: WordMatch;
};

// A word character: a Unicode letter, digit or "_"
const WORD_CHAR = "[\\p{L}\\p{N}_]";

// Escape RegExp special characters so a term is matched literally
export const escapeRegExp = (text: string) =>
    text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Terms in the given order, without non-strings, short terms and duplicates.
// The position in the result is the term's termIndex.
export const normalizeTerms = (
    terms: SearchStringType | undefined,
    minLength: number,
): string[] => {
    const min = Math.max(minLength, 1);
    const list: unknown[] = Array.isArray(terms) ? terms : [terms];

    return Array.from(
        new Set(
            list.filter(
                (term): term is string =>
                    typeof term === "string" && term.length >= min,
            ),
        ),
    );
};

// Builds one RegExp for all terms: one capture group per term, longer terms
// first so the longer one wins when two terms start at the same place
const buildRegExp = (
    terms: string[],
    { ignoreCase, wordMatch }: MatchOptions,
) => {
    const ordered = terms
        .map((term, termIndex) => ({ term, termIndex }))
        .sort((a, b) => b.term.length - a.term.length);

    const alternation = ordered
        .map(({ term }) => `(${escapeRegExp(term)})`)
        .join("|");
    const before = wordMatch === "anywhere" ? "" : `(?<!${WORD_CHAR})`;
    const after = wordMatch === "word" ? `(?!${WORD_CHAR})` : "";

    return {
        ordered,
        regexp: new RegExp(
            `${before}(?:${alternation})${after}`,
            ignoreCase ? "giu" : "gu",
        ),
    };
};

export const findMatches = (
    chunks: TextChunk[],
    searchString: SearchStringType | undefined,
    options: MatchOptions,
): RawMatch[] => {
    const terms = normalizeTerms(searchString, options.minLength);

    if (!terms.length) {
        return [];
    }

    const { ordered, regexp } = buildRegExp(terms, options);
    const matches: RawMatch[] = [];

    chunks.forEach(({ text }, chunk) => {
        for (const match of text.matchAll(regexp)) {
            const group = match.findIndex(
                (value, i) => i > 0 && value !== undefined,
            );
            const { term, termIndex } = ordered[group - 1];
            const start = match.index ?? 0;

            matches.push({
                chunk,
                start,
                end: start + match[0].length,
                text: match[0],
                term,
                termIndex,
            });
        }
    });

    return matches;
};

// Text node and offset for a position in a chunk.
// atEnd picks the node that ends at the position rather than the next one.
export const locate = (chunk: TextChunk, offset: number, atEnd: boolean) => {
    const segment =
        chunk.segments.find(({ start, end }) =>
            atEnd
                ? offset > start && offset <= end
                : offset >= start && offset < end,
        ) || chunk.segments[chunk.segments.length - 1];

    return { node: segment.node, offset: offset - segment.start };
};

// A Range covering the whole match, in the DOM as the text model saw it
export const toRange = (chunks: TextChunk[], match: RawMatch): Range => {
    const chunk = chunks[match.chunk];
    const start = locate(chunk, match.start, false);
    const end = locate(chunk, match.end, true);
    const range = document.createRange();

    range.setStart(start.node, start.offset);
    range.setEnd(end.node, end.offset);

    return range;
};
