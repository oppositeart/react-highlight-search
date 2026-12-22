import { describe, expect, test } from "vitest";

import { chunksOf } from "../test/dom";
import { findMatches, MatchOptions, toStaticRange } from "./findMatches";
import { normalizeTerms } from "./terms";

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

// A StaticRange has no text of its own
const textOf = (position: StaticRange) => {
    const range = document.createRange();
    range.setStart(position.startContainer, position.startOffset);
    range.setEnd(position.endContainer, position.endOffset);
    return range.toString();
};

describe("toStaticRange", () => {
    test("covers a match across text nodes", () => {
        const { chunks } = chunksOf("<p>Hello <b>World</b></p>");
        const [match] = findMatches(chunks, "lo Wo", defaults);
        expect(textOf(toStaticRange(chunks, match))).toBe("lo Wo");
    });
});

describe("ignoreAccents", () => {
    const texts = (html: string, term: string | string[], options = {}) =>
        find(html, term, { ignoreAccents: true, ...options }).map(m => m.text);

    test("is off by default", () => {
        expect(find("café", "cafe")).toEqual([]);
    });

    test("ignores accents in the text and in the term", () => {
        expect(texts("Café cafe", "cafe")).toEqual(["Café", "cafe"]);
        expect(texts("Café cafe", "CAFÉ")).toEqual(["Café", "cafe"]);
        expect(texts("Đà Nẵng", "da nang")).toEqual(["Đà Nẵng"]);
        expect(texts("łódź Ødegård", ["lodz", "odegard"])).toEqual([
            "łódź",
            "Ødegård",
        ]);
        expect(texts("ёлка", "елка")).toEqual(["ёлка"]);
    });

    test("composed and decomposed text match, marks are highlighted too", () => {
        expect(texts("a cafe\u0301 b", "café")).toEqual(["cafe\u0301"]);
        expect(texts("a café b", "cafe\u0301")).toEqual(["café"]);
    });

    test("positions after removed marks are right", () => {
        const { chunks } = chunksOf(
            "<p>e\u0301e\u0301 <b>nai\u0308ve</b> x</p>",
        );
        const [match] = findMatches(chunks, "naive", {
            ...defaults,
            ignoreAccents: true,
        });
        expect(textOf(toStaticRange(chunks, match))).toBe("nai\u0308ve");
        expect(match.term).toBe("naive");
    });

    test("letters that only look accented stay different", () => {
        expect(texts("йод", "иод")).toEqual([]);
        expect(texts("йод", "и\u0306од")).toEqual(["йод"]);
        expect(texts("їжак", "іжак")).toEqual([]);
        expect(texts("काम", "कम")).toEqual([]);
        expect(texts("が", "か")).toEqual([]);
        expect(texts("한글", "한글")).toEqual(["한글"]);
        expect(texts("한글", "하")).toEqual([]);
        expect(texts("straße", "strasse")).toEqual([]);
    });

    test("works with wordMatch, emoji and a term of marks only", () => {
        expect(texts("élan relancé", "elan", { wordMatch: "word" })).toEqual([
            "élan",
        ]);
        expect(texts("😀 é 😀e", "😀e")).toEqual(["😀e"]);
        expect(texts("abc", "\u0301")).toEqual([]);
    });
});

describe("RegExp terms", () => {
    const texts = (
        html: string,
        terms: Parameters<typeof findMatches>[1],
        options = {},
    ) => find(html, terms, options).map(m => m.text);

    test("finds every match, with or without the g and y flags", () => {
        const html = "2026-12 and 2025-01";
        const all = ["2026-12", "2025-01"];
        expect(texts(html, /\d{4}-\d{2}/)).toEqual(all);
        expect(texts(html, /\d{4}-\d{2}/g)).toEqual(all);
        expect(texts(html, /\d{4}-\d{2}/y)).toEqual(all);
    });

    test("does not use or change lastIndex of the given RegExp", () => {
        const term = /a/g;
        term.lastIndex = 2;
        expect(texts("aaa", term)).toEqual(["a", "a", "a"]);
        expect(term.lastIndex).toBe(2);
    });

    test("uses its own flags, settings apply to strings only", () => {
        const options = {
            ignoreCase: true,
            ignoreAccents: true,
            minLength: 3,
            wordMatch: "word" as const,
        };
        expect(texts("Ab ab xab", /ab/, options)).toEqual(["ab", "ab"]);
        expect(texts("Ab ab", /ab/i, options)).toEqual(["Ab", "ab"]);
        expect(texts("café cafe", /cafe/, options)).toEqual(["cafe"]);
        expect(texts("café cafe", /café/, options)).toEqual(["café"]);
    });

    test("mixes with literal strings and reports term and termIndex", () => {
        const matches = find("a.b 12 axb 3", ["a.b", /\d+/]);
        expect(matches.map(m => [m.text, m.termIndex])).toEqual([
            ["a.b", 0],
            ["12", 1],
            ["3", 1],
        ]);
        expect(matches[1].term).toEqual(/\d+/);
    });

    test("groups, backreferences and lookaround work", () => {
        expect(texts("aa ab bb", [/(\w)\1/, "ab"])).toEqual(["aa", "ab", "bb"]);
        expect(texts("$5 6", [/(?<=\$)\d/])).toEqual(["5"]);
        expect(texts("one two", new RegExp("(?<first>one)|two"))).toEqual([
            "one",
            "two",
        ]);
    });

    test("overlaps: first start wins, then the longer match", () => {
        expect(texts("abcd", ["bcd", /abc/])).toEqual(["abc"]);
        expect(texts("abcd", ["ab", /abc/])).toEqual(["abc"]);
        // the string is searched again after the RegExp match
        expect(texts("baaa", ["aa", /ba/])).toEqual(["ba", "aa"]);
        const [same] = find("abc", [/ab/, "ab"]);
        expect(same.termIndex).toBe(0);
    });

    test("empty matches are skipped", () => {
        expect(texts("baab", /a*/)).toEqual(["aa"]);
        expect(texts("😀a😀", /a*/u)).toEqual(["a"]);
        expect(texts("abc", [/(?=b)/, new RegExp(""), /$/])).toEqual([]);
    });

    test("^ and $ are the edges of a block, matches cross inline elements", () => {
        expect(texts("<p>one <b>two</b></p><p>two</p>", /^two$/)).toEqual([
            "two",
        ]);
        expect(texts("<p>on<b>e</b></p>", /one/)).toEqual(["one"]);
    });

    test("duplicates are compared by pattern and flags", () => {
        expect(normalizeTerms([/a/, /a/, /a/i, "/a/"], 1)).toEqual([
            /a/,
            /a/i,
            "/a/",
        ]);
        expect(normalizeTerms(/a/, 5)).toEqual([/a/]);
    });
});
