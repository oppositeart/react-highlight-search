import React, { StrictMode } from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";

import { SearchResult } from "../types";
import HighlightSearchProvider from "./HighlightSearchProvider";
import HighlightSearchWrapper from "./HighlightSearchWrapper";

afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
});

const lastCall = (spy: ReturnType<typeof vi.fn>): SearchResult =>
    spy.mock.calls[spy.mock.calls.length - 1][0];

// Renders and lets the provider flush its batch of group results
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

const spans = (container: HTMLElement) =>
    Array.from(container.querySelectorAll(".hlsearch-span-el")).map(
        s => s.textContent,
    );

describe("HighlightSearchProvider", () => {
    test("wrappers inherit settings", async () => {
        const { container } = await renderAsync(
            <HighlightSearchProvider renderer="span" searchString="a">
                <HighlightSearchWrapper>
                    <p>abc</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper>
                    <p>cba</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(spans(container)).toEqual(["a", "a"]);
    });

    test("ignoreAccents is inherited and can be overridden", async () => {
        const { container, rerender } = await renderAsync(<p />);
        const view = (ignoreAccents: boolean) => (
            <HighlightSearchProvider
                renderer="span"
                searchString="cafe"
                ignoreAccents={ignoreAccents}
            >
                <HighlightSearchWrapper>
                    <p>café 1</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper ignoreAccents={false}>
                    <p>café 2</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        await rerender(view(true));
        expect(spans(container)).toEqual(["café"]);
        await rerender(view(false));
        expect(spans(container)).toEqual([]);
    });

    test("RegExp terms: an equal inline RegExp doesn't search again", async () => {
        const onMatchData = vi.fn();
        const view = (term: RegExp) => (
            <HighlightSearchProvider
                renderer="span"
                searchString={["b", term]}
                onMatchData={onMatchData}
            >
                <HighlightSearchWrapper>
                    <p>a1 b A2</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper searchString={/b/}>
                    <p>a3 b</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { container, rerender } = await renderAsync(view(/a\d/));
        expect(spans(container)).toEqual(["a1", "b", "b"]);
        expect(lastCall(onMatchData).matches[0].term).toEqual(/a\d/);
        expect(onMatchData).toHaveBeenCalledTimes(1);

        await rerender(view(/a\d/));
        expect(onMatchData).toHaveBeenCalledTimes(1);

        await rerender(view(/a\d/i));
        expect(spans(container)).toEqual(["a1", "b", "A2", "b"]);
        expect(onMatchData).toHaveBeenCalledTimes(2);
    });

    test("wrapper settings override", async () => {
        const { container } = await renderAsync(
            <HighlightSearchProvider
                renderer="span"
                searchString="a"
                spanClassName="hl"
            >
                <HighlightSearchWrapper>
                    <p>ab</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper searchString="b" spanClassName="x">
                    <p>ab</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(
            Array.from(container.querySelectorAll(".hl")).map(
                s => s.textContent,
            ),
        ).toEqual(["a"]);
        expect(
            Array.from(container.querySelectorAll(".x")).map(
                s => s.textContent,
            ),
        ).toEqual(["b"]);
    });

    test("one onMatchData per terms change for all groups", async () => {
        const onMatchData = vi.fn();
        const view = (term: string) => (
            <HighlightSearchProvider
                renderer="span"
                searchString={term}
                onMatchData={onMatchData}
            >
                <HighlightSearchWrapper groupId="one">
                    <p>abc</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper groupId="two">
                    <p>xyz</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper groupId="three">
                    <p>aaa</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { rerender } = await renderAsync(view(""));
        onMatchData.mockClear();

        await rerender(view("a"));

        expect(onMatchData).toHaveBeenCalledTimes(1);
        expect(lastCall(onMatchData)).toMatchObject({
            total: 4,
            byGroup: { one: 1, two: 0, three: 3 },
        });
    });

    test("matches are in document order across groups", async () => {
        const onMatchData = vi.fn();
        await renderAsync(
            <HighlightSearchProvider
                renderer="span"
                searchString="x"
                onMatchData={onMatchData}
            >
                <HighlightSearchWrapper groupId="b">
                    <p>x</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper groupId="a">
                    <p>x</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        const { matches } = lastCall(onMatchData);
        expect(matches.map(m => m.groupId)).toEqual(["b", "a"]);
    });

    test("late-mounted wrapper is searched and placed in order", async () => {
        const onMatchData = vi.fn();
        const view = (groups: string[]) => (
            <HighlightSearchProvider
                renderer="span"
                searchString="x"
                onMatchData={onMatchData}
            >
                {groups.map(id => (
                    <HighlightSearchWrapper key={id} groupId={id}>
                        <p>x {id}</p>
                    </HighlightSearchWrapper>
                ))}
            </HighlightSearchProvider>
        );
        const { rerender, container } = await renderAsync(view(["a", "c"]));
        await rerender(view(["a", "b", "c"]));

        const result = lastCall(onMatchData);
        expect(result.matches.map(m => m.groupId)).toEqual(["a", "b", "c"]);
        expect(result.byGroup).toEqual({ a: 1, b: 1, c: 1 });
        expect(spans(container)).toEqual(["x", "x", "x"]);
    });

    test("nested wrapper owns its matches", async () => {
        const onMatchData = vi.fn();
        await renderAsync(
            <HighlightSearchProvider
                renderer="span"
                searchString="x"
                onMatchData={onMatchData}
            >
                <HighlightSearchWrapper groupId="o">
                    <p>x</p>
                    <HighlightSearchWrapper groupId="i">
                        <p>x</p>
                    </HighlightSearchWrapper>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        const result = lastCall(onMatchData);
        expect(result.byGroup).toEqual({ o: 1, i: 1 });
        expect(result.total).toBe(2);
        expect(result.matches.map(m => m.groupId)).toEqual(["o", "i"]);
    });

    test("matches of nested groups are in document order", async () => {
        const onMatchData = vi.fn();
        await renderAsync(
            <HighlightSearchProvider
                renderer="span"
                searchString="x"
                onMatchData={onMatchData}
            >
                <HighlightSearchWrapper groupId="o">
                    <p>x1</p>
                    <HighlightSearchWrapper groupId="i">
                        <p>x2</p>
                    </HighlightSearchWrapper>
                    <p>x3</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        const { matches } = lastCall(onMatchData);
        expect(
            matches.map(
                m =>
                    m.groupId +
                    m.range.startContainer.parentElement!.closest("p")!
                        .textContent!,
            ),
        ).toEqual(["ox1", "ix2", "ox3"]);
    });

    test("works in StrictMode (React 16: double render only, see strictMode.react19.test.tsx)", async () => {
        const onMatchData = vi.fn();
        await renderAsync(
            <StrictMode>
                <HighlightSearchProvider
                    renderer="span"
                    searchString="a"
                    onMatchData={onMatchData}
                >
                    <HighlightSearchWrapper groupId="one">
                        <p>a</p>
                    </HighlightSearchWrapper>
                    <HighlightSearchWrapper groupId="two">
                        <p>aa</p>
                    </HighlightSearchWrapper>
                </HighlightSearchProvider>
            </StrictMode>,
        );
        expect(lastCall(onMatchData)).toMatchObject({
            total: 3,
            byGroup: { one: 1, two: 2 },
        });
    });

    test("duplicate groupId warns", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        await renderAsync(
            <HighlightSearchProvider renderer="span" searchString="a">
                <HighlightSearchWrapper groupId="same">
                    <p>a</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper groupId="same">
                    <p>a</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(warn).toHaveBeenCalledTimes(1);
        expect(warn.mock.calls[0][0]).toContain("same");
    });

    test("a content change reruns only that group", async () => {
        const onMatchData = vi.fn();
        const view = (text: string) => (
            <HighlightSearchProvider
                renderer="span"
                searchString="a"
                onMatchData={onMatchData}
            >
                <HighlightSearchWrapper groupId="one">
                    <p>{text}</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper groupId="two">
                    <p>a</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { rerender } = await renderAsync(view("a"));
        const before = lastCall(onMatchData).matches[1];
        onMatchData.mockClear();

        await rerender(view("aaa"));

        expect(onMatchData).toHaveBeenCalledTimes(1);
        const result = lastCall(onMatchData);
        expect(result.byGroup).toEqual({ one: 3, two: 1 });
        // the untouched group kept its highlight
        expect(result.matches[3].spans[0]).toBe(before.spans[0]);
    });

    test("provider debounces inherited terms", async () => {
        vi.useFakeTimers();
        const onMatchData = vi.fn();
        const view = (term: string) => (
            <HighlightSearchProvider
                renderer="span"
                searchString={term}
                debounceMs={300}
                onMatchData={onMatchData}
            >
                <HighlightSearchWrapper>
                    <p>abc</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { rerender, container } = await renderAsync(view(""));
        onMatchData.mockClear();

        await rerender(view("b"));
        expect(spans(container)).toEqual([]);

        await act(async () => {
            vi.advanceTimersByTime(300);
        });
        expect(spans(container)).toEqual(["b"]);
        expect(onMatchData).toHaveBeenCalledTimes(1);

        await rerender(view(""));
        expect(spans(container)).toEqual([]);
    });

    test("wrapper onMatchData reports its own group", async () => {
        const groupSpy = vi.fn();
        await renderAsync(
            <HighlightSearchProvider renderer="span" searchString="a">
                <HighlightSearchWrapper groupId="one">
                    <p>a</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper groupId="two" onMatchData={groupSpy}>
                    <p>aa</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(groupSpy).toHaveBeenCalledTimes(1);
        expect(lastCall(groupSpy)).toMatchObject({
            total: 2,
            byGroup: { two: 2 },
        });
        expect(lastCall(groupSpy).matches.every(m => m.groupId === "two")).toBe(
            true,
        );
    });

    test("an automatic groupId never equals a number set by the app", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const onMatchData = vi.fn();
        const view = (ids: number[]) => (
            <HighlightSearchProvider searchString="x" onMatchData={onMatchData}>
                <HighlightSearchWrapper>x</HighlightSearchWrapper>
                {ids.map(id => (
                    <HighlightSearchWrapper key={id} groupId={id}>
                        x
                    </HighlightSearchWrapper>
                ))}
            </HighlightSearchProvider>
        );
        await renderAsync(view(Array.from({ length: 200 }, (_, i) => i)));
        const { byGroup } = onMatchData.mock.calls[0][0];
        expect(Object.keys(byGroup)).toHaveLength(201);
        expect(warn).not.toHaveBeenCalled();
    });

    test('groupId 1 and "1" are the same group, so they warn', async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        await renderAsync(
            <HighlightSearchProvider searchString="x">
                <HighlightSearchWrapper groupId={1}>x</HighlightSearchWrapper>
                <HighlightSearchWrapper groupId="1">x</HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(warn).toHaveBeenCalledTimes(1);
    });
});
