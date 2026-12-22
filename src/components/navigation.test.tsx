import React, { createRef, useState } from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { useHighlightSearch } from "../hooks/useHighlightSearch";
import { HighlightSearchProviderHandle, Match, SearchResult } from "../types";
import HighlightSearchProvider from "./HighlightSearchProvider";
import HighlightSearchWrapper from "./HighlightSearchWrapper";

let scrollSpy: ReturnType<typeof vi.spyOn>;
let log: string[];

beforeEach(() => {
    log = [];
    scrollSpy = vi
        .spyOn(Element.prototype, "scrollIntoView")
        .mockImplementation(function (this: Element) {
            log.push("scroll:" + this.textContent);
        });
});

afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
});

const lastCall = (spy: ReturnType<typeof vi.fn>): SearchResult =>
    spy.mock.calls[spy.mock.calls.length - 1][0];

const nextFrame = () =>
    act(
        () =>
            new Promise<void>(resolve =>
                requestAnimationFrame(() =>
                    requestAnimationFrame(() => resolve()),
                ),
            ),
    );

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

const call = async (fn: () => void) => {
    await act(async () => {
        fn();
    });
};

// Shows the hook's state as text, outside the searched content
let hookValue: ReturnType<typeof useHighlightSearch>;
const Status = () => {
    hookValue = useHighlightSearch();
    return null;
};

const activeTexts = (container: HTMLElement) =>
    Array.from(container.querySelectorAll(".hlsearch-span-el--active")).map(
        s => s.textContent,
    );

describe("navigation", () => {
    test("current starts at 0 on new terms, -1 with no matches", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const view = (term: string) => (
            <HighlightSearchProvider
                renderer="span"
                ref={ref}
                searchString={term}
            >
                <Status />
                <HighlightSearchWrapper>
                    <p>x x x xy</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { rerender } = await renderAsync(view("x"));
        expect(hookValue.total).toBe(4);
        expect(hookValue.current).toBe(0);

        await call(() => ref.current!.goTo(2));
        expect(hookValue.current).toBe(2);

        await rerender(view("xy"));
        expect(hookValue.total).toBe(1);
        expect(hookValue.current).toBe(0);

        await rerender(view("zzz"));
        expect(hookValue.total).toBe(0);
        expect(hookValue.current).toBe(-1);
    });

    test("next/prev wrap around, goTo out of range is ignored", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        await renderAsync(
            <HighlightSearchProvider renderer="span" ref={ref} searchString="x">
                <Status />
                <HighlightSearchWrapper>
                    <p>x x x</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        await call(() => ref.current!.prev());
        expect(hookValue.current).toBe(2);
        await call(() => ref.current!.next());
        expect(hookValue.current).toBe(0);
        await call(() => ref.current!.goTo(5));
        expect(hookValue.current).toBe(0);
        await call(() => ref.current!.goTo(-1));
        expect(hookValue.current).toBe(0);
        await call(() => hookValue.goTo(1));
        expect(hookValue.current).toBe(1);
        await call(() => hookValue.next());
        expect(hookValue.current).toBe(2);
        await call(() => hookValue.prev());
        expect(hookValue.current).toBe(1);
    });

    test("active spans get activeClassName, previous lose it", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const { container } = await renderAsync(
            <HighlightSearchProvider
                renderer="span"
                ref={ref}
                searchString="lo Wo"
            >
                <HighlightSearchWrapper>
                    <p>
                        Hello <b>World</b>
                    </p>
                    <p>
                        Hello <b>World</b>
                    </p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(activeTexts(container)).toEqual(["lo ", "Wo"]);
        const first = container.querySelectorAll(".hlsearch-span-el")[0];
        expect(first.classList.contains("hlsearch-span-el--active")).toBe(true);

        await call(() => ref.current!.next());

        expect(activeTexts(container)).toEqual(["lo ", "Wo"]);
        expect(first.classList.contains("hlsearch-span-el--active")).toBe(
            false,
        );
        expect(
            container
                .querySelectorAll(".hlsearch-span-el")[2]
                .classList.contains("hlsearch-span-el--active"),
        ).toBe(true);
    });

    test("several class names, shared ones stay after navigation", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const { container } = await renderAsync(
            <HighlightSearchProvider
                renderer="span"
                ref={ref}
                searchString="x"
                spanClassName="rounded  yellow"
                activeClassName="rounded orange "
            >
                <HighlightSearchWrapper>
                    <p>x x</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        const classes = () =>
            Array.from(container.querySelectorAll("span")).map(
                s => s.className,
            );
        expect(classes()).toEqual([
            "rounded yellow hlsearch-term-0 orange",
            "rounded yellow hlsearch-term-0",
        ]);
        await call(() => ref.current!.next());
        expect(classes()).toEqual([
            "rounded yellow hlsearch-term-0",
            "rounded yellow hlsearch-term-0 orange",
        ]);
    });

    test("spanStyle on every match, activeStyle on top of the active one", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const { container } = await renderAsync(
            <HighlightSearchProvider
                renderer="span"
                ref={ref}
                searchString="ab"
                spanStyle={{
                    backgroundColor: "gold",
                    padding: 4,
                    fontWeight: 700,
                    lineHeight: 2,
                    ["--tone" as string]: 3,
                }}
                activeStyle={{ backgroundColor: "orange", padding: 0 }}
            >
                <HighlightSearchWrapper>
                    <p>
                        a<b>b</b> ab
                    </p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper spanStyle={{ color: "red" }}>
                    <p>ab</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        const styles = () =>
            Array.from(container.querySelectorAll<HTMLElement>("span")).map(
                ({ style }) => [
                    style.backgroundColor,
                    style.padding,
                    style.fontWeight,
                    style.lineHeight,
                    style.getPropertyValue("--tone"),
                    style.color,
                ],
            );
        const base = ["gold", "4px", "700", "2", "3", ""];
        const active = ["orange", "0px", "700", "2", "3", ""];
        const own = ["", "", "", "", "", "red"];

        // The first match has two spans
        expect(styles()).toEqual([active, active, base, own]);
        await call(() => ref.current!.next());
        expect(styles()).toEqual([base, base, active, own]);
        await call(() => ref.current!.next());
        expect(styles()).toEqual([
            base,
            base,
            base,
            ["orange", "0px", "", "", "", "red"],
        ]);
    });

    test("changing styles keeps the spans and the active match", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const onMatchData = vi.fn();
        const view = (
            spanStyle?: React.CSSProperties,
            activeStyle?: React.CSSProperties,
        ) => (
            <HighlightSearchProvider
                renderer="span"
                ref={ref}
                searchString="x"
                spanStyle={spanStyle}
                activeStyle={activeStyle}
                onMatchData={onMatchData}
            >
                <Status />
                <HighlightSearchWrapper>
                    <p>x x</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { container, rerender } = await renderAsync(
            view({ color: "red" }, { color: "blue" }),
        );
        await call(() => ref.current!.next());
        const spans = Array.from(container.querySelectorAll("span"));
        const attributes = () => spans.map(s => s.getAttribute("style"));
        expect(attributes()).toEqual(["color: red;", "color: blue;"]);

        await rerender(view({ color: "green" }, { color: "blue" }));
        expect(attributes()[0]).toBe("color: green;");
        expect(spans[1].style.color).toBe("blue");

        await rerender(view({ color: "green" }, { opacity: 0.5 }));
        expect(attributes()).toEqual([
            "color: green;",
            "color: green; opacity: 0.5;",
        ]);

        await rerender(view());
        expect(attributes()).toEqual([null, null]);
        expect(Array.from(container.querySelectorAll("span"))).toEqual(spans);
        expect(spans.every(s => s.isConnected)).toBe(true);
        expect(hookValue.current).toBe(1);
        expect(onMatchData).toHaveBeenCalledTimes(1);
    });

    test("custom activeClassName", async () => {
        const { container } = await renderAsync(
            <HighlightSearchProvider
                renderer="span"
                searchString="b"
                activeClassName="cur"
            >
                <HighlightSearchWrapper>
                    <p>abc</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        expect(container.querySelector(".cur")!.textContent).toBe("b");
    });

    test("onActiveChange fires before scroll, scroll waits for the app", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const App = () => {
            const [open, setOpen] = useState<string | number>("a");
            return (
                <HighlightSearchProvider
                    renderer="span"
                    ref={ref}
                    searchString="x"
                    onActiveChange={(match: Match | null) => {
                        log.push("active:" + match?.groupId);
                        if (match) {
                            setOpen(match.groupId);
                        }
                    }}
                >
                    <HighlightSearchWrapper groupId="a" hidden={open !== "a"}>
                        <p>x in a</p>
                    </HighlightSearchWrapper>
                    <HighlightSearchWrapper groupId="b" hidden={open !== "b"}>
                        <p>x in b</p>
                    </HighlightSearchWrapper>
                </HighlightSearchProvider>
            );
        };
        await renderAsync(<App />);
        await nextFrame();
        expect(log).toEqual(["active:a"]);
        log.length = 0;
        scrollSpy.mockClear();

        await call(() => ref.current!.next());
        await nextFrame();

        expect(log).toEqual(["active:b", "scroll:x"]);
        expect(scrollSpy).toHaveBeenCalledTimes(1);
        expect(scrollSpy).toHaveBeenCalledWith({ block: "nearest" });
    });

    test("no scroll when the match stays hidden", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        await renderAsync(
            <HighlightSearchProvider renderer="span" ref={ref} searchString="x">
                <HighlightSearchWrapper groupId="a">
                    <p>x</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper groupId="b" hidden>
                    <p>x</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        await nextFrame();
        scrollSpy.mockClear();
        await call(() => ref.current!.next());
        await nextFrame();
        expect(scrollSpy).not.toHaveBeenCalled();
    });

    test("scrollToActive={false} never scrolls", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        await renderAsync(
            <HighlightSearchProvider
                renderer="span"
                ref={ref}
                searchString="x"
                scrollToActive={false}
            >
                <HighlightSearchWrapper>
                    <p>x x</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        await call(() => ref.current!.next());
        await nextFrame();
        expect(scrollSpy).not.toHaveBeenCalled();
    });

    test("custom scrollToActive options", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        await renderAsync(
            <HighlightSearchProvider
                renderer="span"
                ref={ref}
                searchString="x"
                scrollToActive={{ block: "center" }}
            >
                <HighlightSearchWrapper>
                    <p>x</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        await call(() => ref.current!.goTo(0));
        await nextFrame();
        expect(scrollSpy).toHaveBeenCalledWith({ block: "center" });
    });

    test("a new search or new content doesn't scroll", async () => {
        const onActiveChange = vi.fn();
        const view = (searchString: string, text: string) => (
            <HighlightSearchProvider
                renderer="span"
                searchString={searchString}
                scrollToActive
                onActiveChange={onActiveChange}
            >
                <HighlightSearchWrapper>
                    <p>{text}</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { rerender } = await renderAsync(view("a", "a b"));
        await nextFrame();
        await rerender(view("b", "a b"));
        await nextFrame();
        await rerender(view("b", "none"));
        await nextFrame();
        await rerender(view("b", "b again"));
        await nextFrame();

        // The active match did change every time
        expect(onActiveChange.mock.calls.map(([m]) => m?.text)).toEqual([
            "a",
            "b",
            undefined,
            "b",
        ]);
        expect(scrollSpy).not.toHaveBeenCalled();
    });

    test("going to the match that is already active scrolls to it", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const onActiveChange = vi.fn();
        await renderAsync(
            <HighlightSearchProvider
                renderer="span"
                ref={ref}
                searchString="x"
                onActiveChange={onActiveChange}
            >
                <HighlightSearchWrapper>
                    <p>only x</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        await nextFrame();
        onActiveChange.mockClear();

        for (const go of [
            () => ref.current!.goTo(0),
            () => ref.current!.next(),
            () => ref.current!.prev(),
        ]) {
            scrollSpy.mockClear();
            await call(go);
            await nextFrame();
            expect(scrollSpy).toHaveBeenCalledTimes(1);
        }
        expect(onActiveChange).not.toHaveBeenCalled();
    });

    test("scrollOnSearch scrolls to the first match of a new search only", async () => {
        const view = (searchString: string, text: string) => (
            <HighlightSearchProvider
                renderer="span"
                searchString={searchString}
                scrollOnSearch
                scrollToActive={{ block: "center" }}
            >
                <HighlightSearchWrapper>
                    <p>{text}</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { rerender } = await renderAsync(view("", "a b b"));
        await nextFrame();
        expect(log).toEqual([]);

        await rerender(view("b", "a b b"));
        await nextFrame();
        expect(log).toEqual(["scroll:b"]);
        expect(scrollSpy).toHaveBeenCalledWith({ block: "center" });

        // New content is not a new search, even if the active match changes
        await rerender(view("b", "none"));
        await nextFrame();
        await rerender(view("b", "b again"));
        await nextFrame();
        expect(log).toEqual(["scroll:b"]);

        await rerender(view("again", "b again"));
        await nextFrame();
        expect(log).toEqual(["scroll:b", "scroll:again"]);
    });

    test("scrollOnSearch waits for the app to open the section", async () => {
        const App = ({ searchString }: { searchString: string }) => {
            const [open, setOpen] = useState<string | number>("a");
            return (
                <HighlightSearchProvider
                    renderer="span"
                    searchString={searchString}
                    scrollOnSearch
                    onActiveChange={match => match && setOpen(match.groupId)}
                >
                    <HighlightSearchWrapper groupId="a" hidden={open !== "a"}>
                        <p>one</p>
                    </HighlightSearchWrapper>
                    <HighlightSearchWrapper groupId="b" hidden={open !== "b"}>
                        <p>two</p>
                    </HighlightSearchWrapper>
                </HighlightSearchProvider>
            );
        };
        const { rerender } = await renderAsync(<App searchString="" />);
        await rerender(<App searchString="two" />);
        await nextFrame();
        expect(log).toEqual(["scroll:two"]);
    });

    test("a section added later doesn't scroll with scrollOnSearch", async () => {
        const view = (more: boolean) => (
            <HighlightSearchProvider
                renderer="span"
                searchString="x"
                scrollOnSearch
            >
                <HighlightSearchWrapper>
                    <p>x</p>
                </HighlightSearchWrapper>
                {more && (
                    <HighlightSearchWrapper>
                        <p>x too</p>
                    </HighlightSearchWrapper>
                )}
            </HighlightSearchProvider>
        );
        const { rerender } = await renderAsync(view(false));
        await nextFrame();
        log.length = 0;
        await rerender(view(true));
        await nextFrame();
        expect(log).toEqual([]);
    });

    describe("the first step after a search", () => {
        const setup = async (
            props: Partial<
                React.ComponentProps<typeof HighlightSearchProvider>
            > = {},
            top = 5000,
        ) => {
            const ref = createRef<HighlightSearchProviderHandle>();
            const view = (searchString: string) => (
                <HighlightSearchProvider
                    renderer="span"
                    ref={ref}
                    searchString={searchString}
                    {...props}
                >
                    <Status />
                    <div style={{ height: top }} />
                    <HighlightSearchWrapper>
                        <p>x y x y x y</p>
                    </HighlightSearchWrapper>
                </HighlightSearchProvider>
            );
            const { rerender } = await renderAsync(view("x"));
            return { ref, search: (s: string) => rerender(view(s)) };
        };

        test.each(["span", "highlight"] as const)(
            "goes to match 1 when it is off the screen (%s)",
            async renderer => {
                // How a match without an element is scrolled to
                const scrollBySpy = vi
                    .spyOn(Element.prototype, "scrollBy")
                    .mockImplementation(() => {});
                const onActiveChange = vi.fn();
                const { ref, search } = await setup({
                    renderer,
                    onActiveChange,
                });
                onActiveChange.mockClear();

                await call(() => ref.current!.next());
                await nextFrame();
                expect(hookValue.current).toBe(0);
                expect(
                    renderer === "span" ? scrollSpy : scrollBySpy,
                ).toHaveBeenCalledTimes(1);
                expect(onActiveChange).not.toHaveBeenCalled();

                // Scrolling is mocked: match 1 is still off the
                // screen, but only the first step goes to it
                await call(() => ref.current!.next());
                expect(hookValue.current).toBe(1);
                await call(() => ref.current!.prev());
                expect(hookValue.current).toBe(0);
                await call(() => ref.current!.prev());
                expect(hookValue.current).toBe(2);

                await search("y");
                await call(() => ref.current!.prev());
                expect(hookValue.current).toBe(0);
                await call(() => ref.current!.prev());
                expect(hookValue.current).toBe(2);
            },
        );

        test("goes on when match 1 is on the screen", async () => {
            const { ref } = await setup({}, 0);
            await call(() => ref.current!.next());
            expect(hookValue.current).toBe(1);
        });

        test("goes on after goTo()", async () => {
            const { ref } = await setup();
            await call(() => ref.current!.goTo(1));
            await call(() => ref.current!.next());
            expect(hookValue.current).toBe(2);
        });

        test("startAtFirst: false always goes on", async () => {
            const { ref, search } = await setup();
            await call(() => ref.current!.next({ startAtFirst: false }));
            expect(hookValue.current).toBe(1);
            await search("y");
            await call(() => ref.current!.prev({ startAtFirst: false }));
            expect(hookValue.current).toBe(2);
        });

        test("next as a click handler ignores the event", async () => {
            const Next = () => (
                <button onClick={useHighlightSearch().next}>next</button>
            );
            const { getByText } = await renderAsync(
                <HighlightSearchProvider renderer="span" searchString="x">
                    <Status />
                    <Next />
                    <HighlightSearchWrapper>
                        <p>x x</p>
                    </HighlightSearchWrapper>
                </HighlightSearchProvider>,
            );
            await call(() => getByText("next").click());
            expect(hookValue.current).toBe(1);
        });

        // Match 1 is in section "a", which the user closed after the search
        const setupClosed = async (
            props: Partial<
                React.ComponentProps<typeof HighlightSearchProvider>
            > = {},
        ) => {
            const ref = createRef<HighlightSearchProviderHandle>();
            let close!: () => void;
            const App = () => {
                const [open, setOpen] = useState(true);
                close = () => setOpen(false);
                return (
                    <HighlightSearchProvider
                        renderer="span"
                        ref={ref}
                        searchString="x"
                        onActiveChange={match => {
                            log.push("active:" + match?.groupId);
                            if (match?.groupId === "a") {
                                setOpen(true);
                            }
                        }}
                        {...props}
                    >
                        <Status />
                        <HighlightSearchWrapper groupId="a" hidden={!open}>
                            <p>x</p>
                        </HighlightSearchWrapper>
                        <HighlightSearchWrapper groupId="b">
                            <p>x</p>
                        </HighlightSearchWrapper>
                    </HighlightSearchProvider>
                );
            };
            await renderAsync(<App />);
            await call(() => close());
            await nextFrame();
            log.length = 0;
            return ref;
        };

        test("goes to match 1 in a closed section, the app opens it", async () => {
            const ref = await setupClosed();
            await call(() => ref.current!.next());
            await nextFrame();
            expect(hookValue.current).toBe(0);
            expect(log).toEqual(["active:a", "scroll:x"]);

            await call(() => ref.current!.next());
            await nextFrame();
            expect(hookValue.current).toBe(1);
            expect(log.slice(2)).toEqual(["active:b", "scroll:x"]);
        });

        test("goes on after match 1 if the app doesn't open its section", async () => {
            const ref = await setupClosed({ onActiveChange: undefined });
            await call(() => ref.current!.next());
            expect(hookValue.current).toBe(0);
            await call(() => ref.current!.next());
            expect(hookValue.current).toBe(1);
        });

        test("startAtFirst: false skips a closed section", async () => {
            const ref = await setupClosed();
            await call(() => ref.current!.next({ startAtFirst: false }));
            await nextFrame();
            expect(hookValue.current).toBe(1);
            expect(log).toEqual(["active:b", "scroll:x"]);
        });

        test("scrollToActive={false}: the app can scroll to match 1 itself", async () => {
            const onActiveChange = vi.fn();
            const { ref } = await setup({
                scrollToActive: false,
                onActiveChange,
            });
            onActiveChange.mockClear();

            await call(() => ref.current!.next());
            await nextFrame();
            expect(hookValue.current).toBe(0);
            expect(onActiveChange).toHaveBeenCalledTimes(1);
            expect(onActiveChange.mock.calls[0][0].text).toBe("x");
            expect(scrollSpy).not.toHaveBeenCalled();

            await call(() => ref.current!.next());
            expect(hookValue.current).toBe(1);
        });
    });

    test("content rerun keeps current, clamped", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const onActiveChange = vi.fn();
        const view = (text: string) => (
            <HighlightSearchProvider
                renderer="span"
                ref={ref}
                searchString="x"
                onActiveChange={onActiveChange}
            >
                <Status />
                <HighlightSearchWrapper>
                    <p>{text}</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { rerender, container } = await renderAsync(view("x x x"));
        await call(() => ref.current!.goTo(2));
        onActiveChange.mockClear();

        await rerender(view("x x x x"));
        expect(hookValue.total).toBe(4);
        expect(hookValue.current).toBe(2);
        expect(onActiveChange).not.toHaveBeenCalled();
        expect(activeTexts(container)).toEqual(["x"]);
        expect(
            container
                .querySelectorAll(".hlsearch-span-el")[2]
                .classList.contains("hlsearch-span-el--active"),
        ).toBe(true);

        await rerender(view("x x"));
        expect(hookValue.total).toBe(2);
        expect(hookValue.current).toBe(1);
        expect(onActiveChange).toHaveBeenCalledTimes(1);
    });

    (["span", "highlight"] as const).forEach(renderer => {
        test(`the active match stays active when earlier sections change (${renderer})`, async () => {
            const ref = createRef<HighlightSearchProviderHandle>();
            const onActiveChange = vi.fn();
            const view = (first: string | null) => (
                <HighlightSearchProvider
                    ref={ref}
                    searchString="x"
                    wordMatch="wordStart"
                    renderer={renderer}
                    onActiveChange={onActiveChange}
                >
                    <Status />
                    {first !== null && (
                        <HighlightSearchWrapper groupId="a">
                            <p>{first}</p>
                        </HighlightSearchWrapper>
                    )}
                    <HighlightSearchWrapper groupId="b">
                        <p>x1</p>
                        <p id="active">x2</p>
                        <p>x3</p>
                    </HighlightSearchWrapper>
                </HighlightSearchProvider>
            );
            const activeId = () => {
                const { matches, current } = hookValue;
                return matches[
                    current
                ].range.startContainer.parentElement!.closest("p")!.id;
            };

            const { rerender } = await renderAsync(view("x"));
            await call(() => ref.current!.goTo(2));
            await nextFrame();
            expect(activeId()).toBe("active");
            onActiveChange.mockClear();
            log = [];

            // Gains a match, loses all, unmounts, mounts again
            for (const [first, current] of [
                ["x x", 3],
                ["none", 1],
                [null, 1],
                ["x x x", 4],
            ] as const) {
                await rerender(view(first));
                expect(hookValue.current).toBe(current);
                expect(activeId()).toBe("active");
            }

            await nextFrame();
            expect(onActiveChange).not.toHaveBeenCalled();
            expect(log).toEqual([]);

            await call(() => ref.current!.next());
            expect(hookValue.current).toBe(5);
        });
    });

    test("only the active match gets a Range", async () => {
        const createRange = vi.spyOn(document, "createRange");
        await renderAsync(
            <HighlightSearchProvider renderer="span" searchString="x">
                <Status />
                <HighlightSearchWrapper groupId="outer">
                    <p>x x x</p>
                    <HighlightSearchWrapper groupId="inner">
                        <p>x x</p>
                    </HighlightSearchWrapper>
                    <p>x x</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        await nextFrame();
        expect(hookValue.matches.map(m => m.groupId)).toEqual([
            "outer",
            "outer",
            "outer",
            "inner",
            "inner",
            "outer",
            "outer",
        ]);
        expect(createRange.mock.calls.length).toBeLessThanOrEqual(1);
    });

    test("active group unmounts", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const onActiveChange = vi.fn();
        const onMatchData = vi.fn();
        const view = (groups: string[]) => (
            <HighlightSearchProvider
                renderer="span"
                ref={ref}
                searchString="x"
                onActiveChange={onActiveChange}
                onMatchData={onMatchData}
            >
                <Status />
                {groups.map(id => (
                    <HighlightSearchWrapper key={id} groupId={id}>
                        <p>x</p>
                    </HighlightSearchWrapper>
                ))}
            </HighlightSearchProvider>
        );
        const { rerender } = await renderAsync(view(["a", "b"]));
        await call(() => ref.current!.goTo(1));
        onActiveChange.mockClear();

        await rerender(view(["a"]));
        expect(hookValue.total).toBe(1);
        expect(hookValue.current).toBe(0);
        expect(lastCall(onMatchData).byGroup).toEqual({ a: 1 });
        expect(onActiveChange).toHaveBeenCalledTimes(1);
        expect(onActiveChange.mock.calls[0][0].groupId).toBe("a");

        await rerender(view([]));
        expect(hookValue.total).toBe(0);
        expect(hookValue.current).toBe(-1);
        expect(onActiveChange).toHaveBeenLastCalledWith(null);
    });

    test("hook outside provider throws", () => {
        vi.spyOn(console, "error").mockImplementation(() => {});
        expect(() => render(<Status />)).toThrow(/HighlightSearchProvider/);
    });

    test("wrapper onMatchData current is the index within its group", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const one = vi.fn();
        const two = vi.fn();
        const view = (text: string) => (
            <HighlightSearchProvider renderer="span" ref={ref} searchString="x">
                <HighlightSearchWrapper groupId="one" onMatchData={one}>
                    <p>{text}</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper groupId="two" onMatchData={two}>
                    <p>x</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { rerender } = await renderAsync(view("x x"));
        expect(lastCall(one).current).toBe(0);
        expect(lastCall(two).current).toBe(-1);

        await call(() => ref.current!.goTo(1));
        await rerender(view("x x "));
        expect(lastCall(one).current).toBe(1);
    });

    test("provider ref.refresh() reruns every group", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const onMatchData = vi.fn();
        await renderAsync(
            <HighlightSearchProvider
                renderer="span"
                ref={ref}
                searchString="x"
                onMatchData={onMatchData}
            >
                <HighlightSearchWrapper>
                    <p>x</p>
                </HighlightSearchWrapper>
                <HighlightSearchWrapper>
                    <p>x</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>,
        );
        onMatchData.mockClear();
        await call(() => ref.current!.refresh());
        expect(onMatchData).toHaveBeenCalledTimes(1);
        expect(lastCall(onMatchData).total).toBe(2);
    });

    test.each(["span", "highlight"] as const)(
        "scrolls when onActiveChange changes text in the section (%s)",
        async renderer => {
            const scrollBySpy = vi
                .spyOn(Element.prototype, "scrollBy")
                .mockImplementation(() => {});
            const ref = createRef<HighlightSearchProviderHandle>();
            const App = () => {
                const [open, setOpen] = useState<unknown>("a");
                return (
                    <HighlightSearchProvider
                        ref={ref}
                        searchString="x"
                        renderer={renderer}
                        onActiveChange={match => setOpen(match?.groupId)}
                    >
                        <Status />
                        {["a", "b"].map(id => (
                            <HighlightSearchWrapper key={id} groupId={id}>
                                <h4>{open === id ? "open" : "closed"}</h4>
                                <p>x</p>
                                <div style={{ height: 3000 }} />
                            </HighlightSearchWrapper>
                        ))}
                    </HighlightSearchProvider>
                );
            };
            await renderAsync(<App />);
            await call(() => ref.current!.next());
            await nextFrame();
            expect(hookValue.current).toBe(1);
            expect(
                renderer === "span" ? scrollSpy : scrollBySpy,
            ).toHaveBeenCalledTimes(1);
        },
    );

    test("a new search cancels a scroll that hasn't happened yet", async () => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const view = (term: string) => (
            <HighlightSearchProvider
                renderer="span"
                ref={ref}
                searchString={term}
            >
                <HighlightSearchWrapper>
                    <p>x y x y</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { rerender } = await renderAsync(view("x"));
        await act(async () => {
            ref.current!.next();
            rerender(view("y"));
        });
        await nextFrame();
        expect(scrollSpy).not.toHaveBeenCalled();
    });

    test.each([
        ["the first spanStyle", { spanStyle: { color: "red" } }],
        ["the first activeStyle", { activeStyle: { color: "red" } }],
        ["renderer", { renderer: "span" as const }],
        ["spanClassName", { spanClassName: "mine" }],
    ])("%s keeps the active match", async (_, change) => {
        const ref = createRef<HighlightSearchProviderHandle>();
        const onActiveChange = vi.fn();
        const view = (props: object) => (
            <HighlightSearchProvider
                ref={ref}
                searchString="x"
                onActiveChange={onActiveChange}
                {...props}
            >
                <Status />
                <HighlightSearchWrapper>
                    <p>x x x x</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        );
        const { rerender, container } = await renderAsync(view({}));
        await call(() => ref.current!.goTo(2));
        onActiveChange.mockClear();

        await rerender(view(change));
        expect(container.querySelectorAll("p span")).toHaveLength(4);
        expect(activeTexts(container)).toHaveLength(1);
        expect(hookValue.current).toBe(2);
        expect(onActiveChange).not.toHaveBeenCalled();
    });
});
