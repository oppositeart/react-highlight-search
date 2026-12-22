import React, { createRef } from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";

import HighlightSearchProvider from "../components/HighlightSearchProvider";
import HighlightSearchWrapper from "../components/HighlightSearchWrapper";
import { HighlightSearchProviderHandle, SearchResult } from "../types";
import { createHighlightLayer, supportsHighlightApi } from "./highlightApi";

afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
});

const lastCall = (spy: ReturnType<typeof vi.fn>): SearchResult =>
    spy.mock.calls[spy.mock.calls.length - 1][0];

const renderAsync = async (ui: React.ReactElement) => {
    let view!: ReturnType<typeof render>;
    await act(async () => {
        view = render(ui);
    });
    return {
        ...view,
        rerender: async (next: React.ReactElement) => {
            await act(async () => {
                view.rerender(next);
            });
        },
    };
};

const rangeTexts = (name: string) =>
    Array.from(
        (CSS.highlights.get(name) as Set<AbstractRange> | undefined) || [],
    ).map(position => {
        const range = document.createRange();
        range.setStart(position.startContainer, position.startOffset);
        range.setEnd(position.endContainer, position.endOffset);
        return range.toString();
    });

describe("createHighlightLayer", () => {
    test("layers share a name, each removes only its own ranges", () => {
        const p = document.createElement("p");
        p.textContent = "abcdef";
        document.body.appendChild(p);
        const range = (start: number, end: number) => {
            const r = document.createRange();
            r.setStart(p.firstChild!, start);
            r.setEnd(p.firstChild!, end);
            return r;
        };

        const a = createHighlightLayer();
        const b = createHighlightLayer();
        a.set("shared-test", [range(0, 1)]);
        b.set("shared-test", [range(2, 3), range(4, 5)]);
        expect(CSS.highlights.get("shared-test")!.size).toBe(3);

        a.clear();
        expect(rangeTexts("shared-test")).toEqual(["c", "e"]);

        b.set("shared-test", []);
        expect(CSS.highlights.has("shared-test")).toBe(false);
        p.remove();
    });

    test("supportsHighlightApi in Chromium", () => {
        expect(supportsHighlightApi()).toBe(true);
    });
});

describe('renderer="highlight"', () => {
    test("two copies of the library on one page share the highlights", async () => {
        // @ts-expect-error the query makes it a second module
        const copy = await import("./highlightApi?copy");
        const p = document.body.appendChild(document.createElement("p"));
        p.textContent = "ab";
        const range = (start: number) =>
            new StaticRange({
                startContainer: p.firstChild!,
                startOffset: start,
                endContainer: p.firstChild!,
                endOffset: start + 1,
            });
        const first = createHighlightLayer();
        const second = copy.createHighlightLayer();
        first.set("copies-test", [range(0)]);
        second.set("copies-test", [range(1)]);
        expect(rangeTexts("copies-test")).toEqual(["a", "b"]);
        first.clear();
        expect(rangeTexts("copies-test")).toEqual(["b"]);
        second.clear();
        expect(CSS.highlights.has("copies-test")).toBe(false);
        p.remove();
    });

    test("a name in both spanClassName and activeClassName stays below the terms", async () => {
        await renderAsync(
            <HighlightSearchProvider
                searchString="b"
                renderer="highlight"
                spanClassName="both"
                activeClassName="both only-active"
            >
                <HighlightSearchWrapper>
                    <p>b b</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(CSS.highlights.get("both")!.priority).toBe(0);
        expect(rangeTexts("both")).toEqual(["b", "b"]);
        expect(rangeTexts("only-active")).toEqual(["b"]);
    });

    test("does not change the DOM", async () => {
        const onMatchData = vi.fn();
        const { container } = await renderAsync(
            <HighlightSearchProvider
                searchString="b"
                renderer="highlight"
                onMatchData={onMatchData}
            >
                <HighlightSearchWrapper>
                    <p>abc</p>
                    <p>
                        b<b>b</b>
                    </p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(container.firstElementChild!.innerHTML).toBe(
            "<p>abc</p><p>b<b>b</b></p>",
        );
        const result = lastCall(onMatchData);
        expect(result.total).toBe(3);
        expect(CSS.highlights.get("hlsearch-span-el")!.size).toBe(3);
        expect(result.matches.every(m => m.spans.length === 0)).toBe(true);
        expect(result.matches.map(m => m.range.toString())).toEqual([
            "b",
            "b",
            "b",
        ]);
    });

    test("standalone wrapper works too", () => {
        const { container } = render(
            <HighlightSearchWrapper searchString="b" renderer="highlight">
                <p>abc</p>
            </HighlightSearchWrapper>,
        );
        expect(container.firstElementChild!.innerHTML).toBe("<p>abc</p>");
        expect(rangeTexts("hlsearch-span-el")).toEqual(["b"]);
    });

    test("each of several class names is a highlight name", async () => {
        await renderAsync(
            <HighlightSearchProvider
                searchString="b"
                renderer="highlight"
                spanClassName="one two"
                activeClassName="three four"
            >
                <HighlightSearchWrapper>
                    <p>b b</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(rangeTexts("one")).toEqual(["b", "b"]);
        expect(rangeTexts("two")).toEqual(["b", "b"]);
        expect(rangeTexts("three")).toEqual(["b"]);
        expect(rangeTexts("four")).toEqual(["b"]);
    });

    test("inline styles are ignored with one warning", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const { container } = await renderAsync(
            <HighlightSearchProvider
                searchString="b"
                renderer="highlight"
                spanStyle={{ color: "red" }}
                activeStyle={{ color: "blue" }}
            >
                <HighlightSearchWrapper>
                    <p>b b</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(container.firstElementChild!.innerHTML).toBe("<p>b b</p>");
        expect(warn).toHaveBeenCalledTimes(1);
        expect(warn.mock.calls[0][0]).toContain("spanStyle and activeStyle");
    });

    test("per-term highlight names", async () => {
        await renderAsync(
            <HighlightSearchProvider
                searchString={["view", "export"]}
                renderer="highlight"
            >
                <HighlightSearchWrapper>
                    <p>view and export, view</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(rangeTexts("hlsearch-term-1")).toEqual(["export"]);
        expect(rangeTexts("hlsearch-term-0")).toEqual(["view", "view"]);
    });

    test("active match has its own higher-priority highlight", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const onMatchData = vi.fn();
        await renderAsync(
            <HighlightSearchProvider
                ref={ref}
                searchString="x"
                renderer="highlight"
                onMatchData={onMatchData}
            >
                <HighlightSearchWrapper>
                    <p>x x x</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        await act(async () => {
            ref.current!.next();
        });
        const active = CSS.highlights.get("hlsearch-span-el--active")!;
        expect(active.size).toBe(1);
        expect(Array.from(active)[0]).toBe(
            lastCall(onMatchData).matches[1].range,
        );
        expect(active.priority).toBeGreaterThan(
            CSS.highlights.get("hlsearch-span-el")!.priority,
        );
        expect(active.priority).toBeGreaterThan(
            CSS.highlights.get("hlsearch-term-0")!.priority,
        );
    });

    test("two providers share the registry", async () => {
        const view = (a: string, showA = true) => (
            <>
                {showA && (
                    <HighlightSearchProvider
                        searchString={a}
                        renderer="highlight"
                    >
                        <HighlightSearchWrapper>
                            <p>x in a</p>
                        </HighlightSearchWrapper>
                    </HighlightSearchProvider>
                )}
                <HighlightSearchProvider searchString="x" renderer="highlight">
                    <HighlightSearchWrapper>
                        <p>x x in b</p>
                    </HighlightSearchWrapper>
                </HighlightSearchProvider>
            </>
        );
        const { rerender } = await renderAsync(view("x"));
        expect(CSS.highlights.get("hlsearch-span-el")!.size).toBe(3);
        expect(CSS.highlights.get("hlsearch-span-el--active")!.size).toBe(2);

        await rerender(view(""));
        expect(CSS.highlights.get("hlsearch-span-el")!.size).toBe(2);
        expect(CSS.highlights.get("hlsearch-span-el--active")!.size).toBe(1);

        await rerender(view("x"));
        expect(CSS.highlights.get("hlsearch-span-el")!.size).toBe(3);

        await rerender(view("x", false));
        expect(CSS.highlights.get("hlsearch-span-el")!.size).toBe(2);
        expect(CSS.highlights.get("hlsearch-span-el--active")!.size).toBe(1);

        cleanup();
        expect(CSS.highlights.has("hlsearch-span-el")).toBe(false);
        expect(CSS.highlights.has("hlsearch-span-el--active")).toBe(false);
    });

    test("text change reruns", async () => {
        const view = (text: string) => (
            <HighlightSearchProvider searchString="b" renderer="highlight">
                <HighlightSearchWrapper>
                    <p>{text}</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { rerender } = await renderAsync(view("abc"));
        expect(rangeTexts("hlsearch-span-el")).toEqual(["b"]);
        await rerender(view("bbb"));
        expect(rangeTexts("hlsearch-span-el")).toEqual(["b", "b", "b"]);
    });

    test("falls back to spans without CSS.highlights", async () => {
        const original = Object.getOwnPropertyDescriptor(CSS, "highlights");
        Object.defineProperty(CSS, "highlights", {
            value: undefined,
            configurable: true,
        });
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        try {
            const { container } = await renderAsync(
                <HighlightSearchProvider searchString="b" renderer="highlight">
                    <HighlightSearchWrapper>
                        <p>abc</p>
                    </HighlightSearchWrapper>
                    <HighlightSearchWrapper>
                        <p>b</p>
                    </HighlightSearchWrapper>
                </HighlightSearchProvider>,
            );
            expect(
                container.querySelectorAll(".hlsearch-span-el"),
            ).toHaveLength(2);
            expect(
                container.querySelectorAll(".hlsearch-span-el--active"),
            ).toHaveLength(1);
            expect(warn).not.toHaveBeenCalled();
            cleanup();
        } finally {
            if (original) {
                Object.defineProperty(CSS, "highlights", original);
            } else {
                delete (CSS as { highlights?: unknown }).highlights;
            }
        }
        expect(CSS.highlights).toBeTruthy();
    });
});
