import React, { createRef } from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";

import { HighlightSearchWrapperHandle, SearchResult } from "../types";
import HighlightSearchWrapper from "./HighlightSearchWrapper";

afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
});

const lastCall = (spy: ReturnType<typeof vi.fn>): SearchResult =>
    spy.mock.calls[spy.mock.calls.length - 1][0];

// Lets pending MutationObserver callbacks run
const flushObserver = () => act(() => Promise.resolve());

describe("HighlightSearchWrapper", () => {
    test("renders exactly one element", () => {
        const { container } = render(
            <HighlightSearchWrapper
                renderer="span"
                searchString=""
                as="ul"
                className="x"
                id="y"
            >
                <li>item</li>
            </HighlightSearchWrapper>,
        );
        expect(container.children).toHaveLength(1);
        const element = container.firstElementChild!;
        expect(element.matches("ul.x#y")).toBe(true);
        expect(element.hasAttribute("data-hlsearch-wrapper")).toBe(true);
        expect(element.querySelector("li")!.textContent).toBe("item");
    });

    test("accepts several children and text", () => {
        const { container } = render(
            <HighlightSearchWrapper renderer="span" searchString="b">
                abc
                <p>bcd</p>
                {"xyz"}
            </HighlightSearchWrapper>,
        );
        expect(container.querySelectorAll(".hlsearch-span-el")).toHaveLength(2);
    });

    test("calls onMatchData once per search", () => {
        const onMatchData = vi.fn();
        const { rerender } = render(
            <HighlightSearchWrapper
                renderer="span"
                searchString=""
                groupId="g"
                onMatchData={onMatchData}
            >
                <p>abc</p>
            </HighlightSearchWrapper>,
        );
        onMatchData.mockClear();

        rerender(
            <HighlightSearchWrapper
                renderer="span"
                searchString="b"
                groupId="g"
                onMatchData={onMatchData}
            >
                <p>abc</p>
            </HighlightSearchWrapper>,
        );

        expect(onMatchData).toHaveBeenCalledTimes(1);
        const result = lastCall(onMatchData);
        expect(result).toMatchObject({
            total: 1,
            current: -1,
            byGroup: { g: 1 },
        });
        expect(result.matches[0].spans[0].textContent).toBe("b");
        expect(result.matches[0]).toMatchObject({
            groupId: "g",
            term: "b",
            termIndex: 0,
            text: "b",
        });
        expect(result.matches[0].range.toString()).toBe("b");
    });

    test("reruns when content text changes", async () => {
        const errors = vi.spyOn(console, "error");
        const onMatchData = vi.fn();
        const view = (text: string) => (
            <HighlightSearchWrapper
                renderer="span"
                searchString="b"
                onMatchData={onMatchData}
            >
                <p>{text}</p>
                <p>x {text} y</p>
            </HighlightSearchWrapper>
        );
        const { rerender, container } = render(view("abc"));
        expect(lastCall(onMatchData).total).toBe(2);

        rerender(view("bbb"));
        await flushObserver();

        expect(lastCall(onMatchData).total).toBe(6);
        expect(container.textContent).toBe("bbbx bbb y");

        rerender(view("ccc"));
        await flushObserver();

        expect(lastCall(onMatchData).total).toBe(0);
        expect(container.textContent).toBe("cccx ccc y");
        expect(container.querySelectorAll(".hlsearch-span-el")).toHaveLength(0);
        expect(errors).not.toHaveBeenCalled();
    });

    test("React can remove and reorder highlighted nodes", async () => {
        const errors = vi.spyOn(console, "error");
        const view = (items: string[]) => (
            <HighlightSearchWrapper renderer="span" searchString="b">
                {items.map(item => (
                    <span key={item}>
                        {item} b {item}
                    </span>
                ))}
            </HighlightSearchWrapper>
        );
        const { rerender, container } = render(view(["1", "2", "3"]));
        rerender(view(["3", "1"]));
        await flushObserver();
        expect(container.textContent).toBe("3 b 31 b 1");
        expect(container.querySelectorAll(".hlsearch-span-el")).toHaveLength(2);
        expect(errors).not.toHaveBeenCalled();
    });

    test("ignored subtree mutations do not rerun", async () => {
        const onMatchData = vi.fn();
        const view = (count: number) => (
            <HighlightSearchWrapper
                renderer="span"
                searchString="b"
                onMatchData={onMatchData}
            >
                <p>abc</p>
                <span data-hlsearch-ignore="">{count} found</span>
            </HighlightSearchWrapper>
        );
        const { rerender } = render(view(1));
        onMatchData.mockClear();
        rerender(view(2));
        await flushObserver();
        expect(onMatchData).not.toHaveBeenCalled();
    });

    test("ref.refresh() reruns and ref.element is the rendered element", () => {
        const ref = createRef<HighlightSearchWrapperHandle>();
        const onMatchData = vi.fn();
        const { container } = render(
            <HighlightSearchWrapper
                renderer="span"
                ref={ref}
                searchString="b"
                onMatchData={onMatchData}
            >
                <p>abc</p>
            </HighlightSearchWrapper>,
        );
        expect(ref.current!.element).toBe(container.firstElementChild);
        onMatchData.mockClear();
        act(() => ref.current!.refresh());
        expect(onMatchData).toHaveBeenCalledTimes(1);
        expect(lastCall(onMatchData).total).toBe(1);
    });

    test("auto groupId is stable across rerenders", () => {
        const onMatchData = vi.fn();
        const view = (term: string) => (
            <HighlightSearchWrapper
                renderer="span"
                searchString={term}
                onMatchData={onMatchData}
            >
                <p>abc</p>
            </HighlightSearchWrapper>
        );
        const { rerender } = render(view("a"));
        const first = Object.keys(lastCall(onMatchData).byGroup);
        rerender(view("b"));
        expect(Object.keys(lastCall(onMatchData).byGroup)).toEqual(first);
        expect(first).toHaveLength(1);
        expect(lastCall(onMatchData).matches[0].groupId).toBe(first[0]);
    });

    test("matchAcrossElements and wordMatch are applied", () => {
        const { container, rerender } = render(
            <HighlightSearchWrapper renderer="span" searchString="lo Wo">
                <p>
                    Hello <b>World</b>
                </p>
            </HighlightSearchWrapper>,
        );
        expect(container.querySelectorAll(".hlsearch-span-el")).toHaveLength(2);
        rerender(
            <HighlightSearchWrapper
                renderer="span"
                searchString="lo Wo"
                matchAcrossElements="never"
            >
                <p>
                    Hello <b>World</b>
                </p>
            </HighlightSearchWrapper>,
        );
        expect(container.querySelectorAll(".hlsearch-span-el")).toHaveLength(0);
        rerender(
            <HighlightSearchWrapper
                renderer="span"
                searchString="orl"
                wordMatch="wordStart"
            >
                <p>
                    Hello <b>World</b>
                </p>
            </HighlightSearchWrapper>,
        );
        expect(container.querySelectorAll(".hlsearch-span-el")).toHaveLength(0);
    });

    test("an outer wrapper skips an inner wrapper", () => {
        const outer = vi.fn();
        const inner = vi.fn();
        render(
            <HighlightSearchWrapper
                renderer="span"
                searchString="x"
                onMatchData={outer}
            >
                <p>x</p>
                <HighlightSearchWrapper
                    renderer="span"
                    searchString="x"
                    onMatchData={inner}
                >
                    <p>x</p>
                </HighlightSearchWrapper>
            </HighlightSearchWrapper>,
        );
        expect(lastCall(outer).total).toBe(1);
        expect(lastCall(inner).total).toBe(1);
    });

    test("inner wrapper highlighting does not rerun the outer one", async () => {
        const outer = vi.fn();
        const view = (term: string) => (
            <HighlightSearchWrapper
                renderer="span"
                searchString="x"
                onMatchData={outer}
            >
                <p>x</p>
                <HighlightSearchWrapper renderer="span" searchString={term}>
                    <p>xy</p>
                </HighlightSearchWrapper>
            </HighlightSearchWrapper>
        );
        const { rerender } = render(view("x"));
        outer.mockClear();
        rerender(view("y"));
        await flushObserver();
        expect(outer).not.toHaveBeenCalled();
    });

    describe("debounceMs", () => {
        const view = (term: string, onMatchData: () => void, text = "abc") => (
            <HighlightSearchWrapper
                renderer="span"
                searchString={term}
                debounceMs={300}
                onMatchData={onMatchData}
            >
                <p>{text}</p>
            </HighlightSearchWrapper>
        );

        test("applies terms after the delay", () => {
            vi.useFakeTimers();
            const onMatchData = vi.fn();
            const { rerender, container } = render(view("", onMatchData));
            onMatchData.mockClear();

            rerender(view("a", onMatchData));
            act(() => {
                vi.advanceTimersByTime(200);
            });
            rerender(view("ab", onMatchData));
            act(() => {
                vi.advanceTimersByTime(299);
            });
            expect(onMatchData).not.toHaveBeenCalled();
            expect(
                container.querySelectorAll(".hlsearch-span-el"),
            ).toHaveLength(0);

            act(() => {
                vi.advanceTimersByTime(1);
            });
            expect(onMatchData).toHaveBeenCalledTimes(1);
            expect(lastCall(onMatchData).matches[0].text).toBe("ab");
        });

        test("clearing the search is immediate", () => {
            vi.useFakeTimers();
            const onMatchData = vi.fn();
            const { rerender, container } = render(view("b", onMatchData));
            expect(
                container.querySelectorAll(".hlsearch-span-el"),
            ).toHaveLength(1);
            rerender(view("", onMatchData));
            expect(
                container.querySelectorAll(".hlsearch-span-el"),
            ).toHaveLength(0);
            expect(lastCall(onMatchData).total).toBe(0);
        });

        test("a content change reruns immediately", async () => {
            const onMatchData = vi.fn();
            const { rerender } = render(view("b", onMatchData));
            onMatchData.mockClear();
            rerender(view("b", onMatchData, "bbb"));
            await flushObserver();
            expect(onMatchData).toHaveBeenCalledTimes(1);
            expect(lastCall(onMatchData).total).toBe(3);
        });
    });

    test("warns when the as component doesn't pass its ref on", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        vi.spyOn(console, "error").mockImplementation(() => {});
        const Card = ({ children }: { children?: React.ReactNode }) => (
            <section>{children}</section>
        );
        render(
            <HighlightSearchWrapper as={Card} searchString="x">
                x
            </HighlightSearchWrapper>,
        );
        expect(warn).toHaveBeenCalledTimes(1);
        expect(warn.mock.calls[0][0]).toContain("ref");
    });
});
