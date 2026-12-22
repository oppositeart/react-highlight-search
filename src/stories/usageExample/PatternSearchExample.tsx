import React, { memo, useState } from "react";

import {
    HighlightSearchProvider,
    HighlightSearchWrapper,
} from "../../components";
import { SearchStringType } from "../../types";

import SearchBar from "./SearchBar";

import "./styles.css";

type Search = {
    text: string;
    isRegExp: boolean;
    ignoreCase: boolean;
    ignoreAccents: boolean;
};

const PRESETS: { label: string; search: Partial<Search> }[] = [
    { label: "cafe", search: { text: "cafe", isRegExp: false } },
    { label: "lodz", search: { text: "lodz", isRegExp: false } },
    {
        label: "dates",
        search: { text: "\\d{4}-\\d{2}-\\d{2}", isRegExp: true },
    },
    { label: "emails", search: { text: "[\\w.]+@[\\w.]+\\w", isRegExp: true } },
    {
        label: "capitalized words",
        search: { text: "\\p{Lu}\\p{L}+", isRegExp: true, ignoreCase: false },
    },
];

// A pattern is invalid while it is being typed, e.g. "(a"
const toSearchString = ({
    text,
    isRegExp,
    ignoreCase,
}: Search): { searchString: SearchStringType; error?: string } => {
    if (!isRegExp) {
        return { searchString: text };
    }
    try {
        return { searchString: new RegExp(text, ignoreCase ? "iu" : "u") };
    } catch (error) {
        return { searchString: "", error: (error as Error).message };
    }
};

const PatternSearchExample = () => {
    const [search, setSearch] = useState<Search>({
        text: "cafe",
        isRegExp: false,
        ignoreCase: true,
        ignoreAccents: true,
    });
    const update = (change: Partial<Search>) =>
        setSearch(current => ({ ...current, ...change }));

    const { searchString, error } = toSearchString(search);

    const checkbox = (
        key: "isRegExp" | "ignoreCase" | "ignoreAccents",
        label: string,
        disabled = false,
    ) => (
        <div>
            <label htmlFor={`pattern-${key}`}>{label}</label>
            <input
                type="checkbox"
                id={`pattern-${key}`}
                checked={search[key]}
                disabled={disabled}
                onChange={e => update({ [key]: e.target.checked })}
            />
        </div>
    );

    return (
        <div className="main-wrapper">
            <h3>RegExp and accents</h3>
            <p>
                Text is matched literally, and <code>ignoreAccents</code> makes{" "}
                <code>cafe</code> find “café”. Switch to RegExp to search for a
                pattern; it uses its own flags.
            </p>
            <HighlightSearchProvider
                searchString={searchString}
                ignoreCase={search.ignoreCase}
                ignoreAccents={search.ignoreAccents}
                scrollToActive={false}
            >
                <div className="controls">
                    <SearchBar
                        value={search.text}
                        onChange={text => update({ text })}
                        label="Text or pattern"
                    />
                    <div className="control-box">
                        <div className="header">Options</div>
                        {checkbox("isRegExp", "RegExp")}
                        {checkbox("ignoreCase", "Ignore case")}
                        {checkbox(
                            "ignoreAccents",
                            "ignoreAccents",
                            search.isRegExp,
                        )}
                    </div>
                </div>
                <div className="search-bar">
                    Try:
                    {PRESETS.map(({ label, search: preset }) => (
                        <button
                            key={label}
                            type="button"
                            onClick={() =>
                                update({ ignoreCase: true, ...preset })
                            }
                        >
                            {label}
                        </button>
                    ))}
                </div>
                {error && <div className="no-matches">{error}</div>}
                <HighlightSearchWrapper>
                    <ul>
                        <li>Café Central, opened 2024-03-15</li>
                        <li>
                            Cafe in Łódź, moved on 2025-11-02, write to{" "}
                            <b>lodz</b>@example.com
                        </li>
                        <li>CAFÉ Đà Nẵng, info@cafe.example.com</li>
                        <li>Smörgåsbord and crème brûlée, 2026-01-20</li>
                    </ul>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        </div>
    );
};

export default memo(PatternSearchExample);
