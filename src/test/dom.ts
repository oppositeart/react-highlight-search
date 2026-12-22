import { afterEach } from "vitest";

import { MatchAcrossElements } from "../types";
import { buildTextModel } from "../core/textModel";

const containers: HTMLElement[] = [];

afterEach(() => {
    containers.splice(0).forEach(c => c.remove());
});

// Attaches HTML to the document (computed styles need it), removed after each test
export const setupHtml = (html: string) => {
    const root = document.createElement("div");
    root.innerHTML = html;
    document.body.appendChild(root);
    containers.push(root);
    return root;
};

export const chunksOf = (
    html: string,
    mode: MatchAcrossElements = "inline",
) => {
    const root = setupHtml(html);
    return {
        root,
        chunks: buildTextModel(root, {
            mode,
            ignoreSelector: "[data-hlsearch-ignore]",
        }),
    };
};
