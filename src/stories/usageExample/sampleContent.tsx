import React, { memo } from "react";

import { SearchStringType } from "../../types";

// Sample markup shared by the examples: rendered plain, rendered with its
// tags shown (HTML preview) and printed in the code snippet
export type SampleNode = {
    tag: "div" | "ul" | "li" | "span" | "h4";
    className?: string;
    children: (string | SampleNode)[];
};

export const SAMPLE_CONTENT: SampleNode = {
    tag: "div",
    className: "example-of-nesting-1",
    children: [
        "Hello World!",
        {
            tag: "div",
            className: "example-of-nesting-2",
            children: [
                "Other text example",
                {
                    tag: "div",
                    className: "example-of-nesting-3",
                    children: [
                        "Search Me!",
                        {
                            tag: "ul",
                            children: [
                                { tag: "li", children: ["Search Me.."] },
                                {
                                    tag: "li",
                                    children: [
                                        "Search Me Again! ",
                                        {
                                            tag: "span",
                                            children: ["Search Me!"],
                                        },
                                    ],
                                },
                                { tag: "li", children: ["Hello World!"] },
                                {
                                    tag: "li",
                                    children: [
                                        {
                                            tag: "div",
                                            children: [
                                                {
                                                    tag: "h4",
                                                    children: [
                                                        "Other text example",
                                                    ],
                                                },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
};

const openTag = ({ tag, className }: SampleNode) =>
    className ? `<${tag} className={"${className}"}>` : `<${tag}>`;

const closeTag = ({ tag }: SampleNode) => `</${tag}>`;

// Nested divs with a class name are indented in the plain view
const plainClassName = ({ className }: SampleNode, depth: number) =>
    [className, className && depth > 0 ? "margin-left-25" : ""]
        .filter(Boolean)
        .join(" ") || undefined;

const renderPlain = (node: SampleNode, depth = 0): React.ReactNode =>
    React.createElement(
        node.tag,
        { className: plainClassName(node, depth) },
        ...node.children.map((child, i) =>
            typeof child === "string" ? (
                child
            ) : (
                <React.Fragment key={i}>
                    {renderPlain(child, depth + 1)}
                </React.Fragment>
            ),
        ),
    );

// Elements with a class name, lists and spans show their tags outside
// themselves; the rest (li, h4, plain div) show them inside
const hasOuterTags = ({ tag, className }: SampleNode) =>
    Boolean(className) || tag === "ul" || tag === "span";

const renderPreview = (node: SampleNode, depth = 1): React.ReactNode => {
    const tagLabel = (text: string) => (
        <div className={`highlight-nesting-${depth}`} data-hlsearch-ignore="">
            {text}
        </div>
    );

    const children = node.children.map((child, i) => {
        if (typeof child === "string") {
            const next = node.children[i + 1];
            // Break the line before a block that starts with its own tag label
            const breakAfter =
                typeof next === "object" &&
                hasOuterTags(next) &&
                next.tag !== "span";

            return (
                <React.Fragment key={i}>
                    {child}
                    {breakAfter && <br />}
                </React.Fragment>
            );
        }
        return (
            <React.Fragment key={i}>
                {renderPreview(child, depth + 1)}
            </React.Fragment>
        );
    });

    const indent =
        node.tag === "div" || node.tag === "h4" ? "margin-left-25" : "";
    const className =
        [node.className, indent].filter(Boolean).join(" ") || undefined;

    if (hasOuterTags(node)) {
        return (
            <>
                {tagLabel(openTag(node))}
                {React.createElement(node.tag, { className }, ...children)}
                {tagLabel(closeTag(node))}
            </>
        );
    }

    return React.createElement(
        node.tag,
        { className },
        tagLabel(openTag(node)),
        ...children,
        tagLabel(closeTag(node)),
    );
};

export const SampleContent = memo(({ showHtml }: { showHtml?: boolean }) => (
    <>
        {showHtml ? renderPreview(SAMPLE_CONTENT) : renderPlain(SAMPLE_CONTENT)}
    </>
));
SampleContent.displayName = "SampleContent";

const INDENT = "    ";

const printNode = (node: SampleNode, depth: number): string[] => {
    const pad = INDENT.repeat(depth);

    return [
        pad + openTag(node),
        ...node.children.flatMap(child =>
            typeof child === "string"
                ? [pad + INDENT + child.trim()]
                : printNode(child, depth + 1),
        ),
        pad + closeTag(node),
    ];
};

// Code snippet that matches what the example currently shows
export const buildCodeSnippet = (
    searchString: SearchStringType,
    props: Record<string, unknown> = {},
) =>
    [
        'import React, { useState } from "react";',
        "import {",
        `${INDENT}HighlightSearchProvider,`,
        `${INDENT}HighlightSearchWrapper,`,
        `${INDENT}useHighlightSearch,`,
        '} from "react-highlight-search";',
        "",
        "const SearchBar = () => {",
        `${INDENT}const { total, matches, current, goTo } = useHighlightSearch();`,
        "",
        `${INDENT}// Scroll on a click only, not on every new search`,
        `${INDENT}const move = step => {`,
        `${INDENT}${INDENT}const index = (current + step + total) % total;`,
        `${INDENT}${INDENT}goTo(index);`,
        `${INDENT}${INDENT}const { spans, range } = matches[index];`,
        `${INDENT}${INDENT}const target = spans[0] || range.startContainer.parentElement;`,
        `${INDENT}${INDENT}target.scrollIntoView({ block: "nearest" });`,
        `${INDENT}};`,
        "",
        `${INDENT}return (`,
        `${INDENT}${INDENT}<>`,
        `${INDENT}${INDENT}${INDENT}{total ? current + 1 : 0} of {total}`,
        `${INDENT}${INDENT}${INDENT}<button disabled={!total} onClick={() => move(-1)}>↑</button>`,
        `${INDENT}${INDENT}${INDENT}<button disabled={!total} onClick={() => move(1)}>↓</button>`,
        `${INDENT}${INDENT}</>`,
        `${INDENT});`,
        "};",
        "",
        "<HighlightSearchProvider",
        `${INDENT}searchString={${JSON.stringify(searchString)}}`,
        `${INDENT}scrollToActive={false}`,
        ...Object.entries(props).map(
            ([key, value]) =>
                `${INDENT}${key}={${typeof value === "string" ? JSON.stringify(value) : value}}`,
        ),
        ">",
        `${INDENT}<SearchBar />`,
        `${INDENT}<HighlightSearchWrapper>`,
        ...printNode(SAMPLE_CONTENT, 2),
        `${INDENT}</HighlightSearchWrapper>`,
        "</HighlightSearchProvider>",
    ].join("\n");

// Toggle between the plain sample content and the version with its tags shown
export const HtmlPreviewToggle = memo(
    ({
        idPrefix,
        showHtml,
        setShowHtml,
    }: {
        idPrefix: string;
        showHtml: boolean;
        setShowHtml: (showHtml: boolean) => void;
    }) => (
        <>
            <div className="example-section-title">HTML Preview (example)</div>
            <p className="example-section-note">
                Not part of the library. Shows the wrapped markup with its tags,
                so you can see that matches are found across nested elements.
                The tag labels have <code>data-hlsearch-ignore</code>, so they
                are not searched. Switching it re-renders the children, and the
                search re-runs automatically.
            </p>
            <div className="html-preview-toggle">
                <label htmlFor={`${idPrefix}-showHtml`}>Yes</label>
                <input
                    type="radio"
                    id={`${idPrefix}-showHtml`}
                    name={`${idPrefix}-displayOption`}
                    checked={showHtml}
                    onChange={() => setShowHtml(true)}
                />
                <label htmlFor={`${idPrefix}-hideHtml`}>No</label>
                <input
                    type="radio"
                    id={`${idPrefix}-hideHtml`}
                    name={`${idPrefix}-displayOption`}
                    checked={!showHtml}
                    onChange={() => setShowHtml(false)}
                />
            </div>
        </>
    ),
);
HtmlPreviewToggle.displayName = "HtmlPreviewToggle";
