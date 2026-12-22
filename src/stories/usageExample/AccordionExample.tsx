import React, { useState, memo } from "react";

import {
    HighlightSearchProvider,
    HighlightSearchWrapper,
} from "../../components";
import { GroupId, Match, SearchResult } from "../../types";

import SearchBar from "./SearchBar";

import "./styles.css";

const CATEGORIES = [
    {
        id: "agents",
        title: "Agents",
        items: ["View Agents", "Create Agents", "Delete Agents"],
    },
    {
        id: "reports",
        title: "Reports",
        items: ["View Reports", "Export Reports", "Schedule Reports"],
    },
    {
        id: "billing",
        title: "Billing",
        items: ["View Invoices", "Update payment method", "Export Invoices"],
    },
    {
        id: "settings",
        title: "Settings",
        items: ["Manage users", "Manage roles", "Audit log"],
    },
];

// One wrapper per accordion section. Collapsed sections stay mounted
// (hidden), so they are searched too. Sections with matches open, and the
// section of a match opens when ↑/↓ goes to it.
const AccordionExample = () => {
    const [searchString, setSearchString] = useState("view");
    const [opened, setOpened] = useState<Record<string, boolean>>({});
    const [byGroup, setByGroup] = useState<Record<GroupId, number>>({});

    const toggle = (id: string) =>
        setOpened(prev => ({ ...prev, [id]: !isOpen(id) }));

    const isOpen = (id: string) => opened[id] ?? byGroup[id] > 0;

    const handleGoToMatch = (match: Match) =>
        setOpened(prev => ({ ...prev, [match.groupId]: true }));

    const handleMatchData = (result: SearchResult) => {
        setByGroup(result.byGroup);
        // A new search decides again which sections are open
        setOpened({});
    };

    return (
        <div className="main-wrapper">
            <h3>Accordion</h3>
            <p>
                Every section is its own <code>HighlightSearchWrapper</code>{" "}
                with a <code>groupId</code>. The provider counts matches per
                section and moves through all of them in document order.
            </p>
            <HighlightSearchProvider
                searchString={searchString}
                onMatchData={handleMatchData}
                scrollToActive={false}
            >
                <SearchBar
                    value={searchString}
                    onChange={setSearchString}
                    onGoToMatch={handleGoToMatch}
                />
                <div className="accordion">
                    {CATEGORIES.map(category => (
                        <div key={category.id} className="accordion-section">
                            <button
                                type="button"
                                className="accordion-header"
                                aria-expanded={isOpen(category.id)}
                                onClick={() => toggle(category.id)}
                            >
                                {isOpen(category.id) ? "▾" : "▸"}{" "}
                                {category.title}
                                {byGroup[category.id] > 0 &&
                                    ` • ${byGroup[category.id]}`}
                            </button>
                            <HighlightSearchWrapper
                                as="ul"
                                groupId={category.id}
                                hidden={!isOpen(category.id)}
                                className="accordion-body"
                            >
                                {category.items.map(item => (
                                    <li key={item}>{item}</li>
                                ))}
                            </HighlightSearchWrapper>
                        </div>
                    ))}
                </div>
            </HighlightSearchProvider>
        </div>
    );
};

export default memo(AccordionExample);
