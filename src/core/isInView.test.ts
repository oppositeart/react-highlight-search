import { afterEach, describe, expect, test } from "vitest";

import { isInView } from "./isInView";

afterEach(() => {
    document.body.innerHTML = "";
    window.scrollTo(0, 0);
});

const rangeIn = (html: string) => {
    document.body.innerHTML = html;
    const range = document.createRange();
    range.selectNodeContents(document.querySelector("#t")!);
    return range;
};

describe("isInView", () => {
    test("in the window", () => {
        expect(isInView(rangeIn("<p id='t'>text</p>"))).toBe(true);
    });

    test("below and above the window", () => {
        const range = rangeIn(
            "<div style='height:5000px'></div><p id='t'>text</p><div style='height:5000px'></div>",
        );
        expect(isInView(range)).toBe(false);
        window.scrollTo(0, 5000);
        expect(isInView(range)).toBe(true);
        window.scrollTo(0, 9000);
        expect(isInView(range)).toBe(false);
    });

    test("scrolled out of a box that is in the window", () => {
        const range = rangeIn(
            "<div id='box' style='height:50px;overflow:auto'><div style='height:200px'></div><p id='t'>text</p></div>",
        );
        expect(isInView(range)).toBe(false);
        document.querySelector("#box")!.scrollTop = 500;
        expect(isInView(range)).toBe(true);
    });

    test("overflow of the body belongs to the window", () => {
        const range = rangeIn(
            "<div style='height:100px'></div><p id='t'>text</p>",
        );
        document.body.style.cssText = "height:50px;overflow:auto";
        expect(isInView(range)).toBe(true);
        document.body.style.cssText = "";
    });

    test("an element that is not rendered", () => {
        expect(isInView(rangeIn("<p id='t' hidden>text</p>"))).toBe(false);
    });

    test("the body scrolls by itself when <html> has its own overflow", () => {
        const root = document.documentElement;
        root.style.cssText = "height:100%;overflow:hidden";
        document.body.style.cssText =
            "height:100px;min-height:0;overflow:auto;margin:0";
        try {
            const range = rangeIn(
                "<div style='height:150px'></div><p id='t'>text</p>",
            );
            expect(isInView(range)).toBe(false);
            document.body.scrollTop = 200;
            expect(isInView(range)).toBe(true);
        } finally {
            root.removeAttribute("style");
            document.body.removeAttribute("style");
        }
    });
});
