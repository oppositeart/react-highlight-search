// Whether the start of a range can be seen: inside the window and not
// scrolled out of (or cut off by) a box around it. Checks the middle of the
// first line, so a fraction of a pixel at an edge makes no difference.
export const isInView = (range: Range): boolean => {
    const rect = range.getClientRects()[0];

    if (!rect) {
        return false;
    }

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const { startContainer } = range;
    const doc = startContainer.ownerDocument || document;
    const root = doc.documentElement;

    if (x < 0 || y < 0 || x > root.clientWidth || y > root.clientHeight) {
        return false;
    }

    // The overflow of <html> and <body> belongs to the window
    for (
        let el: Element | null =
            startContainer instanceof Element
                ? startContainer
                : startContainer.parentElement;
        el && el !== doc.body && el !== root;
        el = el.parentElement
    ) {
        const { overflowX, overflowY } = getComputedStyle(el);

        const clipsX = overflowX !== "visible";
        const clipsY = overflowY !== "visible";

        if (clipsX || clipsY) {
            const box = el.getBoundingClientRect();

            if (
                (clipsX && (x < box.left || x > box.right)) ||
                (clipsY && (y < box.top || y > box.bottom))
            ) {
                return false;
            }
        }
    }
    return true;
};
