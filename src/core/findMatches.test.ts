import { describe, expect, test } from "vitest";

import { chunksOf } from "../test/dom";
import {
    findMatches,
    MatchOptions,
    normalizeTerms,
    toRange,
} from "./findMatches";

const defaults: MatchOptions = {
    ignoreCase: true,
    minLength: 1,
    wordMatch: "anywhere",
};

const find = (
    html: string,
    terms: Parameters<typeof findMatches>[1],
    options: Partial<MatchOptions> = {},
) => findMatches(chunksOf(html).chunks, terms, { ...defaults, ...options });

describe("normalizeTerms", () => {
    test("drops short and duplicate terms, keeps order", () => {
        expect(normalizeTerms(["", "x", "x", "view"], 1)).toEqual([
            "x",
            "view",
        ]);
        expect(normalizeTerms(["ab", "abc"], 3)).toEqual(["abc"]);
        expect(normalizeTerms(undefined, 1)).toEqual([]);
    });
});

describe("findMatches", () => {
    test("matches literally", () => {
        expect(find("axb", "a.b")).toEqual([]);
        expect(find("a.b a.b", ["a.b", "a.b", ""])).toHaveLength(2);
    });

    test("reports the term and its index", () => {
        const matches = find("view and export", ["view", "export"]);
        const exportMatch = matches.find(m => m.text === "export")!;
        expect(exportMatch.term).toBe("export");
        expect(exportMatch.termIndex).toBe(1);
        expect(matches[0]).toMatchObject({
            chunk: 0,
            start: 0,
            end: 4,
            text: "view",
            term: "view",
            termIndex: 0,
        });
    });

    test("termIndex counts after removing empty and duplicate terms", () => {
        const [match] = find("view", ["", "x", "x", "view"]);
        expect(match.term).toBe("view");
        expect(match.termIndex).toBe(1);
    });

    test("wordMatch modes", () => {
        const html = "View Agents, preview";
        expect(find(html, "view", { wordMatch: "anywhere" })).toHaveLength(2);
        expect(find(html, "view", { wordMatch: "wordStart" })).toHaveLength(1);
        expect(find(html, "view", { wordMatch: "word" })).toHaveLength(1);
        expect(find(html, "age", { wordMatch: "word" })).toHaveLength(0);
        expect(find(html, "age", { wordMatch: "wordStart" })).toHaveLength(1);
    });

    test("word boundaries work for Cyrillic", () => {
        const matches = find("Просмотр смотреть", "смотр", {
            wordMatch: "wordStart",
        });
        expect(matches).toHaveLength(1);
        expect(matches[0].start).toBe(9);
    });

    test("a chunk boundary counts as a word boundary", () => {
        expect(
            find("<div>pre</div><div>view</div>", "view", {
                wordMatch: "word",
            }),
        ).toHaveLength(1);
    });

    test("the longer term wins at the same position", () => {
        const matches = find("cats", ["cat", "cats"]);
        expect(matches).toHaveLength(1);
        expect(matches[0].text).toBe("cats");
        expect(matches[0].term).toBe("cats");
        expect(matches[0].termIndex).toBe(1);
    });

    test("ignoreCase false is case sensitive", () => {
        expect(find("agent", "Agent", { ignoreCase: false })).toHaveLength(0);
        expect(find("Agent", "agent")).toHaveLength(1);
    });

    test("minLength applies per term", () => {
        const matches = find("ab abc", ["ab", "abc"], { minLength: 3 });
        expect(matches).toHaveLength(1);
        expect(matches[0].text).toBe("abc");
    });

    test("minLength 0 behaves as 1", () => {
        expect(find("abc", ["", "b"], { minLength: 0 })).toHaveLength(1);
    });

    test("no terms, no matches", () => {
        expect(find("abc", undefined)).toEqual([]);
        expect(find("abc", "")).toEqual([]);
        expect(find("abc", [])).toEqual([]);
    });

    test("no match crosses chunks", () => {
        expect(find("<div>Hello</div><div>World</div>", "oW")).toEqual([]);
    });
});

describe("toRange", () => {
    test("covers a match across text nodes", () => {
        const { chunks } = chunksOf("<p>Hello <b>World</b></p>");
        const [match] = findMatches(chunks, "lo Wo", defaults);
        expect(toRange(chunks, match).toString()).toBe("lo Wo");
    });
});
