const n=`import React, { memo, useRef } from "react";

import { useHighlightSearch } from "../../hooks/useHighlightSearch";
import { Match } from "../../types";

const isOnScreen = ({ range }: Match) => {
    const { top, bottom, height } = range.getBoundingClientRect();
    return height > 0 && top >= 0 && bottom <= window.innerHeight;
};

// Search input with a counter and ↑/↓ buttons. Must be rendered inside a
// HighlightSearchProvider with scrollToActive={false}: this example goes to
// a match only when the user asks for it, never while they type.
const SearchBar = ({
    value,
    onChange,
    onGoToMatch,
    label = "Search text",
}: {
    value: string;
    onChange: (value: string) => void;
    // Open the section or tab of the match here
    onGoToMatch?: (match: Match) => void;
    label?: string;
}) => {
    const { total, matches, current, goTo } = useHighlightSearch();
    const lastShown = useRef<Match>();

    const move = (step: 1 | -1) => {
        if (!total) {
            return;
        }
        // The first press after a search goes to the current match, if it
        // is hidden or scrolled away
        const active = matches[current];
        const index =
            isOnScreen(active) || lastShown.current === active
                ? (current + step + total) % total
                : current;
        const match = matches[index];
        lastShown.current = match;

        goTo(index);
        onGoToMatch?.(match);
        // Wait until the section or tab is open
        requestAnimationFrame(() =>
            // No spans with renderer="highlight"
            (
                match.spans[0] ?? match.range.startContainer.parentElement
            )?.scrollIntoView({ block: "nearest" }),
        );
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "ArrowDown" || (e.key === "Enter" && !e.shiftKey)) {
            e.preventDefault();
            move(1);
        } else if (e.key === "ArrowUp" || (e.key === "Enter" && e.shiftKey)) {
            e.preventDefault();
            move(-1);
        }
    };

    return (
        <div className="search-bar">
            <input
                value={value}
                className="search-input"
                aria-label={label}
                placeholder="Search..."
                onChange={e => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
            />
            <span className="match-position" aria-live="polite">
                {total ? \`\${current + 1} of \${total}\` : "0 of 0"}
            </span>
            <button
                type="button"
                disabled={!total}
                onClick={() => move(-1)}
                aria-label="Previous match"
            >
                ↑
            </button>
            <button
                type="button"
                disabled={!total}
                onClick={() => move(1)}
                aria-label="Next match"
            >
                ↓
            </button>
        </div>
    );
};

export default memo(SearchBar);
`;export{n as s};
