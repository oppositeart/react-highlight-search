import{R as e}from"./index-Cp6HKLZC.js";import{f as U}from"./index-CERzeK2C.js";import{H as X,j as Y,s as Z}from"./styles-B9YNJK80.js";import"./index-DZLKizrv.js";const ae={title:"Example/HighlightSearchWrapper",component:X,parameters:{layout:"centered",jsx:Y,docs:{source:{transform:Z}}},tags:["autodocs"],argTypes:{searchString:{control:"object",description:'The text to search for. Pass an array to highlight several terms at once, e.g. `["str1", "str2"]`. A `RegExp` is matched as a pattern.'},ignoreCase:{control:"boolean",description:"Ignore letter case when matching."},ignoreAccents:{control:"boolean",description:"Ignore accents: `cafe` also finds `café`."},searchMinLength:{control:{type:"number",min:1},description:"Minimum length of a term before it is searched."},matchAcrossElements:{control:"inline-radio",options:["always","inline","never"],description:"Whether a match can cross element boundaries: always, only within inline elements, or never."},wordMatch:{control:"inline-radio",options:["anywhere","wordStart","word"],description:"Match anywhere, only from the start of a word, or only whole words."},renderer:{control:"inline-radio",options:["highlight","span"],description:'"highlight" uses the CSS Custom Highlight API and does not change the DOM. "span" wraps matches in `<span>` tags; old browsers always get them. Default "highlight", or "span" with your own `spanClassName` or `spanStyle`.'},debounceMs:{control:{type:"number",min:0,step:100},description:"Wait this long after the last change of the terms."},ignoreSelector:{control:"text",description:"Subtrees matching this selector are not searched."},spanClassName:{control:"text",description:"Name of the highlights for `::highlight()`, and the class of the `<span>` tags with renderer span."},spanStyle:{control:"object",description:"Inline style of every match. Shows matches in `<span>` tags unless `renderer` is set."},groupId:{control:"text",description:"Identifies this wrapper in the results (`match.groupId`, `byGroup`)."},as:{control:"text",description:"The element the wrapper renders. Default `div`."},onMatchData:{description:"Called once per search with `{ total, matches, byGroup, current }`."},children:{control:!1}},args:{onMatchData:U()}},r={args:{searchString:"Hello",children:e.createElement("div",null,"Hello World!")}},n={args:{searchString:["Hello","World"],children:e.createElement("div",null,"Hello World! Hello again, wide World.")}},a={args:{searchString:"hello",ignoreCase:!1,children:e.createElement("div",null,"Hello hello HELLO")}},s={args:{searchString:"1.5 (beta)",children:e.createElement("div",null,"Version 1.5 (beta) is out. Version 125 beta is not a match.")}},o={args:{searchString:"quick brown fox",children:e.createElement("div",null,"The ",e.createElement("b",null,"quick")," ",e.createElement("i",null,"brown")," fox jumps over the lazy dog.")}},t={args:{searchString:"view",wordMatch:"word",children:e.createElement("div",null,"View Agents, preview, overview, View")}},i={args:{searchString:"cafe",ignoreAccents:!0,children:e.createElement("div",null,"Café, cafe, CAFÉ, cafeteria")}},c={args:{searchString:["invoice",/\d{4}-\d{2}/],children:e.createElement("div",null,"Invoice 2026-12, paid invoice 2025-01, no. 17")},argTypes:{searchString:{control:!1}}},l={args:{searchString:"World",spanStyle:{background:"gold",borderRadius:3,padding:"0 4px"},children:e.createElement("div",null,"Hello World, wide World")}},d={args:{searchString:"World",renderer:"highlight",children:e.createElement("div",{style:{display:"flex",gap:8}},"Hello World, the DOM stays untouched.")}},h={args:{searchString:"World",renderer:"span",spanClassName:"demo-rounded demo-green demo-bold",children:e.createElement("div",null,"Hello World, tags can have padding, rounded corners and bold text.")}},g={args:{searchString:"found",children:e.createElement("div",null,e.createElement("p",null,"Searchable: found"),e.createElement("p",{"data-hlsearch-ignore":""},"Ignored: found"))}};var p,m,u;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    searchString: "Hello",
    children: <div>Hello World!</div>
  }
}`,...(u=(m=r.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var v,S,f;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    searchString: ["Hello", "World"],
    children: <div>Hello World! Hello again, wide World.</div>
  }
}`,...(f=(S=n.parameters)==null?void 0:S.docs)==null?void 0:f.source}}};var w,b,y;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    searchString: "hello",
    ignoreCase: false,
    children: <div>Hello hello HELLO</div>
  }
}`,...(y=(b=a.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};var W,E,H;s.parameters={...s.parameters,docs:{...(W=s.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    searchString: "1.5 (beta)",
    children: <div>
                Version 1.5 (beta) is out. Version 125 beta is not a match.
            </div>
  }
}`,...(H=(E=s.parameters)==null?void 0:E.docs)==null?void 0:H.source}}};var x,C,I;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    searchString: "quick brown fox",
    children: <div>
                The <b>quick</b> <i>brown</i> fox jumps over the lazy dog.
            </div>
  }
}`,...(I=(C=o.parameters)==null?void 0:C.docs)==null?void 0:I.source}}};var M,T,A;t.parameters={...t.parameters,docs:{...(M=t.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    searchString: "view",
    wordMatch: "word",
    children: <div>View Agents, preview, overview, View</div>
  }
}`,...(A=(T=t.parameters)==null?void 0:T.docs)==null?void 0:A.source}}};var R,V,D;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    searchString: "cafe",
    ignoreAccents: true,
    children: <div>Café, cafe, CAFÉ, cafeteria</div>
  }
}`,...(D=(V=i.parameters)==null?void 0:V.docs)==null?void 0:D.source}}};var N,j,k;c.parameters={...c.parameters,docs:{...(N=c.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(k=(j=c.parameters)==null?void 0:j.docs)==null?void 0:k.source}}};var O,L,q;l.parameters={...l.parameters,docs:{...(O=l.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    searchString: "World",
    spanStyle: {
      background: "gold",
      borderRadius: 3,
      padding: "0 4px"
    },
    children: <div>Hello World, wide World</div>
  }
}`,...(q=(L=l.parameters)==null?void 0:L.docs)==null?void 0:q.source}}};var P,z,F;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
}`,...(F=(z=d.parameters)==null?void 0:z.docs)==null?void 0:F.source}}};var G,_,B;h.parameters={...h.parameters,docs:{...(G=h.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    searchString: "World",
    renderer: "span",
    spanClassName: "demo-rounded demo-green demo-bold",
    children: <div>
                Hello World, tags can have padding, rounded corners and bold
                text.
            </div>
  }
}`,...(B=(_=h.parameters)==null?void 0:_.docs)==null?void 0:B.source}}};var J,K,Q;g.parameters={...g.parameters,docs:{...(J=g.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    searchString: "found",
    children: <div>
                <p>Searchable: found</p>
                <p data-hlsearch-ignore="">Ignored: found</p>
            </div>
  }
}`,...(Q=(K=g.parameters)==null?void 0:K.docs)==null?void 0:Q.source}}};const se=["Primary","MultipleTerms","CaseSensitive","SpecialCharacters","NestedElements","WholeWords","IgnoreAccents","RegExpTerms","InlineStyles","HighlightRenderer","SpanRenderer","ExcludedContent"];export{a as CaseSensitive,g as ExcludedContent,d as HighlightRenderer,i as IgnoreAccents,l as InlineStyles,n as MultipleTerms,o as NestedElements,r as Primary,c as RegExpTerms,h as SpanRenderer,s as SpecialCharacters,t as WholeWords,se as __namedExportsOrder,ae as default};
