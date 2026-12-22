// scrollIntoView for a Range: with renderer="highlight" there is no element
// to scroll to, and the block around a match can be longer than the screen.

import { isViewport } from "./viewport";

type Align = ScrollLogicalPosition;

const SCROLLABLE = /auto|scroll|hidden|overlay/;

// How far to scroll so that start..end is placed in viewStart..viewEnd
const distance = (
    align: Align,
    start: number,
    end: number,
    viewStart: number,
    viewEnd: number,
) => {
    switch (align) {
        case "start":
            return start - viewStart;
        case "end":
            return end - viewEnd;
        case "center":
            return (start + end - viewStart - viewEnd) / 2;
        default:
            if (start < viewStart || end - start > viewEnd - viewStart) {
                return start - viewStart;
            }
            return Math.max(end - viewEnd, 0);
    }
};

const clamp = (value: number, min: number, max: number) =>
    Math.min(Math.max(value, min), max);

const px = (value: string) =>
    value.endsWith("px") ? parseFloat(value) || 0 : 0;

export const scrollToRange = (
    range: Range,
    options: ScrollIntoViewOptions,
): void => {
    const rect = range.getClientRects()[0];
    const doc = range.startContainer.ownerDocument;

    if (!rect || !doc) {
        return;
    }

    const { block = "start", inline = "nearest", behavior } = options;
    const root = doc.documentElement;
    let { top, bottom, left, right } = rect;

    // The match moves by as much as the box scrolls. Calculated, because
    // smooth scrolling has only started by the time the next box is scrolled
    const scroll = (
        box: Element,
        view: { top: number; left: number },
        style: CSSStyleDeclaration,
    ) => {
        const viewTop = view.top + px(style.scrollPaddingTop);
        const viewLeft = view.left + px(style.scrollPaddingLeft);
        const viewBottom =
            view.top + box.clientHeight - px(style.scrollPaddingBottom);
        const viewRight =
            view.left + box.clientWidth - px(style.scrollPaddingRight);
        const maxTop = box.scrollHeight - box.clientHeight;
        const maxLeft = box.scrollWidth - box.clientWidth;
        // In right-to-left boxes scrollLeft goes from 0 down
        const minLeft = style.direction === "rtl" ? -maxLeft : 0;

        const y = clamp(
            distance(block, top, bottom, viewTop, viewBottom),
            -box.scrollTop,
            maxTop - box.scrollTop,
        );
        const x = clamp(
            distance(inline, left, right, viewLeft, viewRight),
            minLeft - box.scrollLeft,
            minLeft + maxLeft - box.scrollLeft,
        );

        if (x || y) {
            box.scrollBy({ top: y, left: x, behavior });
            top -= y;
            bottom -= y;
            left -= x;
            right -= x;
        }
    };

    for (
        let el = range.startContainer.parentElement;
        el && !isViewport(el);
        el = el.parentElement
    ) {
        const style = getComputedStyle(el);

        if (
            SCROLLABLE.test(style.overflowY + style.overflowX) &&
            (el.scrollHeight > el.clientHeight ||
                el.scrollWidth > el.clientWidth)
        ) {
            const box = el.getBoundingClientRect();
            scroll(
                el,
                { top: box.top + el.clientTop, left: box.left + el.clientLeft },
                style,
            );
        }
        // The page doesn't move a fixed element
        if (style.position === "fixed") {
            return;
        }
    }

    scroll(
        doc.scrollingElement || root,
        { top: 0, left: 0 },
        getComputedStyle(root),
    );
};
