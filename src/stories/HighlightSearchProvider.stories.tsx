import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";

import {
    HighlightSearchProvider,
    HighlightSearchProviderProps,
    HighlightSearchWrapper,
} from "../components";
import { useHighlightSearch } from "../hooks/useHighlightSearch";

import "./usageExample/styles.css";

const Navigator = () => {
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

const Sections = () => (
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

const meta = {
    title: "Example/HighlightSearchProvider",
    component: HighlightSearchProvider,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    argTypes: {
        searchString: {
            control: "object",
            description:
                "The text to search for in all wrappers inside. Pass an array for several terms. A `RegExp` is matched as a pattern.",
        },
        ignoreCase: { control: "boolean" },
        ignoreAccents: {
            control: "boolean",
            description: "Ignore accents: `cafe` also finds `café`.",
        },
        searchMinLength: { control: { type: "number", min: 1 } },
        matchAcrossElements: {
            control: "inline-radio",
            options: ["always", "inline", "never"],
        },
        wordMatch: {
            control: "inline-radio",
            options: ["anywhere", "wordStart", "word"],
        },
        renderer: {
            control: "inline-radio",
            options: ["span", "highlight"],
        },
        debounceMs: { control: { type: "number", min: 0, step: 100 } },
        ignoreSelector: { control: "text" },
        spanClassName: {
            control: "text",
            description:
                "Class of every match, or several separated by spaces.",
        },
        activeClassName: {
            control: "text",
            description:
                "Added to the active match. Can be several classes too.",
        },
        spanStyle: {
            control: "object",
            description: "Inline style of every match.",
        },
        activeStyle: {
            control: "object",
            description:
                "Inline style of the active match, on top of `spanStyle`.",
        },
        scrollToActive: {
            control: "object",
            description:
                '`ScrollIntoViewOptions` for the active match, `false` turns scrolling off. Default `{ block: "nearest" }`.',
        },
        onMatchData: {
            description:
                "Called once per search with `{ total, matches, byGroup, current }` of all wrappers.",
        },
        onActiveChange: {
            description: "Called with the new active match.",
        },
        children: { control: false },
    },
    args: {
        searchString: "view",
        // Several stories share the docs page, so they must not scroll it
        scrollToActive: false,
        onMatchData: fn(),
        onActiveChange: fn(),
    },
    render: args => (
        <HighlightSearchProvider {...args}>
            <Navigator />
            <Sections />
        </HighlightSearchProvider>
    ),
} satisfies Meta<typeof HighlightSearchProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Navigation: Story = {};

export const ActiveStyle: Story = {
    args: {
        spanStyle: { background: "gold", borderRadius: 3 },
        activeStyle: { background: "orange", outline: "2px solid orangered" },
    },
};

export const SeveralClassNames: Story = {
    args: {
        spanClassName: "demo-rounded demo-green",
        activeClassName: "demo-rounded demo-dark demo-bold",
    },
};

const MatchList = () => {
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

export const JumpToMatch: Story = {
    render: args => (
        <HighlightSearchProvider {...args}>
            <MatchList />
            <Sections />
        </HighlightSearchProvider>
    ),
};

const LiveContentDemo = (args: HighlightSearchProviderProps) => {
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

export const LiveContent: Story = {
    render: args => <LiveContentDemo {...args} />,
};

const RefreshButton = () => {
    const { refresh } = useHighlightSearch();

    return (
        <button type="button" onClick={refresh}>
            refresh()
        </button>
    );
};

const RefreshDemo = (args: HighlightSearchProviderProps) => {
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

export const Refresh: Story = {
    args: { searchString: "Hello World" },
    render: args => <RefreshDemo {...args} />,
};

export const ScrollToActive: Story = {
    // Not on the docs page: it would scroll the page when it opens
    tags: ["!autodocs"],
    args: { scrollToActive: { block: "center", behavior: "smooth" } },
    render: args => (
        <HighlightSearchProvider {...args}>
            <Navigator />
            <div className="demo-scroll-box">
                <HighlightSearchWrapper>
                    {Array.from({ length: 40 }, (_, i) => (
                        <p key={i}>
                            {i % 8 === 4
                                ? `Line ${i + 1}: view this one`
                                : `Line ${i + 1}`}
                        </p>
                    ))}
                </HighlightSearchWrapper>
            </div>
        </HighlightSearchProvider>
    ),
};
