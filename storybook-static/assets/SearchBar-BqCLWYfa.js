const n=`import React, { memo } from "react";

import { useHighlightSearch } from "../../hooks/useHighlightSearch";

// Search input with a counter and ↑/↓ buttons.
// Must be rendered inside a HighlightSearchProvider.
const SearchBar = ({
    value,
    onChange,
    label = "Search text",
}: {
    value: string;
    onChange: (value: string) => void;
    label?: string;
}) => {
    const { total, current, next, prev } = useHighlightSearch();

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "ArrowDown" || (e.key === "Enter" && !e.shiftKey)) {
            e.preventDefault();
            next();
        } else if (e.key === "ArrowUp" || (e.key === "Enter" && e.shiftKey)) {
            e.preventDefault();
            prev();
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
                onClick={prev}
                aria-label="Previous match"
            >
                ↑
            </button>
            <button
                type="button"
                disabled={!total}
                onClick={next}
                aria-label="Next match"
            >
                ↓
            </button>
        </div>
    );
};

export default memo(SearchBar);
`;export{n as s};
