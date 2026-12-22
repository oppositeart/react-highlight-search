import{a as E,H as S,c as b}from"./showCode-D7YV8uGO.js";import{r as m,R as e}from"./index-Cp6HKLZC.js";import{S as f}from"./SearchBar-Dl39682t.js";import"./styles-CsKqvPb6.js";import{s as R}from"./SearchBar-brPXZyS7.js";const v=[{label:"cafe",search:{text:"cafe",isRegExp:!1}},{label:"lodz",search:{text:"lodz",isRegExp:!1}},{label:"dates",search:{text:"\\d{4}-\\d{2}-\\d{2}",isRegExp:!0}},{label:"emails",search:{text:"[\\w.]+@[\\w.]+\\w",isRegExp:!0}},{label:"capitalized words",search:{text:"\\p{Lu}\\p{L}+",isRegExp:!0,ignoreCase:!1}}],C=({text:r,isRegExp:s,ignoreCase:a})=>{if(!s)return{searchString:r};try{return{searchString:new RegExp(r,a?"iu":"u")}}catch(l){return{searchString:"",error:l.message}}},d=()=>{const[r,s]=m.useState({text:"cafe",isRegExp:!1,ignoreCase:!0,ignoreAccents:!0}),a=n=>s(t=>({...t,...n})),{searchString:l,error:i}=C(r),o=(n,t,x=!1)=>e.createElement("div",null,e.createElement("label",{htmlFor:`pattern-${n}`},t),e.createElement("input",{type:"checkbox",id:`pattern-${n}`,checked:r[n],disabled:x,onChange:u=>a({[n]:u.target.checked})}));return e.createElement("div",{className:"main-wrapper"},e.createElement("h3",null,"RegExp and accents"),e.createElement("p",null,"Text is matched literally, and ",e.createElement("code",null,"ignoreAccents")," makes"," ",e.createElement("code",null,"cafe")," find “café”. Switch to RegExp to search for a pattern; it uses its own flags."),e.createElement(E,{searchString:l,ignoreCase:r.ignoreCase,ignoreAccents:r.ignoreAccents,scrollToActive:!1},e.createElement("div",{className:"controls"},e.createElement(f,{value:r.text,onChange:n=>a({text:n}),label:"Text or pattern"}),e.createElement("div",{className:"control-box"},e.createElement("div",{className:"header"},"Options"),o("isRegExp","RegExp"),o("ignoreCase","Ignore case"),o("ignoreAccents","ignoreAccents",r.isRegExp))),e.createElement("div",{className:"search-bar"},"Try:",v.map(({label:n,search:t})=>e.createElement("button",{key:n,type:"button",onClick:()=>a({ignoreCase:!0,...t})},n))),i&&e.createElement("div",{className:"no-matches"},i),e.createElement(S,null,e.createElement("ul",null,e.createElement("li",null,"Café Central, opened 2024-03-15"),e.createElement("li",null,"Cafe in Łódź, moved on 2025-11-02, write to"," ",e.createElement("b",null,"lodz"),"@example.com"),e.createElement("li",null,"CAFÉ Đà Nẵng, info@cafe.example.com"),e.createElement("li",null,"Smörgåsbord and crème brûlée, 2026-01-20")))))},y=m.memo(d);d.__docgenInfo={description:"",methods:[],displayName:"PatternSearchExample"};const w=`import React, { memo, useState } from "react";

import {
    HighlightSearchProvider,
    HighlightSearchWrapper,
} from "../../components";
import { SearchStringType } from "../../types";

import SearchBar from "./SearchBar";

import "./styles.css";

type Search = {
    text: string;
    isRegExp: boolean;
    ignoreCase: boolean;
    ignoreAccents: boolean;
};

const PRESETS: { label: string; search: Partial<Search> }[] = [
    { label: "cafe", search: { text: "cafe", isRegExp: false } },
    { label: "lodz", search: { text: "lodz", isRegExp: false } },
    {
        label: "dates",
        search: { text: "\\\\d{4}-\\\\d{2}-\\\\d{2}", isRegExp: true },
    },
    { label: "emails", search: { text: "[\\\\w.]+@[\\\\w.]+\\\\w", isRegExp: true } },
    {
        label: "capitalized words",
        search: { text: "\\\\p{Lu}\\\\p{L}+", isRegExp: true, ignoreCase: false },
    },
];

// A pattern is invalid while it is being typed, e.g. "(a"
const toSearchString = ({
    text,
    isRegExp,
    ignoreCase,
}: Search): { searchString: SearchStringType; error?: string } => {
    if (!isRegExp) {
        return { searchString: text };
    }
    try {
        return { searchString: new RegExp(text, ignoreCase ? "iu" : "u") };
    } catch (error) {
        return { searchString: "", error: (error as Error).message };
    }
};

const PatternSearchExample = () => {
    const [search, setSearch] = useState<Search>({
        text: "cafe",
        isRegExp: false,
        ignoreCase: true,
        ignoreAccents: true,
    });
    const update = (change: Partial<Search>) =>
        setSearch(current => ({ ...current, ...change }));

    const { searchString, error } = toSearchString(search);

    const checkbox = (
        key: "isRegExp" | "ignoreCase" | "ignoreAccents",
        label: string,
        disabled = false,
    ) => (
        <div>
            <label htmlFor={\`pattern-\${key}\`}>{label}</label>
            <input
                type="checkbox"
                id={\`pattern-\${key}\`}
                checked={search[key]}
                disabled={disabled}
                onChange={e => update({ [key]: e.target.checked })}
            />
        </div>
    );

    return (
        <div className="main-wrapper">
            <h3>RegExp and accents</h3>
            <p>
                Text is matched literally, and <code>ignoreAccents</code> makes{" "}
                <code>cafe</code> find “café”. Switch to RegExp to search for a
                pattern; it uses its own flags.
            </p>
            <HighlightSearchProvider
                searchString={searchString}
                ignoreCase={search.ignoreCase}
                ignoreAccents={search.ignoreAccents}
                scrollToActive={false}
            >
                <div className="controls">
                    <SearchBar
                        value={search.text}
                        onChange={text => update({ text })}
                        label="Text or pattern"
                    />
                    <div className="control-box">
                        <div className="header">Options</div>
                        {checkbox("isRegExp", "RegExp")}
                        {checkbox("ignoreCase", "Ignore case")}
                        {checkbox(
                            "ignoreAccents",
                            "ignoreAccents",
                            search.isRegExp,
                        )}
                    </div>
                </div>
                <div className="search-bar">
                    Try:
                    {PRESETS.map(({ label, search: preset }) => (
                        <button
                            key={label}
                            type="button"
                            onClick={() =>
                                update({ ignoreCase: true, ...preset })
                            }
                        >
                            {label}
                        </button>
                    ))}
                </div>
                {error && <div className="no-matches">{error}</div>}
                <HighlightSearchWrapper>
                    <ul>
                        <li>Café Central, opened 2024-03-15</li>
                        <li>
                            Cafe in Łódź, moved on 2025-11-02, write to{" "}
                            <b>lodz</b>@example.com
                        </li>
                        <li>CAFÉ Đà Nẵng, info@cafe.example.com</li>
                        <li>Smörgåsbord and crème brûlée, 2026-01-20</li>
                    </ul>
                </HighlightSearchWrapper>
            </HighlightSearchProvider>
        </div>
    );
};

export default memo(PatternSearchExample);
`,H={title:"Example/RegExp and Accents Example",component:y,parameters:{layout:"centered",...b({"PatternSearchExample.tsx":w,"SearchBar.tsx":R})},tags:["autodocs"],argTypes:{}},c={args:{}};var g,h,p;c.parameters={...c.parameters,docs:{...(g=c.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {}
}`,...(p=(h=c.parameters)==null?void 0:h.docs)==null?void 0:p.source}}};const z=["Primary"];export{c as Primary,z as __namedExportsOrder,H as default};
