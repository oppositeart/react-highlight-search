import{R as e,r as J}from"./index-Cp6HKLZC.js";import{f as E}from"./index-CERzeK2C.js";import{H as s,a as o,j as z,w as K}from"./showCode-DT3WKeWL.js";import{u as b}from"./styles-DNztKHWG.js";import"./index-DZLKizrv.js";const i=()=>{const{total:n,current:t,next:r,prev:c}=b();return e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",disabled:!n,onClick:c},"↑ prev()"),e.createElement("button",{type:"button",disabled:!n,onClick:r},"↓ next()"),e.createElement("span",{className:"match-position","aria-live":"polite"},n?t+1:0," of ",n))},y=()=>e.createElement(e.Fragment,null,e.createElement(s,{as:"section",groupId:"agents"},e.createElement("h4",null,"Agents"),e.createElement("p",null,"View agents, create agents, ",e.createElement("b",null,"vi"),"ew logs")),e.createElement(s,{as:"section",groupId:"reports"},e.createElement("h4",null,"Reports"),e.createElement("p",null,"View reports, export reports, preview"))),S=()=>{const{matches:n,current:t,goTo:r}=b();return e.createElement("ol",{className:"match-list"},n.map((c,a)=>e.createElement("li",{key:a},e.createElement("button",{type:"button","aria-current":a===t,onClick:()=>r(a)},"goTo(",a,")")," ","“",c.text,"” in ",c.groupId)))},w=n=>{const[t,r]=J.useState(1);return e.createElement(o,{...n},e.createElement("p",{className:"example-section-note"},"Go to a match in Reports, then change the messages above it. The same match stays active, only its number changes."),e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",onClick:()=>r(t+1)},"Add a message"),e.createElement("button",{type:"button",disabled:!t,onClick:()=>r(t-1)},"Remove a message")),e.createElement(i,null),e.createElement(s,{as:"section",groupId:"messages"},e.createElement("h4",null,"Messages"),e.createElement("ul",null,Array.from({length:t},(c,a)=>e.createElement("li",{key:a},"Message ",a+1,": please view this")))),e.createElement(s,{as:"section",groupId:"reports"},e.createElement("h4",null,"Reports"),e.createElement("p",null,"View reports, export reports, preview")))},F=()=>{const{refresh:n}=b();return e.createElement("button",{type:"button",onClick:n},"refresh()")},f=n=>{const[t,r]=J.useState(!1);return e.createElement(o,{...n},e.createElement("p",{className:"example-section-note"},"New content is searched automatically. A change made only by CSS can’t be seen: stack the words, and they are no longer one phrase, but the match stays until you call"," ",e.createElement("code",null,"refresh()"),"."),e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",onClick:()=>r(!t)},t?"Put in one line":"Stack the words"),e.createElement(F,null)),e.createElement(i,null),e.createElement("div",{className:t?"demo-stacked":void 0},e.createElement(s,null,e.createElement("span",null,"Hello")," ",e.createElement("span",null,"World"))))},x=()=>e.createElement("div",{className:"demo-scroll-box"},e.createElement(s,null,Array.from({length:40},(n,t)=>e.createElement("p",{key:t},t%8===1?`Line ${t+1}: view this one`:`Line ${t+1}`))));i.displayName="Navigator";y.displayName="Sections";S.displayName="MatchList";w.displayName="LiveContentDemo";f.displayName="RefreshDemo";x.displayName="LongText";i.__docgenInfo={description:"",methods:[],displayName:"Navigator"};y.__docgenInfo={description:"",methods:[],displayName:"Sections"};S.__docgenInfo={description:"",methods:[],displayName:"MatchList"};w.__docgenInfo={description:"",methods:[],displayName:"LiveContentDemo",props:{searchString:{required:!0,tsType:{name:"union",raw:"SearchTerm | SearchTerm[]",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]},{name:"Array",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]}],raw:"SearchTerm[]"}]},description:""},activeClassName:{required:!1,tsType:{name:"string"},description:""},activeStyle:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},scrollToActive:{required:!1,tsType:{name:"union",raw:"boolean | ScrollIntoViewOptions",elements:[{name:"boolean"},{name:"ScrollIntoViewOptions"}]},description:""},onMatchData:{required:!1,tsType:{name:"signature",type:"function",raw:"(data: SearchResult) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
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
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}},{name:"null"}]},name:"match"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};F.__docgenInfo={description:"",methods:[],displayName:"RefreshButton"};f.__docgenInfo={description:"",methods:[],displayName:"RefreshDemo",props:{searchString:{required:!0,tsType:{name:"union",raw:"SearchTerm | SearchTerm[]",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]},{name:"Array",elements:[{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}]}],raw:"SearchTerm[]"}]},description:""},activeClassName:{required:!1,tsType:{name:"string"},description:""},activeStyle:{required:!1,tsType:{name:"ReactCSSProperties",raw:"React.CSSProperties"},description:""},scrollToActive:{required:!1,tsType:{name:"union",raw:"boolean | ScrollIntoViewOptions",elements:[{name:"boolean"},{name:"ScrollIntoViewOptions"}]},description:""},onMatchData:{required:!1,tsType:{name:"signature",type:"function",raw:"(data: SearchResult) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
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
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}},{name:"null"}]},name:"match"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};x.__docgenInfo={description:"",methods:[],displayName:"LongText"};const Q=`import React, { useState } from "react";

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

// Names for "Show code": the build shortens the function names
Navigator.displayName = "Navigator";
Sections.displayName = "Sections";
MatchList.displayName = "MatchList";
LiveContentDemo.displayName = "LiveContentDemo";
RefreshDemo.displayName = "RefreshDemo";
LongText.displayName = "LongText";
`,m=(...n)=>({docs:{source:{transform:K(Q,n)}}}),ne={title:"Example/HighlightSearchProvider",component:o,parameters:{layout:"centered",jsx:z,...m("Navigator","Sections")},tags:["autodocs"],argTypes:{searchString:{control:"object",description:"The text to search for in all wrappers inside. Pass an array for several terms. A `RegExp` is matched as a pattern."},ignoreCase:{control:"boolean"},ignoreAccents:{control:"boolean",description:"Ignore accents: `cafe` also finds `café`."},searchMinLength:{control:{type:"number",min:1}},matchAcrossElements:{control:"inline-radio",options:["always","inline","never"]},wordMatch:{control:"inline-radio",options:["anywhere","wordStart","word"]},renderer:{control:"inline-radio",options:["span","highlight"]},debounceMs:{control:{type:"number",min:0,step:100}},ignoreSelector:{control:"text"},spanClassName:{control:"text",description:"Class of every match, or several separated by spaces."},activeClassName:{control:"text",description:"Added to the active match. Can be several classes too."},spanStyle:{control:"object",description:"Inline style of every match."},activeStyle:{control:"object",description:"Inline style of the active match, on top of `spanStyle`."},scrollToActive:{control:"object",description:'`ScrollIntoViewOptions` for `next()`, `prev()` and `goTo()`, `false` turns scrolling off. Default `{ block: "nearest" }`.'},onMatchData:{description:"Called once per search with `{ total, matches, byGroup, current }` of all wrappers."},onActiveChange:{description:"Called with the new active match."},children:{control:!1}},args:{searchString:"view",onMatchData:E(),onActiveChange:E()},render:n=>e.createElement(o,{...n},e.createElement(i,null),e.createElement(y,null))},l={},u={args:{spanStyle:{background:"gold",borderRadius:3},activeStyle:{background:"orange",outline:"2px solid orangered"}}},p={args:{spanClassName:"demo-rounded demo-green",activeClassName:"demo-rounded demo-dark demo-bold"}},d={parameters:m("MatchList","Sections"),render:n=>e.createElement(o,{...n},e.createElement(S,null),e.createElement(y,null))},h={parameters:m("Navigator","LiveContentDemo"),render:n=>e.createElement(w,{...n})},g={parameters:m("Navigator","RefreshButton","RefreshDemo"),args:{searchString:"Hello World"},render:n=>e.createElement(f,{...n})},v={parameters:m("Navigator","LongText"),args:{scrollToActive:{block:"nearest",behavior:"smooth"}},render:n=>e.createElement(o,{...n},e.createElement(i,null),e.createElement(x,null))};var R,k,N;l.parameters={...l.parameters,docs:{...(R=l.parameters)==null?void 0:R.docs,source:{originalSource:"{}",...(N=(k=l.parameters)==null?void 0:k.docs)==null?void 0:N.source}}};var T,I,C;u.parameters={...u.parameters,docs:{...(T=u.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
}`,...(C=(I=u.parameters)==null?void 0:I.docs)==null?void 0:C.source}}};var q,H,M;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    spanClassName: "demo-rounded demo-green",
    activeClassName: "demo-rounded demo-dark demo-bold"
  }
}`,...(M=(H=p.parameters)==null?void 0:H.docs)==null?void 0:M.source}}};var L,A,P;d.parameters={...d.parameters,docs:{...(L=d.parameters)==null?void 0:L.docs,source:{originalSource:`{
  parameters: showWith("MatchList", "Sections"),
  render: args => <HighlightSearchProvider {...args}>
            <MatchList />
            <Sections />
        </HighlightSearchProvider>
}`,...(P=(A=d.parameters)==null?void 0:A.docs)==null?void 0:P.source}}};var D,W,_;h.parameters={...h.parameters,docs:{...(D=h.parameters)==null?void 0:D.docs,source:{originalSource:`{
  parameters: showWith("Navigator", "LiveContentDemo"),
  render: args => <LiveContentDemo {...args} />
}`,...(_=(W=h.parameters)==null?void 0:W.docs)==null?void 0:_.source}}};var j,G,V;g.parameters={...g.parameters,docs:{...(j=g.parameters)==null?void 0:j.docs,source:{originalSource:`{
  parameters: showWith("Navigator", "RefreshButton", "RefreshDemo"),
  args: {
    searchString: "Hello World"
  },
  render: args => <RefreshDemo {...args} />
}`,...(V=(G=g.parameters)==null?void 0:G.docs)==null?void 0:V.source}}};var B,O,$;v.parameters={...v.parameters,docs:{...(B=v.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...($=(O=v.parameters)==null?void 0:O.docs)==null?void 0:$.source}}};const te=["Navigation","ActiveStyle","SeveralClassNames","JumpToMatch","LiveContent","Refresh","ScrollToActive"];export{u as ActiveStyle,d as JumpToMatch,h as LiveContent,l as Navigation,g as Refresh,v as ScrollToActive,p as SeveralClassNames,te as __namedExportsOrder,ne as default};
