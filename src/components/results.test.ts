import { expect, test } from "vitest";

import { toSearchResult } from "./results";

test("a very large group doesn't overflow the call stack", () => {
    const item = {
        term: "a",
        termIndex: 0,
        text: "a",
        range: document.createRange(),
        spans: [],
    };
    const result = toSearchResult(
        [{ groupId: "g", highlighted: Array(300000).fill(item) }],
        -1,
    );
    expect(result.total).toBe(300000);
    expect(result.byGroup).toEqual({ g: 300000 });
});
