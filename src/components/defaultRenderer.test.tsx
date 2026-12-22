import React, { createRef } from "react";
import { act, cleanup, render } from "@testing-library/react";
import { createPortal } from "react-dom";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { HighlightSearchProviderHandle, SearchResult } from "../types";
import HighlightSearchProvider from "./HighlightSearchProvider";
import HighlightSearchWrapper from "./HighlightSearchWrapper";

const originalHighlight = window.Highlight;

afterEach(() => {
    cleanup();
    window.Highlight = originalHighlight;
    vi.restoreAllMocks();
    window.scrollTo(0, 0);
});

const renderAsync = async (ui: React.ReactElement) => {
    let view!: ReturnType<typeof render>;
    await act(async () => {
        view = render(ui);
    });
    return view;
};

const nextFrames = () =>
    act(
        () =>
            new Promise<void>(resolve =>
                requestAnimationFrame(() =>
                    requestAnimationFrame(() => resolve()),
                ),
            ),
    );

// The texts registered under a highlight name
const highlighted = (name: string) =>
    Array.from(CSS.highlights.get(name) || []).map(position => {
        const range = document.createRange();
        range.setStart(position.startContainer, position.startOffset);
        range.setEnd(position.endContainer, position.endOffset);
        return range.toString();
    });

const spansIn = (root: ParentNode) =>
    Array.from(root.querySelectorAll(".hlsearch-span-el")).map(
        span => span.textContent,
    );

describe("default renderer", () => {
    test("uses the highlight API and leaves the DOM alone", async () => {
        const { container } = await renderAsync(
            <HighlightSearchWrapper searchString="b">
                <p>a b B</p>
            </HighlightSearchWrapper>,
        );
        expect(container.querySelector("p")!.innerHTML).toBe("a b B");
        expect(highlighted("hlsearch-span-el")).toEqual(["b", "B"]);
    });

    test("falls back to tags in old browsers, without a warning", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        // @ts-expect-error a browser without the API
        delete window.Highlight;
        const { container } = await renderAsync(
            <HighlightSearchWrapper searchString="b">
                <p>a b B</p>
            </HighlightSearchWrapper>,
        );
        expect(spansIn(container)).toEqual(["b", "B"]);
        expect(warn).not.toHaveBeenCalled();
    });

    // Safari doesn't paint highlights in text next to a block, in flex and
    // grid boxes, buttons and SVG
    describe("in Safari", () => {
        beforeEach(() => {
            vi.spyOn(navigator, "vendor", "get").mockReturnValue(
                "Apple Computer, Inc.",
            );
        });

        test("uses tags", async () => {
            const { container } = await renderAsync(
                <HighlightSearchProvider searchString="b">
                    <HighlightSearchWrapper>
                        <p>a b</p>
                    </HighlightSearchWrapper>
                </HighlightSearchProvider>,
            );
            expect(spansIn(container)).toEqual(["b"]);
            expect(highlighted("hlsearch-span-el")).toEqual([]);
        });

        test('uses the highlight API with renderer="highlight"', async () => {
            const { container } = await renderAsync(
                <HighlightSearchProvider searchString="b" renderer="highlight">
                    <HighlightSearchWrapper>
                        <p>a b</p>
                    </HighlightSearchWrapper>
                </HighlightSearchProvider>,
            );
            expect(spansIn(container)).toEqual([]);
            expect(highlighted("hlsearch-span-el")).toEqual(["b"]);
        });
    });

    test('renderer="span" switches to tags', async () => {
        const { container } = await renderAsync(
            <HighlightSearchProvider searchString="b" renderer="span">
                <HighlightSearchWrapper>
                    <p>a b</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(spansIn(container)).toEqual(["b"]);
    });

    test.each([
        ["spanStyle", { spanStyle: { color: "red" } }],
        ["activeStyle", { activeStyle: { color: "red" } }],
    ])("%s needs elements, so it switches to tags", async (_, props) => {
        const { container } = await renderAsync(
            <HighlightSearchProvider searchString="b" {...props}>
                <HighlightSearchWrapper>
                    <p>a b</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(
            container.querySelector<HTMLElement>(".hlsearch-span-el")!.style
                .color,
        ).toBe("red");
    });

    test("a renderer that is set wins over the inline styles rule", async () => {
        vi.spyOn(console, "warn").mockImplementation(() => {});
        const { container } = await renderAsync(
            <HighlightSearchProvider
                searchString="b"
                renderer="highlight"
                spanStyle={{ color: "red" }}
                activeStyle={{ color: "red" }}
            >
                <HighlightSearchWrapper>
                    <p>a b</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(spansIn(container)).toEqual([]);
        expect(highlighted("hlsearch-span-el")).toEqual(["b"]);
    });

    test("one wrapper can use another mode, and the mode can change", async () => {
        const view = (first?: "span" | "highlight") => (
            <HighlightSearchProvider searchString="b" renderer={first}>
                <HighlightSearchWrapper>
                    <p>b1</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper renderer="span">
                    <p>b2</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { container, rerender } = await renderAsync(view());
        const [p1, p2] = Array.from(container.querySelectorAll("p"));
        expect(spansIn(p1)).toEqual([]);
        expect(spansIn(p2)).toEqual(["b"]);

        await act(async () => rerender(view("span")));
        expect(spansIn(container)).toEqual(["b", "b"]);
        expect(highlighted("hlsearch-span-el")).toEqual([]);

        await act(async () => rerender(view("highlight")));
        expect(spansIn(p1)).toEqual([]);
        expect(highlighted("hlsearch-span-el")).toEqual(["b"]);
    });

    test("empty inline styles don't switch to tags", async () => {
        const { container } = await renderAsync(
            <HighlightSearchProvider
                searchString="b"
                spanStyle={{}}
                activeStyle={{ color: undefined }}
            >
                <HighlightSearchWrapper>
                    <p>a b</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(spansIn(container)).toEqual([]);
        expect(highlighted("hlsearch-span-el")).toEqual(["b"]);
    });

    // CSS.highlights belongs to one window
    test("content in another document gets tags", async () => {
        const frame = document.body.appendChild(
            document.createElement("iframe"),
        );
        const body = frame.contentDocument!.body;
        await renderAsync(
            createPortal(
                <HighlightSearchWrapper searchString="b">
                    <p>a b</p>
                </HighlightSearchWrapper>,
                body,
            ) as React.ReactElement,
        );
        expect(spansIn(body)).toEqual(["b"]);
        cleanup();
        frame.remove();
    });

    test("matches in several sections are in document order", async () => {
        const onMatchData = vi.fn();
        await renderAsync(
            <HighlightSearchProvider searchString="b" onMatchData={onMatchData}>
                <HighlightSearchWrapper groupId="outer">
                    <p>b1</p>
                    <HighlightSearchWrapper groupId="inner">
                        <p>b2</p>
                    </HighlightSearchWrapper>
                    <p>b3</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        const result: SearchResult = onMatchData.mock.calls[0][0];
        expect(
            result.matches.map(m => m.range.startContainer.textContent),
        ).toEqual(["b1", "b2", "b3"]);
    });

    test("next() marks the match and scrolls to it in a long block", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        await renderAsync(
            <HighlightSearchProvider ref={ref} searchString={["one", "two"]}>
                <HighlightSearchWrapper>
                    <p>one {"word ".repeat(20000)} two</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(highlighted("hlsearch-span-el--active")).toEqual(["one"]);

        await act(async () => ref.current!.next());
        await nextFrames();

        expect(highlighted("hlsearch-span-el--active")).toEqual(["two"]);
        const [active] = CSS.highlights.get("hlsearch-span-el--active")!;
        const { top } = (active as Range).getBoundingClientRect();
        expect(top).toBeGreaterThan(0);
        expect(top).toBeLessThan(window.innerHeight);
    });

    test("highlights follow the content", async () => {
        const view = (text: string) => (
            <HighlightSearchWrapper searchString="b">
                <p>{text}</p>
            </HighlightSearchWrapper>
        );
        const { rerender } = await renderAsync(view("a long text with b"));
        await act(async () => rerender(view("b b")));
        expect(highlighted("hlsearch-span-el")).toEqual(["b", "b"]);
    });

    test("a range read after the text got shorter doesn't throw", async () => {
        const onMatchData = vi.fn();
        const { container } = await renderAsync(
            <HighlightSearchWrapper searchString="b" onMatchData={onMatchData}>
                <p>a long text with b</p>
            </HighlightSearchWrapper>,
        );
        const [match] = (onMatchData.mock.calls[0][0] as SearchResult).matches;
        await act(async () => {
            container.querySelector("p")!.firstChild!.nodeValue = "a";
            expect(match.range.toString()).toBe("");
        });
    });

    test.each([
        ["spanClassName", { spanClassName: "mine" }, ".mine"],
        ["activeClassName", { activeClassName: "mine" }, ".mine"],
    ])(
        "own %s is a CSS class, so it switches to tags",
        async (_, props, css) => {
            const { container } = await renderAsync(
                <HighlightSearchProvider searchString="b" {...props}>
                    <HighlightSearchWrapper>
                        <p>a b</p>
                    </HighlightSearchWrapper>
                </HighlightSearchProvider>,
            );
            expect(container.querySelector(css)!.textContent).toBe("b");
        },
    );

    test("the default names and an explicit renderer stay in highlight mode", async () => {
        const { container } = await renderAsync(
            <HighlightSearchProvider
                searchString="b"
                spanClassName="hlsearch-span-el"
                activeClassName="hlsearch-span-el--active"
            >
                <HighlightSearchWrapper>
                    <p>a b</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper
                    renderer="highlight"
                    spanClassName="mine"
                >
                    <p>b</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(container.querySelectorAll("p span")).toHaveLength(0);
        expect(highlighted("mine")).toEqual(["b"]);
    });

    test("a wrapper's search doesn't redo the highlights of the others", async () => {
        const view = (searchString: string) => (
            <HighlightSearchProvider searchString={searchString}>
                {Array.from({ length: 50 }, (_, i) => (
                    <HighlightSearchWrapper key={i}>
                        <p>bb</p>
                    </HighlightSearchWrapper>
                ))}
            </HighlightSearchProvider>
        );
        const { rerender } = await renderAsync(view("bb"));
        const add = vi.spyOn(Highlight.prototype, "add");
        await act(async () => rerender(view("b")));
        expect(highlighted("hlsearch-span-el")).toHaveLength(100);
        // 100 matches under two names, and the active one
        expect(add.mock.calls.length).toBeLessThan(250);
    });
});
