import { createContext } from "react";

import { GroupId, SearchResult, SearchSettings, Step } from "../types";
import { GroupResult } from "./results";

// Why a group searched: the first search after mount, a change of what it
// searches for, or a rerun for the same terms: the content or the look of the
// highlights changed, or refresh() was called
export type SearchReason = "mount" | "terms" | "rerun";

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
    next: Step;
    prev: Step;
    goTo(index: number): void;
    refresh(): void;
};

export const RegistryContext = createContext<RegistryContextValue | null>(null);

export const NavigationContext = createContext<NavigationValue | null>(null);
