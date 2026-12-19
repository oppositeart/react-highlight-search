import { MatchAcrossElements } from "../types";

// Every wrapper sets this attribute on its element; an outer wrapper skips
// the subtree of an inner one, so each match belongs to the innermost group.
export const WRAPPER_ATTRIBUTE = "data-hlsearch-wrapper";

export type TextSegment = { node: Text; start: number; end: number };

// A run of text searched as one string. Matches never cross chunks.
export type TextChunk = { text: string; segments: TextSegment[] };

export type TextModelOptions = {
    mode: MatchAcrossElements;
    ignoreSelector: string;
};

// Content of these elements is never page text
const SKIPPED_TAGS = new Set([
    "SCRIPT",
    "STYLE",
    "TEMPLATE",
    "NOSCRIPT",
    "TEXTAREA",
]);

const isInlineDisplay = (display: string) =>
    display.startsWith("inline") || display === "contents";

const matchesSelector = (element: Element, selector: string) => {
    if (!selector) {
        return false;
    }
    try {
        return element.matches(selector);
    } catch {
        return false;
    }
};

// Is the element skipped together with its subtree
export const isSkippedElement = (element: Element, ignoreSelector: string) =>
    SKIPPED_TAGS.has(element.tagName) ||
    element.hasAttribute(WRAPPER_ATTRIBUTE) ||
    matchesSelector(element, ignoreSelector);

// Walks the root's subtree and splits its text into chunks
// according to the matchAcrossElements mode
export const buildTextModel = (
    root: Element,
    { mode, ignoreSelector }: TextModelOptions,
): TextChunk[] => {
    const chunks: TextChunk[] = [];
    let current: TextChunk | null = null;

    const flush = () => {
        if (current?.text) {
            chunks.push(current);
        }
        current = null;
    };

    const addText = (node: Text) => {
        const text = node.data;

        if (!text) {
            return;
        }

        if (mode === "never") {
            chunks.push({
                text,
                segments: [{ node, start: 0, end: text.length }],
            });
            return;
        }

        const chunk: TextChunk = current || { text: "", segments: [] };
        chunk.segments.push({
            node,
            start: chunk.text.length,
            end: chunk.text.length + text.length,
        });
        chunk.text += text;
        current = chunk;
    };

    // Computed style is read once per element, as each element is visited once
    const isBoundary = (element: Element) =>
        mode === "inline" &&
        (element.tagName === "BR" ||
            !isInlineDisplay(getComputedStyle(element).display));

    const walk = (parent: Node) => {
        parent.childNodes.forEach(child => {
            if (child.nodeType === Node.TEXT_NODE) {
                addText(child as Text);
                return;
            }

            if (child.nodeType !== Node.ELEMENT_NODE) {
                return;
            }

            const element = child as Element;
            const boundary = isBoundary(element);

            if (boundary) {
                flush();
            }
            if (!isSkippedElement(element, ignoreSelector)) {
                walk(element);
            }
            if (boundary) {
                flush();
            }
        });
    };

    walk(root);
    flush();

    return chunks;
};
