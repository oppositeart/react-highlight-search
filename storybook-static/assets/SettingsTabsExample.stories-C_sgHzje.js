import{a as b,H as S,c as y}from"./showCode-D7YV8uGO.js";import{r as n,R as t}from"./index-Cp6HKLZC.js";import{S as T}from"./SearchBar-Dl39682t.js";import"./styles-CsKqvPb6.js";import{s as v}from"./SearchBar-brPXZyS7.js";const l=[{id:"security",title:"Security",settings:["Two-factor authentication","Session timeout","Allowed IP addresses"]},{id:"performance",title:"Performance",settings:["Cache size","Background sync","Session prefetch"]},{id:"appearance",title:"Appearance",settings:["Theme","Font size","Compact mode"]},{id:"general",title:"General",settings:["Language","Time zone","Session language fallback"]}],h=()=>{const[r,u]=n.useState("session"),[s,i]=n.useState("security"),[o,g]=n.useState({});return t.createElement("div",{className:"main-wrapper"},t.createElement("h3",null,"Settings tabs"),t.createElement("p",null,"Each tab is a ",t.createElement("code",null,"HighlightSearchWrapper"),". Inactive tabs are hidden with the ",t.createElement("code",null,"hidden")," attribute but stay mounted, so they are searched too."),t.createElement(b,{searchString:r,onMatchData:e=>g(e.byGroup),scrollToActive:!1},t.createElement(T,{value:r,onChange:u,onGoToMatch:e=>i(e.groupId)}),t.createElement("div",{className:"tabs",role:"tablist"},l.map(e=>t.createElement("button",{key:e.id,type:"button",role:"tab","aria-selected":s===e.id,className:"tab",onClick:()=>i(e.id)},e.title,o[e.id]>0&&` • ${o[e.id]}`))),l.map(e=>t.createElement(S,{key:e.id,as:"section",role:"tabpanel",groupId:e.id,hidden:s!==e.id,className:"tab-panel"},t.createElement("h4",null,e.title),t.createElement("ul",null,e.settings.map(c=>t.createElement("li",{key:c},c)))))))},E=n.memo(h);h.__docgenInfo={description:"",methods:[],displayName:"SettingsTabsExample"};const f=`import React, { useState, memo } from "react";

import {
    HighlightSearchProvider,
    HighlightSearchWrapper,
} from "../../components";
import { GroupId } from "../../types";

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
// counter. Typing doesn't switch the tab, only ↑/↓ does.
const SettingsTabsExample = () => {
    const [searchString, setSearchString] = useState("session");
    const [activeTab, setActiveTab] = useState<GroupId>("security");
    const [byGroup, setByGroup] = useState<Record<GroupId, number>>({});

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
                scrollToActive={false}
            >
                <SearchBar
                    value={searchString}
                    onChange={setSearchString}
                    onGoToMatch={match => setActiveTab(match.groupId)}
                />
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
`,I={title:"Example/Settings Tabs Example",component:E,parameters:{layout:"centered",...y({"SettingsTabsExample.tsx":f,"SearchBar.tsx":v})},tags:["autodocs"],argTypes:{}},a={args:{}};var m,p,d;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {}
}`,...(d=(p=a.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};const w=["Primary"];export{a as Primary,w as __namedExportsOrder,I as default};
