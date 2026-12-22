import type { CSSProperties } from "react";

import { warn } from "./warn";

// Inline styles of the highlight spans. The spans are not rendered by React,
// so its style objects are turned into CSS text here.

// The active style comes after the base one, so it wins
type StyleLayers = { base: string; active: string };

const layersOf = new WeakMap<HTMLElement, StyleLayers>();

export const toCssText = (style: CSSProperties | undefined): string => {
    const target = document.createElement("span").style;

    Object.entries(style || {}).forEach(([name, value]) => {
        if (value === null || value === undefined || value === "") {
            return;
        }
        if (name.startsWith("--")) {
            target.setProperty(name, String(value));
            return;
        }

        const properties = target as unknown as Record<string, string>;
        properties[name] = "";
        properties[name] = String(value);
        // Like in React, a number is a length in px where the property
        // doesn't take plain numbers (padding: 4, but fontWeight: 700)
        if (typeof value === "number" && !properties[name]) {
            properties[name] = `${value}px`;
        }
    });

    return target.cssText;
};

export const setSpanStyle = (
    spans: HTMLElement[],
    layer: keyof StyleLayers,
    cssText: string,
) => {
    spans.forEach(span => {
        const layers = layersOf.get(span) || { base: "", active: "" };

        if (layers[layer] === cssText) {
            return;
        }

        const next = { ...layers, [layer]: cssText };
        layersOf.set(span, next);
        span.style.cssText = `${next.base} ${next.active}`;
        if (!span.style.cssText) {
            span.removeAttribute("style");
        }
    });
};

let warned = false;

// renderer="highlight" has no elements to style; says so once
export const warnNoInlineStyles = () => {
    if (!warned) {
        warned = true;
        warn(
            'spanStyle and activeStyle have no effect with renderer="highlight", use ::highlight() in CSS',
        );
    }
};
