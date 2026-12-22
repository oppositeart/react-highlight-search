import{a as y,H as A,c as x}from"./showCode-D7YV8uGO.js";import{r as a,R as n}from"./index-Cp6HKLZC.js";import{S as w}from"./SearchBar-Dl39682t.js";import"./styles-CsKqvPb6.js";import{s as G}from"./SearchBar-brPXZyS7.js";const b=[{id:"agents",title:"Agents",items:["View Agents","Create Agents","Delete Agents"]},{id:"reports",title:"Reports",items:["View Reports","Export Reports","Schedule Reports"]},{id:"billing",title:"Billing",items:["View Invoices","Update payment method","Export Invoices"]},{id:"settings",title:"Settings",items:["Manage users","Manage roles","Audit log"]}],h=()=>{const[c,m]=a.useState("view"),[g,i]=a.useState({}),[s,u]=a.useState({}),S=e=>i(t=>({...t,[e]:!o(e)})),o=e=>g[e]??s[e]>0,E=e=>i(t=>({...t,[e.groupId]:!0})),v=e=>{u(e.byGroup),i({})};return n.createElement("div",{className:"main-wrapper"},n.createElement("h3",null,"Accordion"),n.createElement("p",null,"Every section is its own ",n.createElement("code",null,"HighlightSearchWrapper")," ","with a ",n.createElement("code",null,"groupId"),". The provider counts matches per section and moves through all of them in document order."),n.createElement(y,{searchString:c,onMatchData:v,scrollToActive:!1},n.createElement(w,{value:c,onChange:m,onGoToMatch:E}),n.createElement("div",{className:"accordion"},b.map(e=>n.createElement("div",{key:e.id,className:"accordion-section"},n.createElement("button",{type:"button",className:"accordion-header","aria-expanded":o(e.id),onClick:()=>S(e.id)},o(e.id)?"▾":"▸"," ",e.title,s[e.id]>0&&` • ${s[e.id]}`),n.createElement(A,{as:"ul",groupId:e.id,hidden:!o(e.id),className:"accordion-body"},e.items.map(t=>n.createElement("li",{key:t},t))))))))},R=a.memo(h);h.__docgenInfo={description:"",methods:[],displayName:"AccordionExample"};const f=`import React, { useState, memo } from "react";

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
                                    \` • \${byGroup[category.id]}\`}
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
`,H={title:"Example/Accordion Example",component:R,parameters:{layout:"centered",...x({"AccordionExample.tsx":f,"SearchBar.tsx":G})},tags:["autodocs"],argTypes:{}},r={args:{}};var d,p,l;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {}
}`,...(l=(p=r.parameters)==null?void 0:p.docs)==null?void 0:l.source}}};const N=["Primary"];export{r as Primary,N as __namedExportsOrder,H as default};
