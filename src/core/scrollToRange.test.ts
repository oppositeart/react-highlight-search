import { afterEach, describe, expect, test } from "vitest";

import { isInView } from "./isInView";
import { scrollToRange } from "./scrollToRange";

afterEach(() => {
    document.body.innerHTML = "";
    document.documentElement.removeAttribute("style");
    window.scrollTo(0, 0);
});

// The "x" in the only element with id "t"
const rangeIn = (html: string) => {
    document.body.innerHTML = html;
    const text = document.querySelector("#t")!.firstChild as Text;
    const range = document.createRange();
    range.setStart(text, text.data.indexOf("x"));
    range.setEnd(text, text.data.indexOf("x") + 1);
    return range;
};

const LONG = "word ".repeat(20000);
const topOf = (range: Range) => range.getBoundingClientRect().top;

describe("scrollToRange", () => {
    test("shows a match deep in one long block", () => {
        const range = rangeIn(`<p id="t">${LONG} x ${LONG}</p>`);
        expect(isInView(range)).toBe(false);
        scrollToRange(range, { block: "nearest" });
        expect(isInView(range)).toBe(true);
    });

    test("block: start, center, end and nearest like scrollIntoView", () => {
        const range = rangeIn(
            `<div style="height:3000px"></div><p id="t">x</p><div style="height:3000px"></div>`,
        );
        const { height } = range.getBoundingClientRect();
        const view = document.documentElement.clientHeight;

        scrollToRange(range, { block: "start" });
        expect(topOf(range)).toBeCloseTo(0, 0);
        scrollToRange(range, { block: "end" });
        expect(topOf(range)).toBeCloseTo(view - height, 0);
        scrollToRange(range, { block: "center" });
        expect(topOf(range)).toBeCloseTo((view - height) / 2, 0);

        // Visible already: "nearest" leaves the page where it is
        const before = window.scrollY;
        scrollToRange(range, { block: "nearest" });
        expect(window.scrollY).toBe(before);

        window.scrollTo(0, 0);
        scrollToRange(range, { block: "nearest" });
        expect(topOf(range)).toBeCloseTo(view - height, 0);
        window.scrollTo(0, 6000);
        scrollToRange(range, { block: "nearest" });
        expect(topOf(range)).toBeCloseTo(0, 0);
    });

    test("scrolls the boxes around it and the page", () => {
        const range = rangeIn(
            `<div style="height:3000px"></div>
            <div id="outer" style="height:200px;overflow:auto">
                <div style="height:900px"></div>
                <div id="inner" style="height:100px;width:200px;overflow:auto;white-space:nowrap">
                    <div style="height:500px"></div>
                    <p id="t">${"word ".repeat(100)} x</p>
                </div>
            </div>`,
        );
        scrollToRange(range, { block: "nearest" });
        expect(isInView(range)).toBe(true);
        expect(document.querySelector("#inner")!.scrollLeft).toBeGreaterThan(0);
    });

    test("keeps the scroll-padding of the page", () => {
        document.documentElement.style.scrollPaddingTop = "80px";
        const range = rangeIn(
            `<div style="height:3000px"></div><p id="t">x</p><div style="height:3000px"></div>`,
        );
        scrollToRange(range, { block: "start" });
        expect(topOf(range)).toBeCloseTo(80, 0);
    });

    test("doesn't scroll the page for a match in a fixed panel", () => {
        const range = rangeIn(
            `<div style="height:5000px"></div>
            <div id="panel" style="position:fixed;top:0;height:100px;overflow:auto">
                <div style="height:900px"></div><p id="t">x</p>
            </div>`,
        );
        scrollToRange(range, { block: "center" });
        expect(window.scrollY).toBe(0);
        expect(isInView(range)).toBe(true);
    });

    test("smooth scrolling of a box and the page ends at the match", async () => {
        const range = rangeIn(
            `<div style="height:1500px"></div>
            <div style="height:200px;overflow:auto">
                <div style="height:900px"></div><p id="t">x</p>
            </div><div style="height:1500px"></div>`,
        );
        scrollToRange(range, { block: "center", behavior: "smooth" });
        await expect.poll(() => isInView(range), { timeout: 4000 }).toBe(true);
    });

    test.each(["hidden", "auto"])(
        "scrolls the body when it is the scrolling element (html: %s)",
        overflow => {
            document.documentElement.style.cssText = `height:100%;overflow:${overflow}`;
            document.body.style.cssText = "height:100%;overflow:auto;margin:0";
            try {
                const range = rangeIn(
                    `<div style="height:3000px"></div><p id="t">x</p><div style="height:3000px"></div>`,
                );
                scrollToRange(range, { block: "nearest" });
                expect(document.body.scrollTop).toBeGreaterThan(0);
                expect(isInView(range)).toBe(true);
            } finally {
                document.body.removeAttribute("style");
            }
        },
    );
});
