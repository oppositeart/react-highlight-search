import{R as e,r as l}from"./index-Cp6HKLZC.js";import{f as N}from"./index-CERzeK2C.js";import{H as o,a as i,j as se,w as oe}from"./styles-CALuyxLK.js";import{u as w}from"./useHighlightSearch-DRPNJPxA.js";import"./index-DZLKizrv.js";const m=()=>{const{total:n,current:t,next:r,prev:a}=w();return e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",disabled:!n,onClick:a},"↑ prev()"),e.createElement("button",{type:"button",disabled:!n,onClick:r},"↓ next()"),e.createElement("span",{className:"match-position","aria-live":"polite"},n?t+1:0," of ",n))},x=()=>e.createElement(e.Fragment,null,e.createElement(o,{as:"section",groupId:"agents"},e.createElement("h4",null,"Agents"),e.createElement("p",null,"View agents, create agents, ",e.createElement("b",null,"vi"),"ew logs")),e.createElement(o,{as:"section",groupId:"reports"},e.createElement("h4",null,"Reports"),e.createElement("p",null,"View reports, export reports, preview"))),R=()=>{const{matches:n,current:t,goTo:r}=w();return e.createElement("ol",{className:"match-list"},n.map((a,s)=>e.createElement("li",{key:s},e.createElement("button",{type:"button","aria-current":s===t,onClick:()=>r(s)},"goTo(",s,")")," ","“",a.text,"” in ",a.groupId)))},T=n=>{const[t,r]=l.useState(1);return e.createElement(i,{...n},e.createElement("p",{className:"example-section-note"},"Go to a match in Reports, then change the messages above it. The same match stays active, only its number changes."),e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",onClick:()=>r(t+1)},"Add a message"),e.createElement("button",{type:"button",disabled:!t,onClick:()=>r(t-1)},"Remove a message")),e.createElement(m,null),e.createElement(o,{as:"section",groupId:"messages"},e.createElement("h4",null,"Messages"),e.createElement("ul",null,Array.from({length:t},(a,s)=>e.createElement("li",{key:s},"Message ",s+1,": please view this")))),e.createElement(o,{as:"section",groupId:"reports"},e.createElement("h4",null,"Reports"),e.createElement("p",null,"View reports, export reports, preview")))},re=()=>{const{refresh:n}=w();return e.createElement("button",{type:"button",onClick:n},"refresh()")},k=n=>{const[t,r]=l.useState(!1);return e.createElement(i,{...n},e.createElement("p",{className:"example-section-note"},"New content is searched automatically. A change made only by CSS can’t be seen: stack the words, and they are no longer one phrase, but the match stays until you call"," ",e.createElement("code",null,"refresh()"),"."),e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",onClick:()=>r(!t)},t?"Put in one line":"Stack the words"),e.createElement(re,null)),e.createElement(m,null),e.createElement("div",{className:t?"demo-stacked":void 0},e.createElement(o,null,e.createElement("span",null,"Hello")," ",e.createElement("span",null,"World"))))},f=()=>e.createElement("div",{className:"demo-scroll-box"},e.createElement(o,null,Array.from({length:40},(n,t)=>e.createElement("p",{key:t},t%8===1?`Line ${t+1}: view this one`:`Line ${t+1}`)))),I=n=>{const[t,r]=l.useState("");return e.createElement(i,{...n,searchString:t},e.createElement("p",{className:"example-section-note"},"Type a line, for example ",e.createElement("code",null,"Line 30"),". The box scrolls to the first match while you type."),e.createElement("div",{className:"search-bar"},e.createElement("input",{className:"search-input","aria-label":"Search text",placeholder:"Search...",value:t,onChange:a=>r(a.target.value)})),e.createElement(m,null),e.createElement(f,null))},q=n=>{const[t,r]=l.useState("view"),[a,s]=l.useState(!0);return e.createElement(i,{...n,searchString:t,onActiveChange:E=>{(E==null?void 0:E.groupId)==="agents"&&s(!0)}},e.createElement("p",{className:"example-section-note"},"Close Agents, which has match 1, and press one of the buttons. Only the first step after a search is different, so start a new search to try again."),e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",onClick:()=>s(!a)},a?"Close Agents":"Open Agents"),e.createElement("button",{type:"button",onClick:()=>r(t==="view"?"create":"view")},"Search for “",t==="view"?"create":"view","”")),e.createElement(ae,null),e.createElement(o,{as:"section",groupId:"agents",hidden:!a},e.createElement("h4",null,"Agents"),e.createElement("p",null,"View agents, create agents")),e.createElement(o,{as:"section",groupId:"reports"},e.createElement("h4",null,"Reports"),e.createElement("p",null,"View reports, create reports")))},ae=()=>{const{total:n,current:t,next:r}=w();return e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",onClick:r},"next()"),e.createElement("button",{type:"button",onClick:()=>r({startAtFirst:!1})},"next(","{ startAtFirst: false }",")"),e.createElement("span",{className:"match-position","aria-live":"polite"},n?t+1:0," of ",n))};m.displayName="Navigator";x.displayName="Sections";R.displayName="MatchList";T.displayName="LiveContentDemo";k.displayName="RefreshDemo";f.displayName="LongText";I.displayName="ScrollOnSearchDemo";q.displayName="StartAtFirstDemo";m.__docgenInfo={description:"",methods:[],displayName:"Navigator"};x.__docgenInfo={description:"",methods:[],displayName:"Sections"};R.__docgenInfo={description:"",methods:[],displayName:"MatchList"};T.__docgenInfo={description:"",methods:[],displayName:"LiveContentDemo",props:{searchString:{required:!0,tsType:{name:"union",raw:"SearchTerm | SearchTerm[]",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]},{name:"Array",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]}],raw:"SearchTerm[]"}]},description:""},activeClassName:{required:!1,tsType:{name:"string"},description:""},activeStyle:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},scrollToActive:{required:!1,tsType:{name:"union",raw:"boolean | ScrollIntoViewOptions",elements:[{name:"boolean"},{name:"ScrollIntoViewOptions"}]},description:""},scrollOnSearch:{required:!1,tsType:{name:"boolean"},description:""},onMatchData:{required:!1,tsType:{name:"signature",type:"function",raw:"(data: SearchResult) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
    // Number of matches, not spans
    total: number;
    // In document order
    matches: Match[];
    // Matches per group, 0 for registered groups without matches
    byGroup: Record<GroupId, number>;
    // Index in matches, -1 when there are none
    current: number;
}`,signature:{properties:[{key:"total",value:{name:"number",required:!0}},{key:"matches",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
    groupId: GroupId;
    // The search term that matched; for a RegExp an equal one,
    // not the same object: use termIndex to tell terms apart
    term: SearchTerm;
    // Its index in searchString after removing duplicates and short terms
    termIndex: number;
    // The matched text
    text: string;
    // Covers the whole match, with any renderer
    range: Range;
    // Renderer "span": one match can be split into several spans; "highlight": []
    spans: HTMLSpanElement[];
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}}],raw:"Match[]",required:!0}},{key:"byGroup",value:{name:"Record",elements:[{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0},{name:"number"}],raw:"Record<GroupId, number>",required:!0}},{key:"current",value:{name:"number",required:!0}}]}},name:"data"}],return:{name:"void"}}},description:""},onActiveChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(match: Match | null) => void",signature:{arguments:[{type:{name:"union",raw:"Match | null",elements:[{name:"signature",type:"object",raw:`{
    groupId: GroupId;
    // The search term that matched; for a RegExp an equal one,
    // not the same object: use termIndex to tell terms apart
    term: SearchTerm;
    // Its index in searchString after removing duplicates and short terms
    termIndex: number;
    // The matched text
    text: string;
    // Covers the whole match, with any renderer
    range: Range;
    // Renderer "span": one match can be split into several spans; "highlight": []
    spans: HTMLSpanElement[];
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}},{name:"null"}]},name:"match"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};re.__docgenInfo={description:"",methods:[],displayName:"RefreshButton"};k.__docgenInfo={description:"",methods:[],displayName:"RefreshDemo",props:{searchString:{required:!0,tsType:{name:"union",raw:"SearchTerm | SearchTerm[]",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]},{name:"Array",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]}],raw:"SearchTerm[]"}]},description:""},activeClassName:{required:!1,tsType:{name:"string"},description:""},activeStyle:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},scrollToActive:{required:!1,tsType:{name:"union",raw:"boolean | ScrollIntoViewOptions",elements:[{name:"boolean"},{name:"ScrollIntoViewOptions"}]},description:""},scrollOnSearch:{required:!1,tsType:{name:"boolean"},description:""},onMatchData:{required:!1,tsType:{name:"signature",type:"function",raw:"(data: SearchResult) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
    // Number of matches, not spans
    total: number;
    // In document order
    matches: Match[];
    // Matches per group, 0 for registered groups without matches
    byGroup: Record<GroupId, number>;
    // Index in matches, -1 when there are none
    current: number;
}`,signature:{properties:[{key:"total",value:{name:"number",required:!0}},{key:"matches",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
    groupId: GroupId;
    // The search term that matched; for a RegExp an equal one,
    // not the same object: use termIndex to tell terms apart
    term: SearchTerm;
    // Its index in searchString after removing duplicates and short terms
    termIndex: number;
    // The matched text
    text: string;
    // Covers the whole match, with any renderer
    range: Range;
    // Renderer "span": one match can be split into several spans; "highlight": []
    spans: HTMLSpanElement[];
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}}],raw:"Match[]",required:!0}},{key:"byGroup",value:{name:"Record",elements:[{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0},{name:"number"}],raw:"Record<GroupId, number>",required:!0}},{key:"current",value:{name:"number",required:!0}}]}},name:"data"}],return:{name:"void"}}},description:""},onActiveChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(match: Match | null) => void",signature:{arguments:[{type:{name:"union",raw:"Match | null",elements:[{name:"signature",type:"object",raw:`{
    groupId: GroupId;
    // The search term that matched; for a RegExp an equal one,
    // not the same object: use termIndex to tell terms apart
    term: SearchTerm;
    // Its index in searchString after removing duplicates and short terms
    termIndex: number;
    // The matched text
    text: string;
    // Covers the whole match, with any renderer
    range: Range;
    // Renderer "span": one match can be split into several spans; "highlight": []
    spans: HTMLSpanElement[];
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}},{name:"null"}]},name:"match"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};f.__docgenInfo={description:"",methods:[],displayName:"LongText"};I.__docgenInfo={description:"",methods:[],displayName:"ScrollOnSearchDemo",props:{searchString:{required:!0,tsType:{name:"union",raw:"SearchTerm | SearchTerm[]",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]},{name:"Array",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]}],raw:"SearchTerm[]"}]},description:""},activeClassName:{required:!1,tsType:{name:"string"},description:""},activeStyle:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},scrollToActive:{required:!1,tsType:{name:"union",raw:"boolean | ScrollIntoViewOptions",elements:[{name:"boolean"},{name:"ScrollIntoViewOptions"}]},description:""},scrollOnSearch:{required:!1,tsType:{name:"boolean"},description:""},onMatchData:{required:!1,tsType:{name:"signature",type:"function",raw:"(data: SearchResult) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
    // Number of matches, not spans
    total: number;
    // In document order
    matches: Match[];
    // Matches per group, 0 for registered groups without matches
    byGroup: Record<GroupId, number>;
    // Index in matches, -1 when there are none
    current: number;
}`,signature:{properties:[{key:"total",value:{name:"number",required:!0}},{key:"matches",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
    groupId: GroupId;
    // The search term that matched; for a RegExp an equal one,
    // not the same object: use termIndex to tell terms apart
    term: SearchTerm;
    // Its index in searchString after removing duplicates and short terms
    termIndex: number;
    // The matched text
    text: string;
    // Covers the whole match, with any renderer
    range: Range;
    // Renderer "span": one match can be split into several spans; "highlight": []
    spans: HTMLSpanElement[];
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}}],raw:"Match[]",required:!0}},{key:"byGroup",value:{name:"Record",elements:[{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0},{name:"number"}],raw:"Record<GroupId, number>",required:!0}},{key:"current",value:{name:"number",required:!0}}]}},name:"data"}],return:{name:"void"}}},description:""},onActiveChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(match: Match | null) => void",signature:{arguments:[{type:{name:"union",raw:"Match | null",elements:[{name:"signature",type:"object",raw:`{
    groupId: GroupId;
    // The search term that matched; for a RegExp an equal one,
    // not the same object: use termIndex to tell terms apart
    term: SearchTerm;
    // Its index in searchString after removing duplicates and short terms
    termIndex: number;
    // The matched text
    text: string;
    // Covers the whole match, with any renderer
    range: Range;
    // Renderer "span": one match can be split into several spans; "highlight": []
    spans: HTMLSpanElement[];
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}},{name:"null"}]},name:"match"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};q.__docgenInfo={description:"",methods:[],displayName:"StartAtFirstDemo",props:{searchString:{required:!0,tsType:{name:"union",raw:"SearchTerm | SearchTerm[]",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]},{name:"Array",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]}],raw:"SearchTerm[]"}]},description:""},activeClassName:{required:!1,tsType:{name:"string"},description:""},activeStyle:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},scrollToActive:{required:!1,tsType:{name:"union",raw:"boolean | ScrollIntoViewOptions",elements:[{name:"boolean"},{name:"ScrollIntoViewOptions"}]},description:""},scrollOnSearch:{required:!1,tsType:{name:"boolean"},description:""},onMatchData:{required:!1,tsType:{name:"signature",type:"function",raw:"(data: SearchResult) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
    // Number of matches, not spans
    total: number;
    // In document order
    matches: Match[];
    // Matches per group, 0 for registered groups without matches
    byGroup: Record<GroupId, number>;
    // Index in matches, -1 when there are none
    current: number;
}`,signature:{properties:[{key:"total",value:{name:"number",required:!0}},{key:"matches",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
    groupId: GroupId;
    // The search term that matched; for a RegExp an equal one,
    // not the same object: use termIndex to tell terms apart
    term: SearchTerm;
    // Its index in searchString after removing duplicates and short terms
    termIndex: number;
    // The matched text
    text: string;
    // Covers the whole match, with any renderer
    range: Range;
    // Renderer "span": one match can be split into several spans; "highlight": []
    spans: HTMLSpanElement[];
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}}],raw:"Match[]",required:!0}},{key:"byGroup",value:{name:"Record",elements:[{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0},{name:"number"}],raw:"Record<GroupId, number>",required:!0}},{key:"current",value:{name:"number",required:!0}}]}},name:"data"}],return:{name:"void"}}},description:""},onActiveChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(match: Match | null) => void",signature:{arguments:[{type:{name:"union",raw:"Match | null",elements:[{name:"signature",type:"object",raw:`{
    groupId: GroupId;
    // The search term that matched; for a RegExp an equal one,
    // not the same object: use termIndex to tell terms apart
    term: SearchTerm;
    // Its index in searchString after removing duplicates and short terms
    termIndex: number;
    // The matched text
    text: string;
    // Covers the whole match, with any renderer
    range: Range;
    // Renderer "span": one match can be split into several spans; "highlight": []
    spans: HTMLSpanElement[];
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}},{name:"null"}]},name:"match"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};ae.__docgenInfo={description:"",methods:[],displayName:"StepButtons"};const ie=`import React, { useState } from "react";

import {
    HighlightSearchProvider,
    HighlightSearchProviderProps,
    HighlightSearchWrapper,
} from "../../components";
import { useHighlightSearch } from "../../hooks/useHighlightSearch";

import "./styles.css";

// Components of the HighlightSearchProvider stories. "Show code" prints
// them from this file.

export const Navigator = () => {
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

export const Sections = () => (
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

export const MatchList = () => {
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

export const LiveContentDemo = (args: HighlightSearchProviderProps) => {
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

export const RefreshButton = () => {
    const { refresh } = useHighlightSearch();

    return (
        <button type="button" onClick={refresh}>
            refresh()
        </button>
    );
};

export const RefreshDemo = (args: HighlightSearchProviderProps) => {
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

export const LongText = () => (
    <div className="demo-scroll-box">
        <HighlightSearchWrapper>
            {Array.from({ length: 40 }, (_, i) => (
                <p key={i}>
                    {i % 8 === 1
                        ? \`Line \${i + 1}: view this one\`
                        : \`Line \${i + 1}\`}
                </p>
            ))}
        </HighlightSearchWrapper>
    </div>
);

export const ScrollOnSearchDemo = (args: HighlightSearchProviderProps) => {
    const [searchString, setSearchString] = useState("");

    return (
        <HighlightSearchProvider {...args} searchString={searchString}>
            <p className="example-section-note">
                Type a line, for example <code>Line 30</code>. The box scrolls
                to the first match while you type.
            </p>
            <div className="search-bar">
                <input
                    className="search-input"
                    aria-label="Search text"
                    placeholder="Search..."
                    value={searchString}
                    onChange={e => setSearchString(e.target.value)}
                />
            </div>
            <Navigator />
            <LongText />
        </HighlightSearchProvider>
    );
};

export const StartAtFirstDemo = (args: HighlightSearchProviderProps) => {
    const [searchString, setSearchString] = useState("view");
    const [isOpen, setIsOpen] = useState(true);

    return (
        <HighlightSearchProvider
            {...args}
            searchString={searchString}
            onActiveChange={match => {
                if (match?.groupId === "agents") {
                    setIsOpen(true);
                }
            }}
        >
            <p className="example-section-note">
                Close Agents, which has match 1, and press one of the buttons.
                Only the first step after a search is different, so start a new
                search to try again.
            </p>
            <div className="search-bar">
                <button type="button" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? "Close Agents" : "Open Agents"}
                </button>
                <button
                    type="button"
                    onClick={() =>
                        setSearchString(
                            searchString === "view" ? "create" : "view",
                        )
                    }
                >
                    Search for “{searchString === "view" ? "create" : "view"}”
                </button>
            </div>
            <StepButtons />
            <HighlightSearchWrapper
                as="section"
                groupId="agents"
                hidden={!isOpen}
            >
                <h4>Agents</h4>
                <p>View agents, create agents</p>
            </HighlightSearchWrapper>
            <HighlightSearchWrapper as="section" groupId="reports">
                <h4>Reports</h4>
                <p>View reports, create reports</p>
            </HighlightSearchWrapper>
        </HighlightSearchProvider>
    );
};

export const StepButtons = () => {
    const { total, current, next } = useHighlightSearch();

    return (
        <div className="search-bar">
            <button type="button" onClick={next}>
                next()
            </button>
            <button type="button" onClick={() => next({ startAtFirst: false })}>
                next({"{ startAtFirst: false }"})
            </button>
            <span className="match-position" aria-live="polite">
                {total ? current + 1 : 0} of {total}
            </span>
        </div>
    );
};

// Names for "Show code": the build shortens the function names
Navigator.displayName = "Navigator";
Sections.displayName = "Sections";
MatchList.displayName = "MatchList";
LiveContentDemo.displayName = "LiveContentDemo";
RefreshDemo.displayName = "RefreshDemo";
LongText.displayName = "LongText";
ScrollOnSearchDemo.displayName = "ScrollOnSearchDemo";
StartAtFirstDemo.displayName = "StartAtFirstDemo";
`,c=(...n)=>({docs:{source:{transform:oe(ie,n)}}}),he={title:"Example/HighlightSearchProvider",component:i,parameters:{layout:"centered",jsx:se,...c("Navigator","Sections")},tags:["autodocs"],argTypes:{searchString:{control:"object",description:"The text to search for in all wrappers inside. Pass an array for several terms. A `RegExp` is matched as a pattern."},ignoreCase:{control:"boolean"},ignoreAccents:{control:"boolean",description:"Ignore accents: `cafe` also finds `café`."},searchMinLength:{control:{type:"number",min:1}},matchAcrossElements:{control:"inline-radio",options:["always","inline","never"]},wordMatch:{control:"inline-radio",options:["anywhere","wordStart","word"]},renderer:{control:"inline-radio",options:["highlight","span"],description:'"highlight" uses the CSS Custom Highlight API, "span" wraps matches in `<span>` tags. Old browsers always get tags. Default "highlight", or "span" with `spanStyle` or `activeStyle`.'},debounceMs:{control:{type:"number",min:0,step:100}},ignoreSelector:{control:"text"},spanClassName:{control:"text",description:"Highlight name (or class, with tags) of every match. Can be several, separated by spaces."},activeClassName:{control:"text",description:"The same for the active match, added to `spanClassName`."},spanStyle:{control:"object",description:"Inline style of every match."},activeStyle:{control:"object",description:"Inline style of the active match, on top of `spanStyle`."},scrollToActive:{control:"object",description:'`ScrollIntoViewOptions` for `next()`, `prev()` and `goTo()`, `false` turns scrolling off. Default `{ block: "nearest" }`.'},scrollOnSearch:{control:"boolean",description:"Also scroll to the first match of every new search. Default `false`."},onMatchData:{description:"Called once per search with `{ total, matches, byGroup, current }` of all wrappers."},onActiveChange:{description:"Called with the new active match."},children:{control:!1}},args:{searchString:"view",onMatchData:N(),onActiveChange:N()},render:n=>e.createElement(i,{...n},e.createElement(m,null),e.createElement(x,null))},u={},p={args:{spanStyle:{background:"gold",borderRadius:3},activeStyle:{background:"orange",outline:"2px solid orangered"}}},h={args:{renderer:"span",spanClassName:"demo-rounded demo-green",activeClassName:"demo-rounded demo-dark demo-bold"}},d={parameters:c("MatchList","Sections"),render:n=>e.createElement(i,{...n},e.createElement(R,null),e.createElement(x,null))},g={parameters:c("Navigator","LiveContentDemo"),render:n=>e.createElement(T,{...n})},S={parameters:c("Navigator","RefreshButton","RefreshDemo"),args:{searchString:"Hello World"},render:n=>e.createElement(k,{...n})},y={parameters:c("Navigator","LongText"),args:{scrollToActive:{block:"nearest",behavior:"smooth"}},render:n=>e.createElement(i,{...n},e.createElement(m,null),e.createElement(f,null))},v={parameters:c("Navigator","LongText","ScrollOnSearchDemo"),args:{searchString:"",scrollOnSearch:!0},render:n=>e.createElement(I,{...n})},b={parameters:c("StepButtons","StartAtFirstDemo"),render:n=>e.createElement(q,{...n})};var C,H,A;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:"{}",...(A=(H=u.parameters)==null?void 0:H.docs)==null?void 0:A.source}}};var M,L,D;p.parameters={...p.parameters,docs:{...(M=p.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    spanStyle: {
      background: "gold",
      borderRadius: 3
    },
    activeStyle: {
      background: "orange",
      outline: "2px solid orangered"
    }
  }
}`,...(D=(L=p.parameters)==null?void 0:L.docs)==null?void 0:D.source}}};var O,P,W;h.parameters={...h.parameters,docs:{...(O=h.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    renderer: "span",
    spanClassName: "demo-rounded demo-green",
    activeClassName: "demo-rounded demo-dark demo-bold"
  }
}`,...(W=(P=h.parameters)==null?void 0:P.docs)==null?void 0:W.source}}};var G,j,_;d.parameters={...d.parameters,docs:{...(G=d.parameters)==null?void 0:G.docs,source:{originalSource:`{
  parameters: showWith("MatchList", "Sections"),
  render: args => <HighlightSearchProvider {...args}>
            <MatchList />
            <Sections />
        </HighlightSearchProvider>
}`,...(_=(j=d.parameters)==null?void 0:j.docs)==null?void 0:_.source}}};var V,F,B;g.parameters={...g.parameters,docs:{...(V=g.parameters)==null?void 0:V.docs,source:{originalSource:`{
  parameters: showWith("Navigator", "LiveContentDemo"),
  render: args => <LiveContentDemo {...args} />
}`,...(B=(F=g.parameters)==null?void 0:F.docs)==null?void 0:B.source}}};var $,J,z;S.parameters={...S.parameters,docs:{...($=S.parameters)==null?void 0:$.docs,source:{originalSource:`{
  parameters: showWith("Navigator", "RefreshButton", "RefreshDemo"),
  args: {
    searchString: "Hello World"
  },
  render: args => <RefreshDemo {...args} />
}`,...(z=(J=S.parameters)==null?void 0:J.docs)==null?void 0:z.source}}};var K,Q,U;y.parameters={...y.parameters,docs:{...(K=y.parameters)==null?void 0:K.docs,source:{originalSource:`{
  parameters: showWith("Navigator", "LongText"),
  args: {
    scrollToActive: {
      block: "nearest",
      behavior: "smooth"
    }
  },
  render: args => <HighlightSearchProvider {...args}>
            <Navigator />
            <LongText />
        </HighlightSearchProvider>
}`,...(U=(Q=y.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};var X,Y,Z;v.parameters={...v.parameters,docs:{...(X=v.parameters)==null?void 0:X.docs,source:{originalSource:`{
  parameters: showWith("Navigator", "LongText", "ScrollOnSearchDemo"),
  args: {
    searchString: "",
    scrollOnSearch: true
  },
  render: args => <ScrollOnSearchDemo {...args} />
}`,...(Z=(Y=v.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,ne,te;b.parameters={...b.parameters,docs:{...(ee=b.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  parameters: showWith("StepButtons", "StartAtFirstDemo"),
  render: args => <StartAtFirstDemo {...args} />
}`,...(te=(ne=b.parameters)==null?void 0:ne.docs)==null?void 0:te.source}}};const de=["Navigation","ActiveStyle","SeveralClassNames","JumpToMatch","LiveContent","Refresh","ScrollToActive","ScrollOnSearch","StartAtFirst"];export{p as ActiveStyle,d as JumpToMatch,g as LiveContent,u as Navigation,S as Refresh,v as ScrollOnSearch,y as ScrollToActive,h as SeveralClassNames,b as StartAtFirst,de as __namedExportsOrder,he as default};
