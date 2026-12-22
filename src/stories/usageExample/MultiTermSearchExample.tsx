import React, { useState, useMemo, memo } from "react";
import { CopyBlock, dracula } from "react-code-blocks";

import {
    HighlightSearchProvider,
    HighlightSearchWrapper,
} from "../../components";
import { Renderer, SearchResult } from "../../types";

import SearchBar from "./SearchBar";
import {
    HtmlPreviewToggle,
    SampleContent,
    buildCodeSnippet,
} from "./sampleContent";

import "./styles.css";

// Split comma-separated input into trimmed, non-empty terms
const parseTerms = (value: string) =>
    value
        .split(",")
        .map(term => term.trim())
        .filter(Boolean);

// One color per term. Separate rules for spans and ::highlight(), so a
// browser without ::highlight() support still applies the span rules.
// The active rule comes last, so it wins over the term colors.
export const TERM_COLORS_CSS = `.hlsearch-term-0 { background-color: #ffe066; }
.hlsearch-term-1 { background-color: #b2f2bb; }
.hlsearch-term-2 { background-color: #fcc2d7; }
.hlsearch-span-el--active { background-color: #ff9f1c; }
::highlight(hlsearch-term-0) { background-color: #ffe066; }
::highlight(hlsearch-term-1) { background-color: #b2f2bb; }
::highlight(hlsearch-term-2) { background-color: #fcc2d7; }
::highlight(hlsearch-span-el--active) { background-color: #ff9f1c; }`;

const MultiTermSearchExample = () => {
    const [inputValue, setInputValue] = useState<string>(
        "Search, World, example",
    );
    const [ignoreCase, setIgnoreCase] = useState<boolean>(true);
    const [renderer, setRenderer] = useState<Renderer | undefined>();
    const [showHtml, setShowHtml] = useState<boolean>(false);
    const [result, setResult] = useState<SearchResult | null>(null);

    const terms = useMemo(() => parseTerms(inputValue), [inputValue]);

    const perTerm = useMemo(() => {
        const counts: Record<string, number> = {};
        result?.matches.forEach(match => {
            const term = String(match.term);
            counts[term] = (counts[term] || 0) + 1;
        });
        return counts;
    }, [result]);

    return (
        <>
            <div className="main-wrapper">
                <h3>Multi-term search</h3>
                <p>
                    Pass an array of strings to highlight several terms at once.
                    Type terms separated by commas. Every term gets the
                    highlight name (or class, with tags){" "}
                    <code>hlsearch-term-&lt;index&gt;</code>, so each one can
                    have its own color.
                </p>
                <style>{TERM_COLORS_CSS}</style>
                <HighlightSearchProvider
                    searchString={terms}
                    ignoreCase={ignoreCase}
                    renderer={renderer}
                    onMatchData={setResult}
                >
                    <div className="controls">
                        <SearchBar
                            value={inputValue}
                            onChange={setInputValue}
                            label="Search terms, separated by commas"
                        />
                        <div className="control-box">
                            <div className="header">Options</div>
                            <div>
                                <label htmlFor="ignoreCaseMulti">
                                    Ignore case
                                </label>
                                <input
                                    type="checkbox"
                                    id="ignoreCaseMulti"
                                    checked={ignoreCase}
                                    onChange={e =>
                                        setIgnoreCase(e.target.checked)
                                    }
                                />
                            </div>
                            <div>
                                <label htmlFor="rendererMulti">renderer</label>
                                <select
                                    id="rendererMulti"
                                    value={renderer || "default"}
                                    onChange={e =>
                                        setRenderer(
                                            e.target.value === "default"
                                                ? undefined
                                                : (e.target.value as Renderer),
                                        )
                                    }
                                >
                                    <option value="default">default</option>
                                    <option value="highlight">highlight</option>
                                    <option value="span">span</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <HtmlPreviewToggle
                        idPrefix="multiTerm"
                        showHtml={showHtml}
                        setShowHtml={setShowHtml}
                    />
                    <HighlightSearchWrapper>
                        <SampleContent showHtml={showHtml} />
                    </HighlightSearchWrapper>
                </HighlightSearchProvider>
                <div className="returned-data">
                    <div className="header">Returned Data</div>
                    <div>
                        <div>total: {result?.total ?? 0}</div>
                        {terms.map(term => (
                            <div key={term}>
                                {JSON.stringify(term)}: {perTerm[term] ?? 0}
                            </div>
                        ))}
                        {terms.length > 0 && !result?.total && (
                            <div className="no-matches">No matches</div>
                        )}
                    </div>
                </div>
            </div>
            <div className="code-block">
                <CopyBlock
                    language={"jsx"}
                    text={`${buildCodeSnippet(terms, { ignoreCase, ...(renderer && { renderer }) })}\n\n${TERM_COLORS_CSS}`}
                    showLineNumbers={true}
                    theme={dracula}
                    codeBlock
                />
            </div>
        </>
    );
};

export default memo(MultiTermSearchExample);
