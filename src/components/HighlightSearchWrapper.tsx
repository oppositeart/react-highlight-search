import React, {
    forwardRef,
    useCallback,
    useContext,
    useEffect,
    useImperativeHandle,
    useRef,
} from "react";

import { findMatches } from "../core/findMatches";
import { applyHighlight, HighlightResult } from "../core/highlight";
import {
    applyHighlightApi,
    createHighlightLayer,
    HighlightLayer,
    supportsHighlightApi,
} from "../core/highlightApi";
import {
    setSpanStyle,
    toCssText,
    warnNoInlineStyles,
} from "../core/spanStyles";
import { fromKey, normalizeTerms, toKey } from "../core/terms";
import { buildTextModel, WRAPPER_ATTRIBUTE } from "../core/textModel";
import { warn } from "../core/warn";
import { useDebouncedValue } from "../hooks";
import {
    GroupId,
    HighlightSearchWrapperHandle,
    SearchResult,
    SearchSettings,
} from "../types";
import { GroupEntry, RegistryContext, SearchReason } from "./context";
import { GroupResult, toSearchResult } from "./results";
import { resolveSettings, ResolvedSettings } from "./settings";

import "./styles.css";

export type HighlightSearchWrapperProps = SearchSettings & {
    groupId?: GroupId;
    as?: React.ElementType;
    onMatchData?: (data: SearchResult) => void;
    children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, keyof SearchSettings | "children">;

let lastAutoGroupId = 0;

const closest = (element: Element, selector: string) => {
    if (!selector) {
        return null;
    }
    try {
        return element.closest(selector);
    } catch {
        return null;
    }
};

// A mutation is relevant when it happened in this wrapper's own content:
// not inside an ignored subtree and not inside a nested wrapper
const isRelevantRecord = (
    record: MutationRecord,
    root: HTMLElement,
    ignoreSelector: string,
) => {
    const target = record.target;
    const element =
        target.nodeType === Node.ELEMENT_NODE
            ? (target as Element)
            : target.parentElement;

    if (!element || element.closest(`[${WRAPPER_ATTRIBUTE}]`) !== root) {
        return false;
    }

    const ignored = closest(element, ignoreSelector);

    return !ignored || ignored === root || !root.contains(ignored);
};

const HighlightSearchWrapper = forwardRef<
    HighlightSearchWrapperHandle,
    HighlightSearchWrapperProps
>(function HighlightSearchWrapper(props, ref) {
    const {
        searchString,
        ignoreCase,
        ignoreAccents,
        searchMinLength,
        matchAcrossElements,
        wordMatch,
        renderer,
        debounceMs,
        ignoreSelector,
        spanClassName,
        spanStyle,
        groupId,
        as = "div",
        onMatchData,
        children,
        ...rest
    } = props;

    const elementRef = useRef<HTMLElement>(null);
    const registry = useContext(RegistryContext);

    // Text, so it never equals a number set by the app
    const autoGroupId = useRef<string>();
    if (autoGroupId.current === undefined) {
        autoGroupId.current = `auto-${++lastAutoGroupId}`;
    }
    const resolvedGroupId = groupId ?? autoGroupId.current;

    // Inside a provider: provider settings, overridden by the wrapper's own
    const settings = resolveSettings(registry?.settings || {}, {
        searchString,
        ignoreCase,
        ignoreAccents,
        searchMinLength,
        matchAcrossElements,
        wordMatch,
        renderer,
        debounceMs,
        ignoreSelector,
        spanClassName,
        spanStyle,
    });

    // Terms compared by value, so a new array with the same terms
    // on every render doesn't re-run the search.
    // Only own terms are debounced here; inherited ones come debounced.
    const termsKey = toKey(settings.searchString);
    const appliedTermsKey = useDebouncedValue(
        termsKey,
        searchString !== undefined ? settings.debounceMs : 0,
        normalizeTerms(settings.searchString, settings.searchMinLength)
            .length === 0,
    );

    const applied: ResolvedSettings = {
        ...settings,
        searchString: fromKey(appliedTermsKey),
    };
    // What is searched for: a change starts at the first match again
    const termsAndOptionsKey = toKey([
        applied.searchString,
        applied.ignoreCase,
        applied.ignoreAccents,
        applied.searchMinLength,
        applied.matchAcrossElements,
        applied.wordMatch,
        applied.ignoreSelector,
    ]);
    // Everything that needs a new run, also just to show matches differently
    const searchKey = toKey([
        termsAndOptionsKey,
        resolvedGroupId,
        applied.renderer,
        applied.spanClassName,
    ]);

    // Not part of searchKey: a new style is set on the existing spans
    const styleKey = toKey(settings.spanStyle);

    // Latest values for callbacks that outlive a render
    const latest = useRef({
        settings: applied,
        searchKey,
        groupId: resolvedGroupId,
        onMatchData,
        registry,
    });
    latest.current = {
        settings: applied,
        searchKey,
        groupId: resolvedGroupId,
        onMatchData,
        registry,
    };

    const observerRef = useRef<MutationObserver>();
    const highlightRef = useRef<HighlightResult>();
    const layerRef = useRef<HighlightLayer>();
    const pendingRecordsRef = useRef<MutationRecord[]>([]);
    const searchedKeyRef = useRef<string>();

    const restore = useCallback(() => {
        const records = [
            ...pendingRecordsRef.current,
            ...(observerRef.current?.takeRecords() || []),
        ];
        pendingRecordsRef.current = [];

        // Text React has written since highlighting is newer, so keep it
        const changedNodes = new Set<Node>(
            records
                .filter(({ type }) => type === "characterData")
                .map(({ target }) => target),
        );

        highlightRef.current?.restore(changedNodes);
        highlightRef.current = undefined;
    }, []);

    const styledKeyRef = useRef<string>();

    const applySpanStyle = useCallback(() => {
        const { spanStyle: style } = latest.current.settings;
        const cssText = toCssText(style);

        styledKeyRef.current = toKey(style);
        highlightRef.current?.highlighted.forEach(({ spans }) => {
            if (spans.length) {
                setSpanStyle(spans, "base", cssText);
            } else if (cssText) {
                warnNoInlineStyles();
            }
        });
    }, []);

    const runSearch = useCallback((): GroupResult => {
        const { settings: s, searchKey: key, groupId: id } = latest.current;
        const element = elementRef.current;

        searchedKeyRef.current = key;
        restore();

        const terms = normalizeTerms(s.searchString, s.searchMinLength);

        if (!element || !terms.length) {
            return { groupId: id, highlighted: [] };
        }

        const chunks = buildTextModel(element, {
            mode: s.matchAcrossElements,
            ignoreSelector: s.ignoreSelector,
        });
        const matches = findMatches(chunks, terms, {
            ignoreCase: s.ignoreCase,
            ignoreAccents: s.ignoreAccents,
            minLength: s.searchMinLength,
            wordMatch: s.wordMatch,
        });

        if (
            matches.length &&
            s.renderer === "highlight" &&
            supportsHighlightApi(element.ownerDocument)
        ) {
            layerRef.current = layerRef.current || createHighlightLayer();
            highlightRef.current = applyHighlightApi(
                layerRef.current,
                chunks,
                matches,
                s.spanClassName,
            );
        } else if (matches.length) {
            highlightRef.current = applyHighlight(
                chunks,
                matches,
                s.spanClassName,
            );
        }

        applySpanStyle();

        // Ignore DOM changes made by the search itself
        observerRef.current?.takeRecords();

        return {
            groupId: id,
            highlighted: highlightRef.current?.highlighted || [],
        };
    }, [restore, applySpanStyle]);

    // What this wrapper registers with a provider
    const entryRef = useRef<GroupEntry>();
    if (!entryRef.current) {
        entryRef.current = {
            get groupId() {
                return latest.current.groupId;
            },
            get element() {
                return elementRef.current;
            },
            runSearch,
            notify: result => latest.current.onMatchData?.(result),
        };
    }
    const entry = entryRef.current;

    const reportedKeyRef = useRef<string>();

    const searchAndReport = useCallback(
        (reason: SearchReason = "rerun") => {
            const result = runSearch();
            const provider = latest.current.registry;

            if (provider) {
                provider.report(entry, result, reason);
            } else {
                latest.current.onMatchData?.(toSearchResult([result], -1));
            }
        },
        [runSearch, entry],
    );

    // Inside a provider: register before the first search
    const register = registry?.register;
    useEffect(() => register?.(entry), [register, entry]);

    useEffect(() => {
        if (!elementRef.current?.hasAttribute?.(WRAPPER_ATTRIBUTE)) {
            warn(
                "the component in `as` has to pass its ref and all other props to a DOM element, or the search does not work",
            );
        }
    }, []);

    // Re-run the search when the wrapped content changes
    useEffect(() => {
        const element = elementRef.current;

        if (!element || typeof MutationObserver === "undefined") {
            return undefined;
        }

        const observer = new MutationObserver(records => {
            const { settings: s, searchKey: key } = latest.current;

            const relevant = records.some(record =>
                isRelevantRecord(record, element, s.ignoreSelector),
            );
            const active =
                highlightRef.current ||
                normalizeTerms(s.searchString, s.searchMinLength).length;

            if (!relevant || !active) {
                return;
            }

            pendingRecordsRef.current =
                pendingRecordsRef.current.concat(records);

            // Settings changed too: the pending settings effect searches
            if (key !== searchedKeyRef.current) {
                return;
            }

            searchAndReport("rerun");
        });

        observer.observe(element, {
            childList: true,
            characterData: true,
            subtree: true,
        });
        observerRef.current = observer;

        return () => {
            observer.disconnect();
            observerRef.current = undefined;
        };
    }, [searchAndReport]);

    // Search when the terms or the search settings change
    useEffect(() => {
        const previous = reportedKeyRef.current;
        reportedKeyRef.current = termsAndOptionsKey;

        if (previous === undefined) {
            searchAndReport("mount");
        } else {
            searchAndReport(
                previous === termsAndOptionsKey ? "rerun" : "terms",
            );
        }
        // termsAndOptionsKey is a part of searchKey
    }, [searchKey, termsAndOptionsKey, searchAndReport]);

    // After the search effect, which sets the style on new spans itself
    useEffect(() => {
        if (styledKeyRef.current !== styleKey) {
            applySpanStyle();
        }
    }, [styleKey, applySpanStyle]);

    // Remove the highlights on unmount
    useEffect(
        () => () => {
            highlightRef.current?.restore();
            highlightRef.current = undefined;
        },
        [],
    );

    useImperativeHandle(
        ref,
        () => ({
            get element() {
                return elementRef.current;
            },
            refresh: () => searchAndReport("rerun"),
        }),
        [searchAndReport],
    );

    return React.createElement(
        as,
        { ...rest, ref: elementRef, [WRAPPER_ATTRIBUTE]: "" },
        children,
    );
});

export default HighlightSearchWrapper;
