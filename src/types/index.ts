export type SearchStringType = string | string[];

export type MatchNodeDataType = {
    index: number;
    node: ChildNode;
    startPos: number;
    endPos: number;
};

export type MatchNodeCombinedDataType = {
    node: ChildNode;
    positionsArr: { startPos: number; endPos: number }[];
};

export type MatchDataControllerType = ({
    index,
    node,
    startPos,
    endPos,
}: MatchNodeDataType) => void;

export type ChangedNodeObjectType = {
    newNodes: ChildNode[];
    oldNode: ChildNode;
    originText: string;
};

export type OnMatchDataPropsType = {
    wrapperIndex: number;
    matchesFound: number;
    // Highlight spans added to the DOM, or null when nothing matched
    spanElements: HTMLSpanElement[] | null;
};

export type OnMatchDataType = (matchData: OnMatchDataPropsType) => void;

// ---- 3.0 public types ----

export type MatchAcrossElements = "always" | "inline" | "never";
export type WordMatch = "anywhere" | "wordStart" | "word";
export type Renderer = "span" | "highlight";
export type GroupId = string | number;

export type SearchSettings = {
    searchString?: SearchStringType;
    ignoreCase?: boolean;
    searchMinLength?: number;
    matchAcrossElements?: MatchAcrossElements;
    wordMatch?: WordMatch;
    renderer?: Renderer;
    debounceMs?: number;
    ignoreSelector?: string;
    spanClassName?: string;
};

export type Match = {
    groupId: GroupId;
    // The search term that matched, as given in searchString
    term: string;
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

export type HighlightSearchProviderHandle = {
    next(): void;
    prev(): void;
    goTo(index: number): void;
    refresh(): void;
};
