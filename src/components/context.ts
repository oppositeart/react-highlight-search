import { createContext } from "react";

import { GroupId, Match, SearchResult, SearchSettings } from "../types";
import { GroupResult } from "./results";

// Why a group searched: the first search after mount, a change of its terms
// or settings, or a rerun because the content changed / refresh() was called
export type SearchReason = "mount" | "settings" | "content";

// What a wrapper registers with the provider
export type GroupEntry = {
    readonly groupId: GroupId;
    readonly element: HTMLElement | null;
    runSearch(): GroupResult;
    // Results of this group only, once per search of the group
    notify(result: SearchResult): void;
};

// Stable part of the provider, used by wrappers
export type RegistryContextValue = {
    // Search settings set on the provider, terms already debounced
    settings: SearchSettings;
    register(entry: GroupEntry): () => void;
    report(entry: GroupEntry, result: GroupResult, reason: SearchReason): void;
};

export type NavigationValue = SearchResult & {
    activeMatch: Match | null;
    next(): void;
    prev(): void;
    goTo(index: number): void;
    refresh(): void;
};

export const RegistryContext = createContext<RegistryContextValue | null>(null);

export const NavigationContext = createContext<NavigationValue | null>(null);
