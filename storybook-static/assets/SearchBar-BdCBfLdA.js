import{r as h,R as r}from"./index-Cp6HKLZC.js";import{u as f}from"./useHighlightSearch-ChCpwDjf.js";const b=({range:i})=>{const{top:u,bottom:n,height:m}=i.getBoundingClientRect();return m>0&&u>=0&&n<=window.innerHeight},g=({value:i,onChange:u,onGoToMatch:n,label:m="Search text"})=>{const{total:t,matches:o,current:a,goTo:y}=f(),c=h.useRef(),s=e=>{if(!t)return;const l=o[a],p=b(l)||c.current===l?(a+e+t)%t:a,d=o[p];c.current=d,n==null||n(d),y(p)},v=e=>{e.key==="ArrowDown"||e.key==="Enter"&&!e.shiftKey?(e.preventDefault(),s(1)):(e.key==="ArrowUp"||e.key==="Enter"&&e.shiftKey)&&(e.preventDefault(),s(-1))};return r.createElement("div",{className:"search-bar"},r.createElement("input",{value:i,className:"search-input","aria-label":m,placeholder:"Search...",onChange:e=>u(e.target.value),onKeyDown:v}),r.createElement("span",{className:"match-position","aria-live":"polite"},t?`${a+1} of ${t}`:"0 of 0"),r.createElement("button",{type:"button",disabled:!t,onClick:()=>s(-1),"aria-label":"Previous match"},"↑"),r.createElement("button",{type:"button",disabled:!t,onClick:()=>s(1),"aria-label":"Next match"},"↓"))},S=h.memo(g);g.__docgenInfo={description:"",methods:[],displayName:"SearchBar",props:{value:{required:!0,tsType:{name:"string"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},onGoToMatch:{required:!1,tsType:{name:"signature",type:"function",raw:"(match: Match) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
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
}`,signature:{properties:[{key:"groupId",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"term",value:{name:"union",raw:"string | RegExp",elements:[{name:"string"},{name:"RegExp"}],required:!0}},{key:"termIndex",value:{name:"number",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"range",value:{name:"Range",required:!0}},{key:"spans",value:{name:"Array",elements:[{name:"HTMLSpanElement"}],raw:"HTMLSpanElement[]",required:!0}}]}},name:"match"}],return:{name:"void"}}},description:""},label:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Search text"',computed:!1}}}};export{S};
