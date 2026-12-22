import{R as e,r as w}from"./index-Cp6HKLZC.js";import{f as k}from"./index-CERzeK2C.js";import{H as c,a as o,j as Y,w as Z}from"./showCode-kR4rlaBw.js";import{u as x}from"./styles-CCOrt-yw.js";import"./index-DZLKizrv.js";const i=()=>{const{total:n,current:r,next:t,prev:a}=x();return e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",disabled:!n,onClick:a},"↑ prev()"),e.createElement("button",{type:"button",disabled:!n,onClick:t},"↓ next()"),e.createElement("span",{className:"match-position","aria-live":"polite"},n?r+1:0," of ",n))},S=()=>e.createElement(e.Fragment,null,e.createElement(c,{as:"section",groupId:"agents"},e.createElement("h4",null,"Agents"),e.createElement("p",null,"View agents, create agents, ",e.createElement("b",null,"vi"),"ew logs")),e.createElement(c,{as:"section",groupId:"reports"},e.createElement("h4",null,"Reports"),e.createElement("p",null,"View reports, export reports, preview"))),f=()=>{const{matches:n,current:r,goTo:t}=x();return e.createElement("ol",{className:"match-list"},n.map((a,s)=>e.createElement("li",{key:s},e.createElement("button",{type:"button","aria-current":s===r,onClick:()=>t(s)},"goTo(",s,")")," ","“",a.text,"” in ",a.groupId)))},E=n=>{const[r,t]=w.useState(1);return e.createElement(o,{...n},e.createElement("p",{className:"example-section-note"},"Go to a match in Reports, then change the messages above it. The same match stays active, only its number changes."),e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",onClick:()=>t(r+1)},"Add a message"),e.createElement("button",{type:"button",disabled:!r,onClick:()=>t(r-1)},"Remove a message")),e.createElement(i,null),e.createElement(c,{as:"section",groupId:"messages"},e.createElement("h4",null,"Messages"),e.createElement("ul",null,Array.from({length:r},(a,s)=>e.createElement("li",{key:s},"Message ",s+1,": please view this")))),e.createElement(c,{as:"section",groupId:"reports"},e.createElement("h4",null,"Reports"),e.createElement("p",null,"View reports, export reports, preview")))},X=()=>{const{refresh:n}=x();return e.createElement("button",{type:"button",onClick:n},"refresh()")},R=n=>{const[r,t]=w.useState(!1);return e.createElement(o,{...n},e.createElement("p",{className:"example-section-note"},"New content is searched automatically. A change made only by CSS can’t be seen: stack the words, and they are no longer one phrase, but the match stays until you call"," ",e.createElement("code",null,"refresh()"),"."),e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",onClick:()=>t(!r)},r?"Put in one line":"Stack the words"),e.createElement(X,null)),e.createElement(i,null),e.createElement("div",{className:r?"demo-stacked":void 0},e.createElement(c,null,e.createElement("span",null,"Hello")," ",e.createElement("span",null,"World"))))},b=()=>e.createElement("div",{className:"demo-scroll-box"},e.createElement(c,null,Array.from({length:40},(n,r)=>e.createElement("p",{key:r},r%8===1?`Line ${r+1}: view this one`:`Line ${r+1}`)))),T=n=>{const[r,t]=w.useState("");return e.createElement(o,{...n,searchString:r},e.createElement("p",{className:"example-section-note"},"Type a line, for example ",e.createElement("code",null,"Line 30"),". The box scrolls to the first match while you type."),e.createElement("div",{className:"search-bar"},e.createElement("input",{className:"search-input","aria-label":"Search text",placeholder:"Search...",value:r,onChange:a=>t(a.target.value)})),e.createElement(i,null),e.createElement(b,null))};i.displayName="Navigator";S.displayName="Sections";f.displayName="MatchList";E.displayName="LiveContentDemo";R.displayName="RefreshDemo";b.displayName="LongText";T.displayName="ScrollOnSearchDemo";i.__docgenInfo={description:"",methods:[],displayName:"Navigator"};S.__docgenInfo={description:"",methods:[],displayName:"Sections"};f.__docgenInfo={description:"",methods:[],displayName:"MatchList"};E.__docgenInfo={description:"",methods:[],displayName:"LiveContentDemo",props:{searchString:{required:!0,tsType:{name:"union",raw:"SearchTerm | SearchTerm[]",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]},{name:"Array",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]}],raw:"SearchTerm[]"}]},description:""},activeClassName:{required:!1,tsType:{name:"string"},description:""},activeStyle:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},scrollToActive:{required:!1,tsType:{name:"union",raw:"boolean | ScrollIntoViewOptions",elements:[{name:"boolean"},{name:"ScrollIntoViewOptions"}]},description:""},scrollOnSearch:{required:!1,tsType:{name:"boolean"},description:""},onMatchData:{required:!1,tsType:{name:"signature",type:"function",raw:"(data: SearchResult) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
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
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}},{name:"null"}]},name:"match"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};X.__docgenInfo={description:"",methods:[],displayName:"RefreshButton"};R.__docgenInfo={description:"",methods:[],displayName:"RefreshDemo",props:{searchString:{required:!0,tsType:{name:"union",raw:"SearchTerm | SearchTerm[]",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]},{name:"Array",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]}],raw:"SearchTerm[]"}]},description:""},activeClassName:{required:!1,tsType:{name:"string"},description:""},activeStyle:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},scrollToActive:{required:!1,tsType:{name:"union",raw:"boolean | ScrollIntoViewOptions",elements:[{name:"boolean"},{name:"ScrollIntoViewOptions"}]},description:""},scrollOnSearch:{required:!1,tsType:{name:"boolean"},description:""},onMatchData:{required:!1,tsType:{name:"signature",type:"function",raw:"(data: SearchResult) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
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
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}},{name:"null"}]},name:"match"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};b.__docgenInfo={description:"",methods:[],displayName:"LongText"};T.__docgenInfo={description:"",methods:[],displayName:"ScrollOnSearchDemo",props:{searchString:{required:!0,tsType:{name:"union",raw:"SearchTerm | SearchTerm[]",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]},{name:"Array",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]}],raw:"SearchTerm[]"}]},description:""},activeClassName:{required:!1,tsType:{name:"string"},description:""},activeStyle:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},scrollToActive:{required:!1,tsType:{name:"union",raw:"boolean | ScrollIntoViewOptions",elements:[{name:"boolean"},{name:"ScrollIntoViewOptions"}]},description:""},scrollOnSearch:{required:!1,tsType:{name:"boolean"},description:""},onMatchData:{required:!1,tsType:{name:"signature",type:"function",raw:"(data: SearchResult) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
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
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}},{name:"null"}]},name:"match"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};const ee=`import React, { useState } from "react";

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

// Names for "Show code": the build shortens the function names
Navigator.displayName = "Navigator";
Sections.displayName = "Sections";
MatchList.displayName = "MatchList";
LiveContentDemo.displayName = "LiveContentDemo";
RefreshDemo.displayName = "RefreshDemo";
LongText.displayName = "LongText";
ScrollOnSearchDemo.displayName = "ScrollOnSearchDemo";
`,m=(...n)=>({docs:{source:{transform:Z(ee,n)}}}),oe={title:"Example/HighlightSearchProvider",component:o,parameters:{layout:"centered",jsx:Y,...m("Navigator","Sections")},tags:["autodocs"],argTypes:{searchString:{control:"object",description:"The text to search for in all wrappers inside. Pass an array for several terms. A `RegExp` is matched as a pattern."},ignoreCase:{control:"boolean"},ignoreAccents:{control:"boolean",description:"Ignore accents: `cafe` also finds `café`."},searchMinLength:{control:{type:"number",min:1}},matchAcrossElements:{control:"inline-radio",options:["always","inline","never"]},wordMatch:{control:"inline-radio",options:["anywhere","wordStart","word"]},renderer:{control:"inline-radio",options:["span","highlight"]},debounceMs:{control:{type:"number",min:0,step:100}},ignoreSelector:{control:"text"},spanClassName:{control:"text",description:"Class of every match, or several separated by spaces."},activeClassName:{control:"text",description:"Added to the active match. Can be several classes too."},spanStyle:{control:"object",description:"Inline style of every match."},activeStyle:{control:"object",description:"Inline style of the active match, on top of `spanStyle`."},scrollToActive:{control:"object",description:'`ScrollIntoViewOptions` for `next()`, `prev()` and `goTo()`, `false` turns scrolling off. Default `{ block: "nearest" }`.'},scrollOnSearch:{control:"boolean",description:"Also scroll to the first match of every new search. Default `false`."},onMatchData:{description:"Called once per search with `{ total, matches, byGroup, current }` of all wrappers."},onActiveChange:{description:"Called with the new active match."},children:{control:!1}},args:{searchString:"view",onMatchData:k(),onActiveChange:k()},render:n=>e.createElement(o,{...n},e.createElement(i,null),e.createElement(S,null))},l={},u={args:{spanStyle:{background:"gold",borderRadius:3},activeStyle:{background:"orange",outline:"2px solid orangered"}}},p={args:{spanClassName:"demo-rounded demo-green",activeClassName:"demo-rounded demo-dark demo-bold"}},h={parameters:m("MatchList","Sections"),render:n=>e.createElement(o,{...n},e.createElement(f,null),e.createElement(S,null))},d={parameters:m("Navigator","LiveContentDemo"),render:n=>e.createElement(E,{...n})},g={parameters:m("Navigator","RefreshButton","RefreshDemo"),args:{searchString:"Hello World"},render:n=>e.createElement(R,{...n})},v={parameters:m("Navigator","LongText"),args:{scrollToActive:{block:"nearest",behavior:"smooth"}},render:n=>e.createElement(o,{...n},e.createElement(i,null),e.createElement(b,null))},y={parameters:m("Navigator","LongText","ScrollOnSearchDemo"),args:{searchString:"",scrollOnSearch:!0},render:n=>e.createElement(T,{...n})};var N,I,q;l.parameters={...l.parameters,docs:{...(N=l.parameters)==null?void 0:N.docs,source:{originalSource:"{}",...(q=(I=l.parameters)==null?void 0:I.docs)==null?void 0:q.source}}};var C,H,M;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(M=(H=u.parameters)==null?void 0:H.docs)==null?void 0:M.source}}};var L,A,D;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    spanClassName: "demo-rounded demo-green",
    activeClassName: "demo-rounded demo-dark demo-bold"
  }
}`,...(D=(A=p.parameters)==null?void 0:A.docs)==null?void 0:D.source}}};var P,O,W;h.parameters={...h.parameters,docs:{...(P=h.parameters)==null?void 0:P.docs,source:{originalSource:`{
  parameters: showWith("MatchList", "Sections"),
  render: args => <HighlightSearchProvider {...args}>
            <MatchList />
            <Sections />
        </HighlightSearchProvider>
}`,...(W=(O=h.parameters)==null?void 0:O.docs)==null?void 0:W.source}}};var _,j,G;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`{
  parameters: showWith("Navigator", "LiveContentDemo"),
  render: args => <LiveContentDemo {...args} />
}`,...(G=(j=d.parameters)==null?void 0:j.docs)==null?void 0:G.source}}};var V,B,$;g.parameters={...g.parameters,docs:{...(V=g.parameters)==null?void 0:V.docs,source:{originalSource:`{
  parameters: showWith("Navigator", "RefreshButton", "RefreshDemo"),
  args: {
    searchString: "Hello World"
  },
  render: args => <RefreshDemo {...args} />
}`,...($=(B=g.parameters)==null?void 0:B.docs)==null?void 0:$.source}}};var J,F,z;v.parameters={...v.parameters,docs:{...(J=v.parameters)==null?void 0:J.docs,source:{originalSource:`{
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
}`,...(z=(F=v.parameters)==null?void 0:F.docs)==null?void 0:z.source}}};var K,Q,U;y.parameters={...y.parameters,docs:{...(K=y.parameters)==null?void 0:K.docs,source:{originalSource:`{
  parameters: showWith("Navigator", "LongText", "ScrollOnSearchDemo"),
  args: {
    searchString: "",
    scrollOnSearch: true
  },
  render: args => <ScrollOnSearchDemo {...args} />
}`,...(U=(Q=y.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};const ie=["Navigation","ActiveStyle","SeveralClassNames","JumpToMatch","LiveContent","Refresh","ScrollToActive","ScrollOnSearch"];export{u as ActiveStyle,h as JumpToMatch,d as LiveContent,l as Navigation,g as Refresh,y as ScrollOnSearch,v as ScrollToActive,p as SeveralClassNames,ie as __namedExportsOrder,oe as default};
