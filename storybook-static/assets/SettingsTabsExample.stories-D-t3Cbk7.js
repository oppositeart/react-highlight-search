import{a as S,H as y,c as v}from"./showCode-D7YV8uGO.js";import{r as n,R as t}from"./index-Cp6HKLZC.js";import{S as T}from"./SearchBar-IjfA4bEb.js";import"./styles-CsKqvPb6.js";import{s as E}from"./SearchBar-BqCLWYfa.js";const l=[{id:"security",title:"Security",settings:["Two-factor authentication","Session timeout","Allowed IP addresses"]},{id:"performance",title:"Performance",settings:["Cache size","Background sync","Session prefetch"]},{id:"appearance",title:"Appearance",settings:["Theme","Font size","Compact mode"]},{id:"general",title:"General",settings:["Language","Time zone","Session language fallback"]}],p=()=>{const[r,g]=n.useState("session"),[s,i]=n.useState("security"),[o,u]=n.useState({}),b=e=>{e&&i(e.groupId)};return t.createElement("div",{className:"main-wrapper"},t.createElement("h3",null,"Settings tabs"),t.createElement("p",null,"Each tab is a ",t.createElement("code",null,"HighlightSearchWrapper"),". Inactive tabs are hidden with the ",t.createElement("code",null,"hidden")," attribute but stay mounted, so they are searched too."),t.createElement(S,{searchString:r,onMatchData:e=>u(e.byGroup),onActiveChange:b},t.createElement(T,{value:r,onChange:g}),t.createElement("div",{className:"tabs",role:"tablist"},l.map(e=>t.createElement("button",{key:e.id,type:"button",role:"tab","aria-selected":s===e.id,className:"tab",onClick:()=>i(e.id)},e.title,o[e.id]>0&&` • ${o[e.id]}`))),l.map(e=>t.createElement(y,{key:e.id,as:"section",role:"tabpanel",groupId:e.id,hidden:s!==e.id,className:"tab-panel"},t.createElement("h4",null,e.title),t.createElement("ul",null,e.settings.map(c=>t.createElement("li",{key:c},c)))))))},f=n.memo(p);p.__docgenInfo={description:"",methods:[],displayName:"SettingsTabsExample"};const A=`import React, { useState, memo } from "react";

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
                            {byGroup[tab.id] > 0 && \` • \${byGroup[tab.id]}\`}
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
`,w={title:"Example/Settings Tabs Example",component:f,parameters:{layout:"centered",...v({"SettingsTabsExample.tsx":A,"SearchBar.tsx":E})},tags:["autodocs"],argTypes:{}},a={args:{}};var h,m,d;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {}
}`,...(d=(m=a.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};const I=["Primary"];export{a as Primary,I as __namedExportsOrder,w as default};
