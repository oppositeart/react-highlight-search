import React, { useState } from "react";

import {
    HighlightSearchProvider,
    HighlightSearchProviderProps,
    HighlightSearchWrapper,
} from "../../components";
import { useHighlightSearch } from "../../hooks/useHighlightSearch";

import "./styles.css";

// Components of the HighlightSearchProvider stories. "Show code" prints
// them from this file.

export const Navigator = () => {
    const { total, current, next, prev } = useHighlightSearch();

    return (
        <div className="search-bar">
            <button type="button" disabled={!total} onClick={prev}>
                ↑ prev()
            </button>
            <button type="button" disabled={!total} onClick={next}>
                ↓ next()
            </button>
            <span className="match-position" aria-live="polite">
                {total ? current + 1 : 0} of {total}
            </span>
        </div>
    );
};

export const Sections = () => (
    <>
        <HighlightSearchWrapper as="section" groupId="agents">
            <h4>Agents</h4>
            <p>
                View agents, create agents, <b>vi</b>ew logs
            </p>
        </HighlightSearchWrapper>
        <HighlightSearchWrapper as="section" groupId="reports">
            <h4>Reports</h4>
            <p>View reports, export reports, preview</p>
        </HighlightSearchWrapper>
    </>
);

export const MatchList = () => {
    const { matches, current, goTo } = useHighlightSearch();

    return (
        <ol className="match-list">
            {matches.map((match, index) => (
                <li key={index}>
                    <button
                        type="button"
                        aria-current={index === current}
                        onClick={() => goTo(index)}
                    >
                        goTo({index})
                    </button>{" "}
                    “{match.text}” in {match.groupId}
                </li>
            ))}
        </ol>
    );
};

export const LiveContentDemo = (args: HighlightSearchProviderProps) => {
    const [messages, setMessages] = useState(1);

    return (
        <HighlightSearchProvider {...args}>
            <p className="example-section-note">
                Go to a match in Reports, then change the messages above it. The
                same match stays active, only its number changes.
            </p>
            <div className="search-bar">
                <button type="button" onClick={() => setMessages(messages + 1)}>
                    Add a message
                </button>
                <button
                    type="button"
                    disabled={!messages}
                    onClick={() => setMessages(messages - 1)}
                >
                    Remove a message
                </button>
            </div>
            <Navigator />
            <HighlightSearchWrapper as="section" groupId="messages">
                <h4>Messages</h4>
                <ul>
                    {Array.from({ length: messages }, (_, i) => (
                        <li key={i}>Message {i + 1}: please view this</li>
                    ))}
                </ul>
            </HighlightSearchWrapper>
            <HighlightSearchWrapper as="section" groupId="reports">
                <h4>Reports</h4>
                <p>View reports, export reports, preview</p>
            </HighlightSearchWrapper>
        </HighlightSearchProvider>
    );
};

export const RefreshButton = () => {
    const { refresh } = useHighlightSearch();

    return (
        <button type="button" onClick={refresh}>
            refresh()
        </button>
    );
};

export const RefreshDemo = (args: HighlightSearchProviderProps) => {
    const [stacked, setStacked] = useState(false);

    return (
        <HighlightSearchProvider {...args}>
            <p className="example-section-note">
                New content is searched automatically. A change made only by CSS
                can’t be seen: stack the words, and they are no longer one
                phrase, but the match stays until you call{" "}
                <code>refresh()</code>.
            </p>
            <div className="search-bar">
                <button type="button" onClick={() => setStacked(!stacked)}>
                    {stacked ? "Put in one line" : "Stack the words"}
                </button>
                <RefreshButton />
            </div>
            <Navigator />
            <div className={stacked ? "demo-stacked" : undefined}>
                <HighlightSearchWrapper>
                    <span>Hello</span> <span>World</span>
                </HighlightSearchWrapper>
            </div>
        </HighlightSearchProvider>
    );
};

export const LongText = () => (
    <div className="demo-scroll-box">
        <HighlightSearchWrapper>
            {Array.from({ length: 40 }, (_, i) => (
                <p key={i}>
                    {i % 8 === 1
                        ? `Line ${i + 1}: view this one`
                        : `Line ${i + 1}`}
                </p>
            ))}
        </HighlightSearchWrapper>
    </div>
);

export const ScrollOnSearchDemo = (args: HighlightSearchProviderProps) => {
    const [searchString, setSearchString] = useState("");

    return (
        <HighlightSearchProvider {...args} searchString={searchString}>
            <p className="example-section-note">
                Type a line, for example <code>Line 30</code>. The box scrolls
                to the first match while you type.
            </p>
            <div className="search-bar">
                <input
                    className="search-input"
                    aria-label="Search text"
                    placeholder="Search..."
                    value={searchString}
                    onChange={e => setSearchString(e.target.value)}
                />
            </div>
            <Navigator />
            <LongText />
        </HighlightSearchProvider>
    );
};

export const StartAtFirstDemo = (args: HighlightSearchProviderProps) => {
    const [searchString, setSearchString] = useState("view");
    const [isOpen, setIsOpen] = useState(true);

    return (
        <HighlightSearchProvider
            {...args}
            searchString={searchString}
            onActiveChange={match => {
                if (match?.groupId === "agents") {
                    setIsOpen(true);
                }
            }}
        >
            <p className="example-section-note">
                Close Agents, which has match 1, and press one of the buttons.
                Only the first step after a search is different, so start a new
                search to try again.
            </p>
            <div className="search-bar">
                <button type="button" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? "Close Agents" : "Open Agents"}
                </button>
                <button
                    type="button"
                    onClick={() =>
                        setSearchString(
                            searchString === "view" ? "create" : "view",
                        )
                    }
                >
                    Search for “{searchString === "view" ? "create" : "view"}”
                </button>
            </div>
            <StepButtons />
            <HighlightSearchWrapper
                as="section"
                groupId="agents"
                hidden={!isOpen}
            >
                <h4>Agents</h4>
                <p>View agents, create agents</p>
            </HighlightSearchWrapper>
            <HighlightSearchWrapper as="section" groupId="reports">
                <h4>Reports</h4>
                <p>View reports, create reports</p>
            </HighlightSearchWrapper>
        </HighlightSearchProvider>
    );
};

export const StepButtons = () => {
    const { total, current, next } = useHighlightSearch();

    return (
        <div className="search-bar">
            <button type="button" onClick={() => next({ startAtFirst: true })}>
                next({"{ startAtFirst: true }"})
            </button>
            <button type="button" onClick={() => next()}>
                next()
            </button>
            <span className="match-position" aria-live="polite">
                {total ? current + 1 : 0} of {total}
            </span>
        </div>
    );
};

// Names for "Show code": the build shortens the function names
Navigator.displayName = "Navigator";
Sections.displayName = "Sections";
MatchList.displayName = "MatchList";
LiveContentDemo.displayName = "LiveContentDemo";
RefreshDemo.displayName = "RefreshDemo";
LongText.displayName = "LongText";
ScrollOnSearchDemo.displayName = "ScrollOnSearchDemo";
StartAtFirstDemo.displayName = "StartAtFirstDemo";
