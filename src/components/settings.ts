import type { CSSProperties } from "react";

import { SearchSettings } from "../types";

export type ResolvedSettings = Required<SearchSettings>;

export const DEFAULT_SETTINGS: ResolvedSettings = {
    searchString: "",
    ignoreCase: true,
    ignoreAccents: false,
    searchMinLength: 1,
    matchAcrossElements: "inline",
    wordMatch: "anywhere",
    renderer: "highlight",
    debounceMs: 0,
    ignoreSelector: "[data-hlsearch-ignore]",
    spanClassName: "hlsearch-span-el",
    spanStyle: {},
};

export const SETTING_KEYS = Object.keys(
    DEFAULT_SETTINGS,
) as (keyof SearchSettings)[];

// Only the search settings that are set (not undefined) in the given props
export const pickSettings = (props: SearchSettings): SearchSettings => {
    const settings: Record<string, unknown> = {};

    SETTING_KEYS.forEach(key => {
        if (props[key] !== undefined) {
            settings[key] = props[key];
        }
    });

    return settings as SearchSettings;
};

export const hasStyle = (style: CSSProperties | undefined) =>
    Object.values(style || {}).some(
        value => value !== undefined && value !== null && value !== "",
    );

// Later layers override earlier ones, defaults fill the rest
export const resolveSettings = (
    ...layers: SearchSettings[]
): ResolvedSettings => {
    const own: SearchSettings = Object.assign({}, ...layers.map(pickSettings));

    return {
        ...DEFAULT_SETTINGS,
        // Inline styles need elements
        ...(hasStyle(own.spanStyle) && { renderer: "span" }),
        ...own,
    };
};
