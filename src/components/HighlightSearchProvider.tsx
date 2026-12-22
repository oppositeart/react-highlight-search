import React, {
    forwardRef,
    useCallback,
    useEffect,
    useImperativeHandle,
    useMemo,
    useRef,
    useState,
} from "react";

import { splitClassNames } from "../core/classNames";
import {
    ACTIVE_PRIORITY,
    createHighlightLayer,
    HighlightLayer,
    paintedOf,
    supportsHighlightApi,
} from "../core/highlightApi";
import { scrollToRange } from "../core/scrollToRange";
import {
    setSpanStyle,
    toCssText,
    warnNoInlineStyles,
} from "../core/spanStyles";
import { isInView } from "../core/isInView";
import { fromKey, normalizeTerms, toKey } from "../core/terms";
import { warn } from "../core/warn";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import {
    HighlightSearchProviderHandle,
    Match,
    SearchResult,
    SearchSettings,
    SearchStringType,
    Step,
    StepOptions,
} from "../types";
import {
    GroupEntry,
    NavigationContext,
    NavigationValue,
    RegistryContext,
    RegistryContextValue,
    SearchReason,
} from "./context";
import { GroupResult, toMatches, toSearchResult } from "./results";
import {
    DEFAULT_SETTINGS,
    hasStyle,
    isOwnName,
    pickSettings,
} from "./settings";

export type HighlightSearchProviderProps = Omit<
    SearchSettings,
    "searchString"
> & {
    searchString: SearchStringType;
    activeClassName?: string;
    activeStyle?: React.CSSProperties;
    scrollToActive?: boolean | ScrollIntoViewOptions;
    scrollOnSearch?: boolean;
    onMatchData?: (data: SearchResult) => void;
    onActiveChange?: (match: Match | null) => void;
    children?: React.ReactNode;
};

const DEFAULT_ACTIVE_CLASS_NAME = "hlsearch-span-el--active";
const DEFAULT_SCROLL_OPTIONS: ScrollIntoViewOptions = { block: "nearest" };

const EMPTY_RESULT: SearchResult = {
    total: 0,
    matches: [],
    byGroup: {},
    current: -1,
};

const byDocumentPosition = (a: GroupEntry, b: GroupEntry) =>
    a.element!.compareDocumentPosition(b.element!) &
    Node.DOCUMENT_POSITION_FOLLOWING
        ? -1
        : 1;

// Where a match starts, without creating a Range
const startOf = ({ spans }: Match): [Node, number] => {
    if (spans.length) {
        return [spans[0], 0];
    }
    const { startContainer, startOffset } = paintedOf(spans)!.position;
    return [startContainer, startOffset];
};

// Match objects are built anew for every result, but a match keeps its own
// spans array until its group searches again, with any renderer
const isSameMatch = (a: Match, b: Match) => a.spans === b.spans;

const byStart = (a: Match, b: Match) => {
    const [nodeA, offsetA] = startOf(a);
    const [nodeB, offsetB] = startOf(b);

    if (nodeA === nodeB) {
        return offsetA - offsetB;
    }
    return nodeA.compareDocumentPosition(nodeB) &
        Node.DOCUMENT_POSITION_FOLLOWING
        ? -1
        : 1;
};

const HighlightSearchProvider = forwardRef<
    HighlightSearchProviderHandle,
    HighlightSearchProviderProps
>(function HighlightSearchProvider(props, ref) {
    const {
        activeClassName = DEFAULT_ACTIVE_CLASS_NAME,
        activeStyle,
        scrollToActive = DEFAULT_SCROLL_OPTIONS,
        scrollOnSearch = false,
        onMatchData,
        onActiveChange,
        children,
        ...searchProps
    } = props;

    // Debounce the terms here, where they are set; wrappers get them applied
    const own = pickSettings({
        ...searchProps,
        // Inline styles and the app's classes need elements
        renderer:
            searchProps.renderer ??
            (hasStyle(activeStyle) ||
            isOwnName(activeClassName, DEFAULT_ACTIVE_CLASS_NAME)
                ? "span"
                : undefined),
    });
    const termsKey = toKey(own.searchString ?? "");
    const appliedTermsKey = useDebouncedValue(
        termsKey,
        own.debounceMs ?? DEFAULT_SETTINGS.debounceMs,
        normalizeTerms(
            own.searchString,
            own.searchMinLength ?? DEFAULT_SETTINGS.searchMinLength,
        ).length === 0,
    );
    const settingsKey = toKey({
        ...own,
        searchString: fromKey(appliedTermsKey),
    });
    const settings = useMemo<SearchSettings>(
        () => fromKey(settingsKey),
        [settingsKey],
    );

    const latest = useRef({
        onMatchData,
        onActiveChange,
        activeClassName,
        activeStyle,
        scrollToActive,
        scrollOnSearch,
    });
    latest.current = {
        onMatchData,
        onActiveChange,
        activeClassName,
        activeStyle,
        scrollToActive,
        scrollOnSearch,
    };

    const entriesRef = useRef(new Set<GroupEntry>());
    const resultsRef = useRef(new Map<GroupEntry, GroupResult>());
    const reportedRef = useRef(new Set<GroupEntry>());
    const termsChangedRef = useRef(false);
    const dirtyRef = useRef(false);
    const scheduledRef = useRef(false);
    const mountedRef = useRef(true);

    const [state, setState] = useState(EMPTY_RESULT);
    const stateRef = useRef(state);
    const activeRef = useRef<Match | null>(null);
    // The scroll that waits for the next frame, a newer one replaces it
    const scrollRef = useRef<object | null>(null);
    // Whether the user has moved to a match since the last search
    const movedRef = useRef(false);
    // Active match of the "highlight" renderer, which has no spans
    const activeLayerRef = useRef<HighlightLayer>();
    const activeSpansRef = useRef<{
        spans: HTMLSpanElement[];
        // Only the classes activeClassName added: a class that is also in
        // spanClassName stays when the match stops being active
        added: string[];
    }>({ spans: [], added: [] });

    // Marks the active match and reports it
    const activate = useCallback((match: Match | null, changed: boolean) => {
        const names = splitClassNames(latest.current.activeClassName);
        const spans = match?.spans || [];
        const previous = activeSpansRef.current;

        previous.spans.forEach(span =>
            span.classList.remove(...previous.added),
        );
        const added = names.filter(name => !spans[0]?.classList.contains(name));
        spans.forEach(span => span.classList.add(...added));
        activeSpansRef.current = { spans, added };

        const cssText = toCssText(latest.current.activeStyle);
        setSpanStyle(previous.spans, "active", "");
        setSpanStyle(spans, "active", cssText);

        activeLayerRef.current?.clear();
        if (match && !match.spans.length && supportsHighlightApi()) {
            activeLayerRef.current =
                activeLayerRef.current || createHighlightLayer();
            const layer = activeLayerRef.current;
            if (cssText) {
                warnNoInlineStyles();
            }
            // Like with classes: a name every match has stays as it is
            const base = paintedOf(match.spans)?.names || [];
            names
                .filter(name => !base.includes(name))
                .forEach(name =>
                    layer.set(name, [match.range], ACTIVE_PRIORITY),
                );
        }
        activeRef.current = match;

        if (changed) {
            latest.current.onActiveChange?.(match);
        }
    }, []);

    // Called by next(), prev() and goTo(). A new search scrolls only with
    // scrollOnSearch, so by default the page stays where it is while the
    // user types
    const scrollToActiveMatch = useCallback(() => {
        const { scrollToActive: scroll } = latest.current;

        if (scroll === false) {
            return;
        }

        const request = {};
        scrollRef.current = request;

        // After the app had a chance to render what onActiveChange changed.
        // When that changed the text of the section too, it was searched
        // again and the active match is a new object, so it's read here
        requestAnimationFrame(() => {
            const match = activeRef.current;

            if (
                !mountedRef.current ||
                scrollRef.current !== request ||
                // Hidden
                !match?.range.getClientRects().length
            ) {
                return;
            }
            const options = scroll === true ? DEFAULT_SCROLL_OPTIONS : scroll;

            if (match.spans.length) {
                match.spans[0].scrollIntoView(options);
            } else {
                scrollToRange(match.range, options);
            }
        });
    }, []);

    // A new activeStyle is set on the current active match
    const activeStyleKey = toKey(activeStyle);
    useEffect(() => {
        setSpanStyle(
            activeSpansRef.current.spans,
            "active",
            toCssText(latest.current.activeStyle),
        );
    }, [activeStyleKey]);

    const commit = useCallback((next: SearchResult) => {
        stateRef.current = next;
        setState(next);
    }, []);

    // Merges the results of all groups and reports them once per batch
    const flush = useCallback(() => {
        scheduledRef.current = false;

        if (!mountedRef.current || !dirtyRef.current) {
            return;
        }

        const reported = Array.from(reportedRef.current);
        const termsChanged = termsChangedRef.current;
        reportedRef.current.clear();
        termsChangedRef.current = false;
        dirtyRef.current = false;

        const groups = Array.from(entriesRef.current)
            .filter(entry => entry.element)
            .sort(byDocumentPosition)
            .map(
                entry =>
                    resultsRef.current.get(entry) || {
                        groupId: entry.groupId,
                        highlighted: [],
                    },
            );

        const merged = toSearchResult(groups, -1);
        merged.matches.sort(byStart);

        // New terms start at the first match. Otherwise the active match
        // keeps its place: the same match if it still exists (its group did
        // not rerun), else the same index, clamped
        const previous = stateRef.current;
        const previousActive = activeRef.current;
        const kept = previousActive
            ? merged.matches.findIndex(m => isSameMatch(m, previousActive))
            : -1;

        if (!merged.total) {
            merged.current = -1;
        } else if (termsChanged || previous.current < 0) {
            merged.current = 0;
            movedRef.current = false;
        } else if (kept >= 0) {
            merged.current = kept;
        } else {
            merged.current = Math.min(previous.current, merged.total - 1);
        }

        const active = merged.matches[merged.current] || null;
        const changed =
            (termsChanged && !!active) ||
            (active
                ? kept < 0 &&
                  !(
                      previousActive &&
                      previousActive.groupId === active.groupId &&
                      previous.current === merged.current
                  )
                : !!previousActive);

        commit(merged);
        activate(active, changed);

        if (termsChanged) {
            // Not to a match of the previous search
            scrollRef.current = null;
            if (active && latest.current.scrollOnSearch) {
                scrollToActiveMatch();
            }
        }

        reported.forEach(entry => {
            const group = resultsRef.current.get(entry);
            if (group && entriesRef.current.has(entry)) {
                const matches = toMatches(group);
                const index = active
                    ? matches.findIndex(m => isSameMatch(m, active))
                    : -1;
                entry.notify(toSearchResult([group], index));
            }
        });

        latest.current.onMatchData?.(merged);
    }, [activate, commit, scrollToActiveMatch]);

    const schedule = useCallback(() => {
        dirtyRef.current = true;
        if (!scheduledRef.current) {
            scheduledRef.current = true;
            Promise.resolve().then(flush);
        }
    }, [flush]);

    const register = useCallback(
        (entry: GroupEntry) => {
            entriesRef.current.forEach(other => {
                // As text: byGroup has the same key for 1 and "1"
                if (String(other.groupId) === String(entry.groupId)) {
                    warn(
                        `duplicate groupId "${entry.groupId}" in one HighlightSearchProvider`,
                    );
                }
            });
            entriesRef.current.add(entry);

            return () => {
                entriesRef.current.delete(entry);
                resultsRef.current.delete(entry);
                reportedRef.current.delete(entry);
                schedule();
            };
        },
        [schedule],
    );

    const report = useCallback(
        (entry: GroupEntry, result: GroupResult, reason: SearchReason) => {
            if (!entriesRef.current.has(entry)) {
                return;
            }
            resultsRef.current.set(entry, result);
            reportedRef.current.add(entry);
            if (reason === "terms") {
                termsChangedRef.current = true;
            }
            schedule();
        },
        [schedule],
    );

    const goTo = useCallback(
        (index: number) => {
            const current = stateRef.current;

            if (
                !Number.isInteger(index) ||
                index < 0 ||
                index >= current.total
            ) {
                return;
            }

            const match = current.matches[index];
            movedRef.current = true;

            // The active match can be scrolled away, so scroll to it as well
            if (index !== current.current) {
                commit({ ...current, current: index });
                activate(match, true);
            }
            scrollToActiveMatch();
        },
        [activate, commit, scrollToActiveMatch],
    );

    const step = useCallback(
        (delta: number, options?: Parameters<Step>[0]) => {
            const { total, current, matches } = stateRef.current;

            if (!total) {
                return;
            }

            // The first match of a new search may be out of sight: off the
            // screen or in a closed section. The first step goes there
            // instead of skipping it
            const { range } = matches[current];
            // An event has no startAtFirst: onClick={next}
            const startAtFirst = (options as StepOptions)?.startAtFirst;

            if (
                !movedRef.current &&
                startAtFirst !== false &&
                !isInView(range)
            ) {
                goTo(current);

                // goTo() doesn't report a match that is already active, but
                // when scrolling can't show it, the app has to
                if (
                    latest.current.scrollToActive === false ||
                    !range.getClientRects().length
                ) {
                    latest.current.onActiveChange?.(matches[current]);
                }
                return;
            }
            goTo((current + delta + total) % total);
        },
        [goTo],
    );

    const next = useCallback<Step>(options => step(1, options), [step]);
    const prev = useCallback<Step>(options => step(-1, options), [step]);

    // Reruns every group, e.g. after a change the MutationObserver can't see
    const refresh = useCallback(() => {
        entriesRef.current.forEach(entry => {
            resultsRef.current.set(entry, entry.runSearch());
            reportedRef.current.add(entry);
        });
        dirtyRef.current = true;
        flush();
    }, [flush]);

    // Set on every mount: StrictMode (React 18+) mounts, unmounts and
    // mounts again in development
    useEffect(() => {
        mountedRef.current = true;
        return () => {
            mountedRef.current = false;
            activeLayerRef.current?.clear();
        };
    }, []);

    useImperativeHandle(ref, () => ({ next, prev, goTo, refresh }), [
        next,
        prev,
        goTo,
        refresh,
    ]);

    const registry = useMemo<RegistryContextValue>(
        () => ({ settings, register, report }),
        [settings, register, report],
    );

    const navigation = useMemo<NavigationValue>(
        () => ({ ...state, next, prev, goTo, refresh }),
        [state, next, prev, goTo, refresh],
    );

    return (
        <RegistryContext.Provider value={registry}>
            <NavigationContext.Provider value={navigation}>
                {children}
            </NavigationContext.Provider>
        </RegistryContext.Provider>
    );
});

export default HighlightSearchProvider;
