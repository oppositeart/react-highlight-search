import { afterEach, describe, expect, test, vi } from "vitest";

import { chunksOf } from "../test/dom";
import { findMatches } from "./findMatches";
import { applyHighlight } from "./highlight";

const options = {
    ignoreCase: true,
    minLength: 1,
    wordMatch: "anywhere" as const,
};

afterEach(() => {
    vi.restoreAllMocks();
});

describe("applyHighlight", () => {
    // The browser updates every live Range on each DOM removal, so a Range
    // per match makes restore quadratic (seconds for a few thousand matches)
    test("creates a Range only when match.range is read", () => {
        const { chunks } = chunksOf("<p>a a a</p>");
        const createRange = vi.spyOn(document, "createRange");
        const { highlighted } = applyHighlight(
            chunks,
            findMatches(chunks, "a", options),
            "hl",
        );
        expect(highlighted).toHaveLength(3);
        expect(createRange).not.toHaveBeenCalled();

        const { range } = highlighted[1];
        expect(range.toString()).toBe("a");
        expect(range.startContainer).toBe(highlighted[1].spans[0].firstChild);
        expect(highlighted[1].range).toBe(range);
        expect(createRange).toHaveBeenCalledTimes(1);
    });

    test("wraps a match split over two text nodes and restores the DOM", () => {
        const { root, chunks } = chunksOf("<p>Hello <b>World</b></p>");
        const original = root.innerHTML;
        const helloNode = root.querySelector("p")!.firstChild;
        const worldNode = root.querySelector("b")!.firstChild;

        const { highlighted, restore } = applyHighlight(
            chunks,
            findMatches(chunks, "lo Wo", options),
            "hl",
        );

        expect(highlighted).toHaveLength(1);
        const [match] = highlighted;
        expect(match.spans.map(s => s.textContent)).toEqual(["lo ", "Wo"]);
        match.spans.forEach(span => {
            expect(span.classList.contains("hl")).toBe(true);
            expect(span.classList.contains("hlsearch-term-0")).toBe(true);
        });
        expect(match.range.toString()).toBe("lo Wo");
        expect(match).toMatchObject({
            term: "lo Wo",
            termIndex: 0,
            text: "lo Wo",
        });
        expect(root.textContent).toBe("Hello World");

        restore();

        expect(root.innerHTML).toBe(original);
        expect(root.querySelector("p")!.firstChild).toBe(helloNode);
        expect(root.querySelector("b")!.firstChild).toBe(worldNode);
    });

    test("several matches in one node, per-term classes", () => {
        const { root, chunks } = chunksOf("<p>view and export view</p>");
        const original = root.innerHTML;
        const { highlighted, restore } = applyHighlight(
            chunks,
            findMatches(chunks, ["view", "export"], options),
            "hl",
        );
        expect(highlighted.map(h => h.text)).toEqual([
            "view",
            "export",
            "view",
        ]);
        expect(highlighted[1].spans[0].className).toBe("hl hlsearch-term-1");
        expect(root.textContent).toBe("view and export view");
        restore();
        expect(root.innerHTML).toBe(original);
    });

    test("restore keeps text React changed meanwhile", () => {
        const { root, chunks } = chunksOf("<p>abc</p>");
        const textNode = root.querySelector("p")!.firstChild as Text;
        const { restore } = applyHighlight(
            chunks,
            findMatches(chunks, "b", options),
            "hl",
        );
        textNode.data = "new";
        restore(new Set([textNode]));
        expect(root.innerHTML).toBe("<p>new</p>");
    });

    test("an empty spanClassName adds only the term class", () => {
        const { chunks } = chunksOf("<p>abc</p>");
        const { highlighted } = applyHighlight(
            chunks,
            findMatches(chunks, "b", options),
            "",
        );
        expect(highlighted[0].spans[0].className).toBe("hlsearch-term-0");
    });
});
