import{R as e}from"./index-Cp6HKLZC.js";import{f as B}from"./index-CERzeK2C.js";import{H as J,j as K,s as Q}from"./showCode-kR4rlaBw.js";import"./index-DZLKizrv.js";const $={title:"Example/HighlightSearchWrapper",component:J,parameters:{layout:"centered",jsx:K,docs:{source:{transform:Q}}},tags:["autodocs"],argTypes:{searchString:{control:"object",description:'The text to search for. Pass an array to highlight several terms at once, e.g. `["str1", "str2"]`. A `RegExp` is matched as a pattern.'},ignoreCase:{control:"boolean",description:"Ignore letter case when matching."},ignoreAccents:{control:"boolean",description:"Ignore accents: `cafe` also finds `café`."},searchMinLength:{control:{type:"number",min:1},description:"Minimum length of a term before it is searched."},matchAcrossElements:{control:"inline-radio",options:["always","inline","never"],description:"Whether a match can cross element boundaries: always, only within inline elements, or never."},wordMatch:{control:"inline-radio",options:["anywhere","wordStart","word"],description:"Match anywhere, only from the start of a word, or only whole words."},renderer:{control:"inline-radio",options:["span","highlight"],description:'"span" wraps matches in <span> elements; "highlight" uses the CSS Custom Highlight API and does not change the DOM.'},debounceMs:{control:{type:"number",min:0,step:100},description:"Wait this long after the last change of the terms."},ignoreSelector:{control:"text",description:"Subtrees matching this selector are not searched."},spanClassName:{control:"text",description:"Class name of the highlight <span> elements (highlight name with renderer highlight)."},spanStyle:{control:"object",description:"Inline style of the highlight <span> elements (no effect with renderer highlight)."},groupId:{control:"text",description:"Identifies this wrapper in the results (`match.groupId`, `byGroup`)."},as:{control:"text",description:"The element the wrapper renders. Default `div`."},onMatchData:{description:"Called once per search with `{ total, matches, byGroup, current }`."},children:{control:!1}},args:{onMatchData:B()}},r={args:{searchString:"Hello",children:e.createElement("div",null,"Hello World!")}},n={args:{searchString:["Hello","World"],children:e.createElement("div",null,"Hello World! Hello again, wide World.")}},a={args:{searchString:"hello",ignoreCase:!1,children:e.createElement("div",null,"Hello hello HELLO")}},t={args:{searchString:"1.5 (beta)",children:e.createElement("div",null,"Version 1.5 (beta) is out. Version 125 beta is not a match.")}},o={args:{searchString:"quick brown fox",children:e.createElement("div",null,"The ",e.createElement("b",null,"quick")," ",e.createElement("i",null,"brown")," fox jumps over the lazy dog.")}},s={args:{searchString:"view",wordMatch:"word",children:e.createElement("div",null,"View Agents, preview, overview, View")}},i={args:{searchString:"cafe",ignoreAccents:!0,children:e.createElement("div",null,"Café, cafe, CAFÉ, cafeteria")}},c={args:{searchString:["invoice",/\d{4}-\d{2}/],children:e.createElement("div",null,"Invoice 2026-12, paid invoice 2025-01, no. 17")},argTypes:{searchString:{control:!1}}},l={args:{searchString:"World",spanStyle:{background:"gold",borderRadius:3,padding:"0 4px"},children:e.createElement("div",null,"Hello World, wide World")}},d={args:{searchString:"World",renderer:"highlight",children:e.createElement("div",{style:{display:"flex",gap:8}},"Hello World, the DOM stays untouched.")}},h={args:{searchString:"found",children:e.createElement("div",null,e.createElement("p",null,"Searchable: found"),e.createElement("p",{"data-hlsearch-ignore":""},"Ignored: found"))}};var g,p,m;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    searchString: "Hello",
    children: <div>Hello World!</div>
  }
}`,...(m=(p=r.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var u,v,S;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    searchString: ["Hello", "World"],
    children: <div>Hello World! Hello again, wide World.</div>
  }
}`,...(S=(v=n.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var f,w,y;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    searchString: "hello",
    ignoreCase: false,
    children: <div>Hello hello HELLO</div>
  }
}`,...(y=(w=a.parameters)==null?void 0:w.docs)==null?void 0:y.source}}};var b,E,W;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    searchString: "1.5 (beta)",
    children: <div>
                Version 1.5 (beta) is out. Version 125 beta is not a match.
            </div>
  }
}`,...(W=(E=t.parameters)==null?void 0:E.docs)==null?void 0:W.source}}};var H,x,C;o.parameters={...o.parameters,docs:{...(H=o.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    searchString: "quick brown fox",
    children: <div>
                The <b>quick</b> <i>brown</i> fox jumps over the lazy dog.
            </div>
  }
}`,...(C=(x=o.parameters)==null?void 0:x.docs)==null?void 0:C.source}}};var I,M,T;s.parameters={...s.parameters,docs:{...(I=s.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    searchString: "view",
    wordMatch: "word",
    children: <div>View Agents, preview, overview, View</div>
  }
}`,...(T=(M=s.parameters)==null?void 0:M.docs)==null?void 0:T.source}}};var A,R,V;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    searchString: "cafe",
    ignoreAccents: true,
    children: <div>Café, cafe, CAFÉ, cafeteria</div>
  }
}`,...(V=(R=i.parameters)==null?void 0:R.docs)==null?void 0:V.source}}};var j,k,D;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    searchString: ["invoice", /\\d{4}-\\d{2}/],
    children: <div>Invoice 2026-12, paid invoice 2025-01, no. 17</div>
  },
  // The controls can't show a RegExp
  argTypes: {
    searchString: {
      control: false
    }
  }
}`,...(D=(k=c.parameters)==null?void 0:k.docs)==null?void 0:D.source}}};var O,L,q;l.parameters={...l.parameters,docs:{...(O=l.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    searchString: "World",
    spanStyle: {
      background: "gold",
      borderRadius: 3,
      padding: "0 4px"
    },
    children: <div>Hello World, wide World</div>
  }
}`,...(q=(L=l.parameters)==null?void 0:L.docs)==null?void 0:q.source}}};var P,N,z;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    searchString: "World",
    renderer: "highlight",
    children: <div style={{
      display: "flex",
      gap: 8
    }}>
                Hello World, the DOM stays untouched.
            </div>
  }
}`,...(z=(N=d.parameters)==null?void 0:N.docs)==null?void 0:z.source}}};var F,G,_;h.parameters={...h.parameters,docs:{...(F=h.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    searchString: "found",
    children: <div>
                <p>Searchable: found</p>
                <p data-hlsearch-ignore="">Ignored: found</p>
            </div>
  }
}`,...(_=(G=h.parameters)==null?void 0:G.docs)==null?void 0:_.source}}};const ee=["Primary","MultipleTerms","CaseSensitive","SpecialCharacters","NestedElements","WholeWords","IgnoreAccents","RegExpTerms","InlineStyles","HighlightRenderer","ExcludedContent"];export{a as CaseSensitive,h as ExcludedContent,d as HighlightRenderer,i as IgnoreAccents,l as InlineStyles,n as MultipleTerms,o as NestedElements,r as Primary,c as RegExpTerms,t as SpecialCharacters,s as WholeWords,ee as __namedExportsOrder,$ as default};
