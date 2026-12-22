// Whether the overflow of an element belongs to the window. True for <html>,
// and for <body> unless <html> has its own overflow: then the body is a
// scrolling box like any other (html, body { height: 100%; overflow: auto })
export const isViewport = (element: Element): boolean => {
    const { body, documentElement: root } = element.ownerDocument;

    if (element !== body) {
        return element === root;
    }

    const { overflowX, overflowY } = getComputedStyle(root);

    return overflowX === "visible" && overflowY === "visible";
};
