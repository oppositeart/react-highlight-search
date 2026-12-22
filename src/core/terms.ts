import { SearchStringType, SearchTerm } from "../types";

// Terms in the given order, without empty and short strings, anything that is
// not a term, and duplicates (RegExps are compared by pattern and flags).
// The position in the result is the term's termIndex.
export const normalizeTerms = (
    terms: SearchStringType | undefined,
    minLength: number,
): SearchTerm[] => {
    const min = Math.max(minLength, 1);
    const list: unknown[] = Array.isArray(terms) ? terms : [terms];
    const seen = new Set<string>();

    return list.filter((term): term is SearchTerm => {
        const isRegExp = term instanceof RegExp;

        if (!isRegExp && (typeof term !== "string" || term.length < min)) {
            return false;
        }

        const key = `${typeof term} ${String(term)}`;
        const isNew = !seen.has(key);
        seen.add(key);

        return isNew;
    });
};

// JSON that keeps RegExps, to compare terms and settings by value
export const toKey = (value: unknown): string =>
    JSON.stringify(value, (_, item) =>
        item instanceof RegExp
            ? { source: item.source, flags: item.flags }
            : item,
    );

// RegExps come back as equal ones, not as the same objects
export const fromKey = (key: string) =>
    JSON.parse(key, (_, item) =>
        item &&
        typeof item.source === "string" &&
        typeof item.flags === "string"
            ? new RegExp(item.source, item.flags)
            : item,
    );
