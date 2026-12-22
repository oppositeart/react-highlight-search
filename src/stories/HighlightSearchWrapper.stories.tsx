import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { HighlightSearchWrapper } from "../components";
import { jsx, shortenTrue } from "./showCode";

import "./usageExample/styles.css";

const meta = {
    title: "Example/HighlightSearchWrapper",
    component: HighlightSearchWrapper,
    parameters: {
        layout: "centered",
        jsx,
        docs: { source: { transform: shortenTrue } },
    },
    tags: ["autodocs"],
    argTypes: {
        searchString: {
            control: "object",
            description:
                'The text to search for. Pass an array to highlight several terms at once, e.g. `["str1", "str2"]`. A `RegExp` is matched as a pattern.',
        },
        ignoreCase: {
            control: "boolean",
            description: "Ignore letter case when matching.",
        },
        ignoreAccents: {
            control: "boolean",
            description: "Ignore accents: `cafe` also finds `café`.",
        },
        searchMinLength: {
            control: { type: "number", min: 1 },
            description: "Minimum length of a term before it is searched.",
        },
        matchAcrossElements: {
            control: "inline-radio",
            options: ["always", "inline", "never"],
            description:
                "Whether a match can cross element boundaries: always, only within inline elements, or never.",
        },
        wordMatch: {
            control: "inline-radio",
            options: ["anywhere", "wordStart", "word"],
            description:
                "Match anywhere, only from the start of a word, or only whole words.",
        },
        renderer: {
            control: "inline-radio",
            options: ["highlight", "span"],
            description:
                '"highlight" uses the CSS Custom Highlight API and does not change the DOM. "span" wraps matches in `<span>` tags; old browsers always get them. Default "highlight", or "span" with your own `spanClassName` or `spanStyle`.',
        },
        debounceMs: {
            control: { type: "number", min: 0, step: 100 },
            description: "Wait this long after the last change of the terms.",
        },
        ignoreSelector: {
            control: "text",
            description: "Subtrees matching this selector are not searched.",
        },
        spanClassName: {
            control: "text",
            description:
                "Name of the highlights for `::highlight()`, and the class of the `<span>` tags with renderer span.",
        },
        spanStyle: {
            control: "object",
            description:
                "Inline style of every match. Shows matches in `<span>` tags unless `renderer` is set.",
        },
        groupId: {
            control: "text",
            description:
                "Identifies this wrapper in the results (`match.groupId`, `byGroup`).",
        },
        as: {
            control: "text",
            description: "The element the wrapper renders. Default `div`.",
        },
        onMatchData: {
            description:
                "Called once per search with `{ total, matches, byGroup, current }`.",
        },
        children: {
            control: false,
        },
    },
    // Logs every onMatchData call in the Actions panel
    args: {
        onMatchData: fn(),
    },
} satisfies Meta<typeof HighlightSearchWrapper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        searchString: "Hello",
        children: <div>Hello World!</div>,
    },
};

export const MultipleTerms: Story = {
    args: {
        searchString: ["Hello", "World"],
        children: <div>Hello World! Hello again, wide World.</div>,
    },
};

export const CaseSensitive: Story = {
    args: {
        searchString: "hello",
        ignoreCase: false,
        children: <div>Hello hello HELLO</div>,
    },
};

export const SpecialCharacters: Story = {
    args: {
        searchString: "1.5 (beta)",
        children: (
            <div>
                Version 1.5 (beta) is out. Version 125 beta is not a match.
            </div>
        ),
    },
};

export const NestedElements: Story = {
    args: {
        searchString: "quick brown fox",
        children: (
            <div>
                The <b>quick</b> <i>brown</i> fox jumps over the lazy dog.
            </div>
        ),
    },
};

export const WholeWords: Story = {
    args: {
        searchString: "view",
        wordMatch: "word",
        children: <div>View Agents, preview, overview, View</div>,
    },
};

export const IgnoreAccents: Story = {
    args: {
        searchString: "cafe",
        ignoreAccents: true,
        children: <div>Café, cafe, CAFÉ, cafeteria</div>,
    },
};

export const RegExpTerms: Story = {
    args: {
        searchString: ["invoice", /\d{4}-\d{2}/],
        children: <div>Invoice 2026-12, paid invoice 2025-01, no. 17</div>,
    },
    // The controls can't show a RegExp
    argTypes: { searchString: { control: false } },
};

export const InlineStyles: Story = {
    args: {
        searchString: "World",
        spanStyle: { background: "gold", borderRadius: 3, padding: "0 4px" },
        children: <div>Hello World, wide World</div>,
    },
};

export const HighlightRenderer: Story = {
    args: {
        searchString: "World",
        renderer: "highlight",
        children: (
            <div style={{ display: "flex", gap: 8 }}>
                Hello World, the DOM stays untouched.
            </div>
        ),
    },
};

export const SpanRenderer: Story = {
    args: {
        searchString: "World",
        renderer: "span",
        spanClassName: "demo-rounded demo-green demo-bold",
        children: (
            <div>
                Hello World, tags can have padding, rounded corners and bold
                text.
            </div>
        ),
    },
};

export const ExcludedContent: Story = {
    args: {
        searchString: "found",
        children: (
            <div>
                <p>Searchable: found</p>
                <p data-hlsearch-ignore="">Ignored: found</p>
            </div>
        ),
    },
};
