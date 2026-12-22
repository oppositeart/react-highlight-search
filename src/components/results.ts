import { Highlighted } from "../core/highlight";
import { GroupId, Match, SearchResult } from "../types";

export type GroupResult = { groupId: GroupId; highlighted: Highlighted[] };

// range stays a getter: it is created only when it's read
export const toMatches = ({ groupId, highlighted }: GroupResult): Match[] =>
    highlighted.map(item => ({
        groupId,
        term: item.term,
        termIndex: item.termIndex,
        text: item.text,
        spans: item.spans,
        get range() {
            return item.range;
        },
    }));

// Groups must already be in document order
export const toSearchResult = (
    groups: GroupResult[],
    current: number,
): SearchResult => {
    const byGroup: Record<GroupId, number> = {};
    const matches: Match[] = [];

    groups.forEach(group => {
        byGroup[group.groupId] =
            (byGroup[group.groupId] || 0) + group.highlighted.length;
        // Not push(...): that overflows the call stack with 100,000+ matches
        toMatches(group).forEach(match => matches.push(match));
    });

    return { total: matches.length, matches, byGroup, current };
};
