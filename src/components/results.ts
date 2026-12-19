import { Highlighted } from "../core/highlight";
import { GroupId, Match, SearchResult } from "../types";

export type GroupResult = { groupId: GroupId; highlighted: Highlighted[] };

export const toMatches = ({ groupId, highlighted }: GroupResult): Match[] =>
    highlighted.map(item => ({ groupId, ...item }));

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
        matches.push(...toMatches(group));
    });

    return { total: matches.length, matches, byGroup, current };
};
