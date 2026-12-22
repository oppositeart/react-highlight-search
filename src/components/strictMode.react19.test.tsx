import React, { createRef, StrictMode } from "react";
import { act } from "react";
import { createRoot, Root } from "react-dom/client";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { useHighlightSearch } from "../hooks/useHighlightSearch";
import { HighlightSearchProviderHandle, SearchResult } from "../types";
import HighlightSearchProvider from "./HighlightSearchProvider";
import HighlightSearchWrapper from "./HighlightSearchWrapper";

(
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLElement;
let root: Root;

beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(() => {});
});

afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.restoreAllMocks();
});

let hookValue: ReturnType<typeof useHighlightSearch>;
const Status = () => {
    hookValue = useHighlightSearch();
    return null;
};

test("React version is 19", () => {
    expect(React.version.startsWith("19.")).toBe(true);
});

test("provider reports results in StrictMode", async () => {
    const onMatchData = vi.fn<(result: SearchResult) => void>();
    await act(async () => {
        root.render(
            <StrictMode>
                <HighlightSearchProvider
                    renderer="span"
                    searchString="a"
                    onMatchData={onMatchData}
                >
                    <Status />
                    <HighlightSearchWrapper groupId="g">
                        <p>aaa</p>
                    </HighlightSearchWrapper>
                </HighlightSearchProvider>
            </StrictMode>,
        );
    });

    expect(container.querySelectorAll(".hlsearch-span-el")).toHaveLength(3);
    expect(hookValue.total).toBe(3);
    expect(hookValue.current).toBe(0);
    expect(onMatchData).toHaveBeenCalled();
    expect(onMatchData.mock.lastCall![0]).toMatchObject({
        total: 3,
        byGroup: { g: 3 },
        current: 0,
    });
});

test("navigation and content reruns work in StrictMode", async () => {
    const ref = createRef<HighlightSearchProviderHandle>();
    const errors = vi.spyOn(console, "error");
    const view = (text: string) => (
        <StrictMode>
            <HighlightSearchProvider renderer="span" ref={ref} searchString="x">
                <Status />
                <HighlightSearchWrapper>
                    <p>{text}</p>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        </StrictMode>
    );
    await act(async () => root.render(view("x x x x")));
    await act(async () => ref.current!.next());
    await act(async () => ref.current!.next());
    expect(hookValue.current).toBe(2);

    await act(async () => root.render(view("x x x")));
    expect(hookValue.total).toBe(3);
    expect(hookValue.current).toBe(2);
    expect(
        container.querySelectorAll(".hlsearch-span-el--active"),
    ).toHaveLength(1);
    expect(errors).not.toHaveBeenCalled();
});
