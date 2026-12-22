import type { CSSProperties, SyntheticEvent } from "react";

// A string is matched literally, a RegExp with its own flags
export type SearchTerm = string | RegExp;
export type SearchStringType = SearchTerm | SearchTerm[];

export type MatchAcrossElements = "always" | "inline" | "never";
export type WordMatch = "anywhere" | "wordStart" | "word";
export type Renderer = "span" | "highlight";
export type GroupId = string | number;

export type SearchSettings = {
    searchString?: SearchStringType;
    ignoreCase?: boolean;
    ignoreAccents?: boolean;
    searchMinLength?: number;
    matchAcrossElements?: MatchAcrossElements;
    wordMatch?: WordMatch;
    renderer?: Renderer;
    debounceMs?: number;
    ignoreSelector?: string;
    spanClassName?: string;
    spanStyle?: CSSProperties;
};

export type Match = {
    groupId: GroupId;
    // The search term that matched; for a RegExp an equal one,
    // not the same object: use termIndex to tell terms apart
    term: SearchTerm;
    // Its index in searchString after removing duplicates and short terms
    termIndex: number;
    // The matched text
    text: string;
    // Covers the whole match, with any renderer
    range: Range;
    // Renderer "span": one match can be split into several spans; "highlight": []
    spans: HTMLSpanElement[];
};

export type SearchResult = {
    // Number of matches, not spans
    total: number;
    // In document order
    matches: Match[];
    // Matches per group, 0 for registered groups without matches
    byGroup: Record<GroupId, number>;
    // Index in matches, -1 when there are none
    current: number;
};

export type HighlightSearchWrapperHandle = {
    element: HTMLElement | null;
    refresh(): void;
};

export type StepOptions = {
    // What the first step after a search does when the first match can't be
    // seen. Not set: goes to it if it is off the screen. true: also if it is
    // in a closed section, and calls onActiveChange so the app can open it.
    // false: always goes on to the next match
    startAtFirst?: boolean;
};

// Also takes an event, which is ignored, so onClick={next} works
export type Step = (options?: StepOptions | SyntheticEvent | Event) => void;

export type HighlightSearchProviderHandle = {
    next: Step;
    prev: Step;
    goTo(index: number): void;
    refresh(): void;
};
