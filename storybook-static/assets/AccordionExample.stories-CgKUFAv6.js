import{a as y,H as A,c as x}from"./showCode-D7YV8uGO.js";import{r as o,R as n}from"./index-Cp6HKLZC.js";import{S as w}from"./SearchBar-IjfA4bEb.js";import"./styles-CsKqvPb6.js";import{s as b}from"./SearchBar-BqCLWYfa.js";const R=[{id:"agents",title:"Agents",items:["View Agents","Create Agents","Delete Agents"]},{id:"reports",title:"Reports",items:["View Reports","Export Reports","Schedule Reports"]},{id:"billing",title:"Billing",items:["View Invoices","Update payment method","Export Invoices"]},{id:"settings",title:"Settings",items:["Manage users","Manage roles","Audit log"]}],h=()=>{const[c,m]=o.useState("view"),[g,i]=o.useState({}),[s,u]=o.useState({}),S=e=>i(t=>({...t,[e]:!r(e)})),r=e=>g[e]??s[e]>0,v=e=>{e&&i(t=>({...t,[e.groupId]:!0}))},E=e=>{u(e.byGroup),i({})};return n.createElement("div",{className:"main-wrapper"},n.createElement("h3",null,"Accordion"),n.createElement("p",null,"Every section is its own ",n.createElement("code",null,"HighlightSearchWrapper")," ","with a ",n.createElement("code",null,"groupId"),". The provider counts matches per section and moves through all of them in document order."),n.createElement(y,{searchString:c,onMatchData:E,onActiveChange:v},n.createElement(w,{value:c,onChange:m}),n.createElement("div",{className:"accordion"},R.map(e=>n.createElement("div",{key:e.id,className:"accordion-section"},n.createElement("button",{type:"button",className:"accordion-header","aria-expanded":r(e.id),onClick:()=>S(e.id)},r(e.id)?"▾":"▸"," ",e.title,s[e.id]>0&&` • ${s[e.id]}`),n.createElement(A,{as:"ul",groupId:e.id,hidden:!r(e.id),className:"accordion-body"},e.items.map(t=>n.createElement("li",{key:t},t))))))))},f=o.memo(h);h.__docgenInfo={description:"",methods:[],displayName:"AccordionExample"};const I=`import React, { useState, memo } from "react";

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
// section of the active match opens when ↑/↓ moves into it.
const AccordionExample = () => {
    const [searchString, setSearchString] = useState("view");
    const [opened, setOpened] = useState<Record<string, boolean>>({});
    const [byGroup, setByGroup] = useState<Record<GroupId, number>>({});

    const toggle = (id: string) =>
        setOpened(prev => ({ ...prev, [id]: !isOpen(id) }));

    const isOpen = (id: string) => opened[id] ?? byGroup[id] > 0;

    const handleActiveChange = (match: Match | null) => {
        if (match) {
            setOpened(prev => ({ ...prev, [match.groupId]: true }));
        }
    };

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
                onActiveChange={handleActiveChange}
            >
                <SearchBar value={searchString} onChange={setSearchString} />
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
`,M={title:"Example/Accordion Example",component:f,parameters:{layout:"centered",...x({"AccordionExample.tsx":I,"SearchBar.tsx":b})},tags:["autodocs"],argTypes:{}},a={args:{}};var d,p,l;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {}
}`,...(l=(p=a.parameters)==null?void 0:p.docs)==null?void 0:l.source}}};const N=["Primary"];export{a as Primary,N as __namedExportsOrder,M as default};
