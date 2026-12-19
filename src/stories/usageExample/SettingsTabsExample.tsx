import React, { useState, memo } from "react";

import {
    HighlightSearchProvider,
    HighlightSearchWrapper,
} from "../../components";
import { GroupId, Match } from "../../types";

import SearchBar from "./SearchBar";

import "./styles.css";

const TABS = [
    {
        id: "security",
        title: "Security",
        settings: [
            "Two-factor authentication",
            "Session timeout",
            "Allowed IP addresses",
        ],
    },
    {
        id: "performance",
        title: "Performance",
        settings: ["Cache size", "Background sync", "Session prefetch"],
    },
    {
        id: "appearance",
        title: "Appearance",
        settings: ["Theme", "Font size", "Compact mode"],
    },
    {
        id: "general",
        title: "General",
        settings: ["Language", "Time zone", "Session language fallback"],
    },
];

// All tabs stay mounted; inactive ones are hidden. Tabs with matches get a
// counter, and ↑/↓ switches the tab when the next match is in another one.
const SettingsTabsExample = () => {
    const [searchString, setSearchString] = useState("session");
    const [activeTab, setActiveTab] = useState<GroupId>("security");
    const [byGroup, setByGroup] = useState<Record<GroupId, number>>({});

    const handleActiveChange = (match: Match | null) => {
        if (match) {
            setActiveTab(match.groupId);
        }
    };

    return (
        <div className="main-wrapper">
            <h3>Settings tabs</h3>
            <p>
                Each tab is a <code>HighlightSearchWrapper</code>. Inactive tabs
                are hidden with the <code>hidden</code> attribute but stay
                mounted, so they are searched too.
            </p>
            <HighlightSearchProvider
                searchString={searchString}
                onMatchData={result => setByGroup(result.byGroup)}
                onActiveChange={handleActiveChange}
            >
                <SearchBar value={searchString} onChange={setSearchString} />
                <div className="tabs" role="tablist">
                    {TABS.map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={activeTab === tab.id}
                            className="tab"
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.title}
                            {byGroup[tab.id] > 0 && ` • ${byGroup[tab.id]}`}
                        </button>
                    ))}
                </div>
                {TABS.map(tab => (
                    <HighlightSearchWrapper
                        key={tab.id}
                        as="section"
                        role="tabpanel"
                        groupId={tab.id}
                        hidden={activeTab !== tab.id}
                        className="tab-panel"
                    >
                        <h4>{tab.title}</h4>
                        <ul>
                            {tab.settings.map(setting => (
                                <li key={setting}>{setting}</li>
                            ))}
                        </ul>
                    </HighlightSearchWrapper>
                ))}
            </HighlightSearchProvider>
        </div>
    );
};

export default memo(SettingsTabsExample);
