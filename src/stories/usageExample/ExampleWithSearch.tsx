import React, { useState, memo } from "react";
import { CopyBlock, dracula } from "react-code-blocks";

import {
    HighlightSearchProvider,
    HighlightSearchWrapper,
} from "../../components";
import {
    MatchAcrossElements,
    Renderer,
    SearchResult,
    WordMatch,
} from "../../types";

import SearchBar from "./SearchBar";
import {
    HtmlPreviewToggle,
    SampleContent,
    buildCodeSnippet,
} from "./sampleContent";

import "./styles.css";

const Select = <T extends string>({
    id,
    label,
    value,
    options,
    onChange,
}: {
    id: string;
    label: string;
    value: T;
    options: T[];
    onChange: (value: T) => void;
}) => (
    <div>
        <label htmlFor={id}>{label}</label>
        <select
            id={id}
            value={value}
            onChange={e => onChange(e.target.value as T)}
        >
            {options.map(option => (
                <option key={option} value={option}>
                    {option}
                </option>
            ))}
        </select>
    </div>
);

const ExampleWithSearch = () => {
    const [searchString, setSearchString] = useState<string>("Search Me");
    const [ignoreCase, setIgnoreCase] = useState<boolean>(true);
    const [matchAcrossElements, setMatchAcrossElements] =
        useState<MatchAcrossElements>("inline");
    const [wordMatch, setWordMatch] = useState<WordMatch>("anywhere");
    const [renderer, setRenderer] = useState<Renderer>("span");
    const [debounceMs, setDebounceMs] = useState<number>(0);
    const [showHtml, setShowHtml] = useState<boolean>(false);
    const [result, setResult] = useState<SearchResult | null>(null);

    return (
        <>
            <div className="main-wrapper">
                <h3>Check it out!</h3>
                <p>
                    Type in the input below. Matches are highlighted however
                    deeply they are nested. Use ↑/↓ (or Enter) to move between
                    them.
                </p>
                <HighlightSearchProvider
                    searchString={searchString}
                    ignoreCase={ignoreCase}
                    matchAcrossElements={matchAcrossElements}
                    wordMatch={wordMatch}
                    renderer={renderer}
                    debounceMs={debounceMs}
                    scrollToActive={{ block: "center" }}
                    onMatchData={setResult}
                >
                    <div className="controls">
                        <SearchBar
                            value={searchString}
                            onChange={setSearchString}
                        />
                        <div className="control-box">
                            <div className="header">Options</div>
                            <div>
                                <label htmlFor="ignoreCase">Ignore case</label>
                                <input
                                    type="checkbox"
                                    id="ignoreCase"
                                    checked={ignoreCase}
                                    onChange={e =>
                                        setIgnoreCase(e.target.checked)
                                    }
                                />
                            </div>
                            <Select
                                id="matchAcrossElements"
                                label="matchAcrossElements"
                                value={matchAcrossElements}
                                options={["always", "inline", "never"]}
                                onChange={setMatchAcrossElements}
                            />
                            <Select
                                id="wordMatch"
                                label="wordMatch"
                                value={wordMatch}
                                options={["anywhere", "wordStart", "word"]}
                                onChange={setWordMatch}
                            />
                            <Select
                                id="renderer"
                                label="renderer"
                                value={renderer}
                                options={["span", "highlight"]}
                                onChange={setRenderer}
                            />
                            <div>
                                <label htmlFor="debounceMs">debounceMs</label>
                                <input
                                    type="number"
                                    id="debounceMs"
                                    min={0}
                                    step={100}
                                    value={debounceMs}
                                    onChange={e =>
                                        setDebounceMs(Number(e.target.value))
                                    }
                                />
                            </div>
                        </div>
                    </div>
                    <HtmlPreviewToggle
                        idPrefix="deepSearch"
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
                        <div>
                            spans:{" "}
                            {result?.matches.reduce(
                                (sum, match) => sum + match.spans.length,
                                0,
                            ) ?? 0}
                        </div>
                        {searchString && !result?.total && (
                            <div className="no-matches">No matches</div>
                        )}
                    </div>
                </div>
            </div>
            <div className="code-block">
                <CopyBlock
                    language={"jsx"}
                    text={buildCodeSnippet(searchString, {
                        ignoreCase,
                        matchAcrossElements,
                        wordMatch,
                        renderer,
                        debounceMs,
                    })}
                    showLineNumbers={true}
                    theme={dracula}
                    codeBlock
                />
            </div>
        </>
    );
};

export default memo(ExampleWithSearch);
