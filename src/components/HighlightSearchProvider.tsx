import React, {
    forwardRef,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import { normalizeTerms } from "../core/findMatches";
import { useDebouncedValue } from "../hooks";
import {
    HighlightSearchProviderHandle,
    Match,
    SearchResult,
    SearchSettings,
    SearchStringType,
} from "../types";
import {
    GroupEntry,
    RegistryContext,
    RegistryContextValue,
    SearchReason,
} from "./context";
import { GroupResult, toSearchResult } from "./results";
import { DEFAULT_SETTINGS, pickSettings } from "./settings";

export type HighlightSearchProviderProps = Omit<
    SearchSettings,
    "searchString"
> & {
    searchString: SearchStringType;
    activeClassName?: string;
    scrollToActive?: boolean | ScrollIntoViewOptions;
    onMatchData?: (data: SearchResult) => void;
    onActiveChange?: (match: Match | null) => void;
    children?: React.ReactNode;
};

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

const byRangeStart = (a: Match, b: Match) =>
    a.range.compareBoundaryPoints(Range.START_TO_START, b.range);

const HighlightSearchProvider = forwardRef<
    HighlightSearchProviderHandle,
    HighlightSearchProviderProps
>(function HighlightSearchProvider(props, ref) {
    const {
        activeClassName,
        scrollToActive,
        onMatchData,
        onActiveChange,
        children,
        ...searchProps
    } = props;

    // Debounce the terms here, where they are set; wrappers get them applied
    const own = pickSettings(searchProps);
    const termsKey = JSON.stringify(own.searchString ?? "");
    const appliedTermsKey = useDebouncedValue(
        termsKey,
        own.debounceMs ?? DEFAULT_SETTINGS.debounceMs,
        normalizeTerms(
            own.searchString,
            own.searchMinLength ?? DEFAULT_SETTINGS.searchMinLength,
        ).length === 0,
    );
    const settingsKey = JSON.stringify({
        ...own,
        searchString: JSON.parse(appliedTermsKey),
    });
    const settings = useMemo<SearchSettings>(
        () => JSON.parse(settingsKey),
        [settingsKey],
    );

    const latest = useRef({ onMatchData });
    latest.current = { onMatchData };

    const entriesRef = useRef(new Set<GroupEntry>());
    const resultsRef = useRef(new Map<GroupEntry, GroupResult>());
    const reportedRef = useRef(new Set<GroupEntry>());
    const reasonsRef = useRef(new Set<SearchReason>());
    const scheduledRef = useRef(false);
    const mountedRef = useRef(true);

    const [state, setState] = useState(EMPTY_RESULT);
    const stateRef = useRef(state);

    // Merges the results of all groups and reports them once per batch
    const flush = useCallback(() => {
        scheduledRef.current = false;

        if (!mountedRef.current) {
            return;
        }

        const reported = Array.from(reportedRef.current);
        reportedRef.current.clear();
        reasonsRef.current.clear();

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
        merged.matches.sort(byRangeStart);
        merged.current = merged.total ? 0 : -1;

        stateRef.current = merged;
        setState(merged);

        reported.forEach(entry => {
            const group = resultsRef.current.get(entry);
            if (group && entriesRef.current.has(entry)) {
                entry.notify(toSearchResult([group], -1));
            }
        });

        latest.current.onMatchData?.(merged);
    }, []);

    const schedule = useCallback(() => {
        if (!scheduledRef.current) {
            scheduledRef.current = true;
            Promise.resolve().then(flush);
        }
    }, [flush]);

    const register = useCallback(
        (entry: GroupEntry) => {
            entriesRef.current.forEach(other => {
                if (other.groupId === entry.groupId) {
                    console.warn(
                        `react-highlight-search: duplicate groupId "${entry.groupId}" in one HighlightSearchProvider`,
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
            reasonsRef.current.add(reason);
            schedule();
        },
        [schedule],
    );

    useEffect(
        () => () => {
            mountedRef.current = false;
        },
        [],
    );

    const registry = useMemo<RegistryContextValue>(
        () => ({ settings, register, report }),
        [settings, register, report],
    );

    // Navigation and the ref come with the next part
    void ref;
    void activeClassName;
    void scrollToActive;
    void onActiveChange;

    return (
        <RegistryContext.Provider value={registry}>
            {children}
        </RegistryContext.Provider>
    );
});

export default HighlightSearchProvider;
