import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";

import { HighlightSearchProvider, HighlightSearchWrapper } from "../components";

import { jsx, withComponents } from "./showCode";
import {
    LiveContentDemo,
    MatchList,
    Navigator,
    RefreshDemo,
    Sections,
} from "./usageExample/ProviderDemos";
import demosSource from "./usageExample/ProviderDemos.tsx?raw";

const showWith = (...names: string[]) => ({
    docs: { source: { transform: withComponents(demosSource, names) } },
});

const meta = {
    title: "Example/HighlightSearchProvider",
    component: HighlightSearchProvider,
    parameters: {
        layout: "centered",
        jsx,
        ...showWith("Navigator", "Sections"),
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

export const JumpToMatch: Story = {
    parameters: showWith("MatchList", "Sections"),
    render: args => (
        <HighlightSearchProvider {...args}>
            <MatchList />
            <Sections />
        </HighlightSearchProvider>
    ),
};

export const LiveContent: Story = {
    parameters: showWith("Navigator", "LiveContentDemo"),
    render: args => <LiveContentDemo {...args} />,
};

export const Refresh: Story = {
    parameters: showWith("Navigator", "RefreshButton", "RefreshDemo"),
    args: { searchString: "Hello World" },
    render: args => <RefreshDemo {...args} />,
};

export const ScrollToActive: Story = {
    // Not on the docs page: the provider scrolls to the first match
    tags: ["!autodocs"],
    args: { scrollToActive: { block: "nearest", behavior: "smooth" } },
    render: args => (
        <HighlightSearchProvider {...args}>
            <Navigator />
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
        </HighlightSearchProvider>
    ),
};
