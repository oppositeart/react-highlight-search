import{R as e,r as V}from"./index-Cp6HKLZC.js";import{f as E}from"./index-CERzeK2C.js";import{H as o,a as s}from"./HighlightSearchProvider-DIcd-yCW.js";import{u as v}from"./styles-Cevpnhvp.js";import"./index-DZLKizrv.js";const g=()=>{const{total:t,current:r,next:a,prev:c}=v();return e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",disabled:!t,onClick:c},"↑ prev()"),e.createElement("button",{type:"button",disabled:!t,onClick:a},"↓ next()"),e.createElement("span",{className:"match-position","aria-live":"polite"},t?r+1:0," of ",t))},$=()=>e.createElement(e.Fragment,null,e.createElement(s,{as:"section",groupId:"agents"},e.createElement("h4",null,"Agents"),e.createElement("p",null,"View agents, create agents, ",e.createElement("b",null,"vi"),"ew logs")),e.createElement(s,{as:"section",groupId:"reports"},e.createElement("h4",null,"Reports"),e.createElement("p",null,"View reports, export reports, preview"))),U={title:"Example/HighlightSearchProvider",component:o,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{searchString:{control:"object",description:"The text to search for in all wrappers inside. Pass an array for several terms. A `RegExp` is matched as a pattern."},ignoreCase:{control:"boolean"},ignoreAccents:{control:"boolean",description:"Ignore accents: `cafe` also finds `café`."},searchMinLength:{control:{type:"number",min:1}},matchAcrossElements:{control:"inline-radio",options:["always","inline","never"]},wordMatch:{control:"inline-radio",options:["anywhere","wordStart","word"]},renderer:{control:"inline-radio",options:["span","highlight"]},debounceMs:{control:{type:"number",min:0,step:100}},ignoreSelector:{control:"text"},spanClassName:{control:"text",description:"Class of every match, or several separated by spaces."},activeClassName:{control:"text",description:"Added to the active match. Can be several classes too."},spanStyle:{control:"object",description:"Inline style of every match."},activeStyle:{control:"object",description:"Inline style of the active match, on top of `spanStyle`."},scrollToActive:{control:"object",description:'`ScrollIntoViewOptions` for the active match, `false` turns scrolling off. Default `{ block: "nearest" }`.'},onMatchData:{description:"Called once per search with `{ total, matches, byGroup, current }` of all wrappers."},onActiveChange:{description:"Called with the new active match."},children:{control:!1}},args:{searchString:"view",scrollToActive:!1,onMatchData:E(),onActiveChange:E()},render:t=>e.createElement(o,{...t},e.createElement(g,null),e.createElement($,null))},l={},i={args:{spanStyle:{background:"gold",borderRadius:3},activeStyle:{background:"orange",outline:"2px solid orangered"}}},m={args:{spanClassName:"demo-rounded demo-green",activeClassName:"demo-rounded demo-dark demo-bold"}},G=()=>{const{matches:t,current:r,goTo:a}=v();return e.createElement("ol",{className:"match-list"},t.map((c,n)=>e.createElement("li",{key:n},e.createElement("button",{type:"button","aria-current":n===r,onClick:()=>a(n)},"goTo(",n,")")," ","“",c.text,"” in ",c.groupId)))},d={render:t=>e.createElement(o,{...t},e.createElement(G,null),e.createElement($,null))},J=t=>{const[r,a]=V.useState(1);return e.createElement(o,{...t},e.createElement("p",{className:"example-section-note"},"Go to a match in Reports, then change the messages above it. The same match stays active, only its number changes."),e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",onClick:()=>a(r+1)},"Add a message"),e.createElement("button",{type:"button",disabled:!r,onClick:()=>a(r-1)},"Remove a message")),e.createElement(g,null),e.createElement(s,{as:"section",groupId:"messages"},e.createElement("h4",null,"Messages"),e.createElement("ul",null,Array.from({length:r},(c,n)=>e.createElement("li",{key:n},"Message ",n+1,": please view this")))),e.createElement(s,{as:"section",groupId:"reports"},e.createElement("h4",null,"Reports"),e.createElement("p",null,"View reports, export reports, preview")))},p={render:t=>e.createElement(J,{...t})},O=()=>{const{refresh:t}=v();return e.createElement("button",{type:"button",onClick:t},"refresh()")},B=t=>{const[r,a]=V.useState(!1);return e.createElement(o,{...t},e.createElement("p",{className:"example-section-note"},"New content is searched automatically. A change made only by CSS can’t be seen: stack the words, and they are no longer one phrase, but the match stays until you call"," ",e.createElement("code",null,"refresh()"),"."),e.createElement("div",{className:"search-bar"},e.createElement("button",{type:"button",onClick:()=>a(!r)},r?"Put in one line":"Stack the words"),e.createElement(O,null)),e.createElement(g,null),e.createElement("div",{className:r?"demo-stacked":void 0},e.createElement(s,null,e.createElement("span",null,"Hello")," ",e.createElement("span",null,"World"))))},h={args:{searchString:"Hello World"},render:t=>e.createElement(B,{...t})},u={tags:["!autodocs"],args:{scrollToActive:{block:"center",behavior:"smooth"}},render:t=>e.createElement(o,{...t},e.createElement(g,null),e.createElement("div",{className:"demo-scroll-box"},e.createElement(s,null,Array.from({length:40},(r,a)=>e.createElement("p",{key:a},a%8===4?`Line ${a+1}: view this one`:`Line ${a+1}`)))))};var b,S,y;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:"{}",...(y=(S=l.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};var f,C,w;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(w=(C=i.parameters)==null?void 0:C.docs)==null?void 0:w.source}}};var k,N,A;m.parameters={...m.parameters,docs:{...(k=m.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    spanClassName: "demo-rounded demo-green",
    activeClassName: "demo-rounded demo-dark demo-bold"
  }
}`,...(A=(N=m.parameters)==null?void 0:N.docs)==null?void 0:A.source}}};var x,H,R;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: args => <HighlightSearchProvider {...args}>
            <MatchList />
            <Sections />
        </HighlightSearchProvider>
}`,...(R=(H=d.parameters)==null?void 0:H.docs)==null?void 0:R.source}}};var T,M,L;p.parameters={...p.parameters,docs:{...(T=p.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: args => <LiveContentDemo {...args} />
}`,...(L=(M=p.parameters)==null?void 0:M.docs)==null?void 0:L.source}}};var I,P,D;h.parameters={...h.parameters,docs:{...(I=h.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    searchString: "Hello World"
  },
  render: args => <RefreshDemo {...args} />
}`,...(D=(P=h.parameters)==null?void 0:P.docs)==null?void 0:D.source}}};var W,_,j;u.parameters={...u.parameters,docs:{...(W=u.parameters)==null?void 0:W.docs,source:{originalSource:`{
  // Not on the docs page: it would scroll the page when it opens
  tags: ["!autodocs"],
  args: {
    scrollToActive: {
      block: "center",
      behavior: "smooth"
    }
  },
  render: args => <HighlightSearchProvider {...args}>
            <Navigator />
            <div className="demo-scroll-box">
                <HighlightSearchWrapper>
                    {Array.from({
          length: 40
        }, (_, i) => <p key={i}>
                            {i % 8 === 4 ? \`Line \${i + 1}: view this one\` : \`Line \${i + 1}\`}
                        </p>)}
                </HighlightSearchWrapper>
            </div>
        </HighlightSearchProvider>
}`,...(j=(_=u.parameters)==null?void 0:_.docs)==null?void 0:j.source}}};const X=["Navigation","ActiveStyle","SeveralClassNames","JumpToMatch","LiveContent","Refresh","ScrollToActive"];export{i as ActiveStyle,d as JumpToMatch,p as LiveContent,l as Navigation,h as Refresh,u as ScrollToActive,m as SeveralClassNames,X as __namedExportsOrder,U as default};
