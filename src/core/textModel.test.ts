import { afterEach, describe, expect, test } from "vitest";

import { MatchAcrossElements } from "../types";
import { buildTextModel } from "./textModel";

const containers: HTMLElement[] = [];

const setup = (html: string) => {
    const root = document.createElement("div");
    root.innerHTML = html;
    document.body.appendChild(root);
    containers.push(root);
    return root;
};

const texts = (
    html: string,
    mode: MatchAcrossElements,
    ignoreSelector = "[data-hlsearch-ignore]",
) => buildTextModel(setup(html), { mode, ignoreSelector }).map(c => c.text);

afterEach(() => {
    containers.splice(0).forEach(c => c.remove());
});

describe("buildTextModel", () => {
    test("always joins everything", () => {
        expect(
            texts("<div>Agents<label>View Agents</label></div>", "always"),
        ).toEqual(["AgentsView Agents"]);
        expect(texts("<div>Agents</div><div>View</div>", "always")).toEqual([
            "AgentsView",
        ]);
    });

    test("inline joins inline elements", () => {
        expect(texts("<p>Hello <b>World</b></p>", "inline")).toEqual([
            "Hello World",
        ]);
    });

    test("inline breaks at blocks and br", () => {
        expect(texts("<div>Agents</div><div>View</div>", "inline")).toEqual([
            "Agents",
            "View",
        ]);
        expect(texts("Hello<br>World", "inline")).toEqual(["Hello", "World"]);
    });

    test("inline treats display:none as a boundary", () => {
        expect(
            texts(
                '<span>a</span><span style="display:none">b</span><span>c</span>',
                "inline",
            ),
        ).toEqual(["a", "b", "c"]);
    });

    test("inline-block and contents count as inline", () => {
        expect(
            texts(
                '<span style="display:inline-block">a</span><span style="display:contents">b</span>',
                "inline",
            ),
        ).toEqual(["ab"]);
    });

    test("never splits every text node", () => {
        expect(texts("<p>Hello <b>World</b></p>", "never")).toEqual([
            "Hello ",
            "World",
        ]);
    });

    test("skips ignored subtrees", () => {
        expect(
            texts("<p>a<span data-hlsearch-ignore>X</span>b</p>", "inline"),
        ).toEqual(["ab"]);
    });

    test("ignored block elements still break chunks", () => {
        expect(
            texts("<div>a<div data-hlsearch-ignore>X</div>b</div>", "inline"),
        ).toEqual(["a", "b"]);
    });

    test("skips nested wrappers", () => {
        for (const mode of ["always", "inline", "never"] as const) {
            const chunks = texts(
                "<p>a<span data-hlsearch-wrapper>X</span>b</p>",
                mode,
            );
            expect(chunks.join("|")).not.toContain("X");
        }
    });

    test("skips script, style, template content", () => {
        expect(
            texts(
                "<p>a<script>var s = 1;</script><style>.x{}</style><template>T</template>b</p>",
                "always",
            ),
        ).toEqual(["ab"]);
    });

    test("segments map offsets to nodes", () => {
        const root = setup("<p>Hello <b>World</b></p>");
        const [chunk] = buildTextModel(root, {
            mode: "inline",
            ignoreSelector: "[data-hlsearch-ignore]",
        });
        const worldNode = root.querySelector("b")!.firstChild;
        expect(chunk.segments).toHaveLength(2);
        expect(chunk.segments[1]).toEqual({
            node: worldNode,
            start: 6,
            end: 11,
        });
    });

    test("an empty ignoreSelector ignores nothing", () => {
        expect(
            texts("<p>a<span data-hlsearch-ignore>X</span>b</p>", "inline", ""),
        ).toEqual(["aXb"]);
    });
});
