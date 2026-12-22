import{r as j}from"./index-Cp6HKLZC.js";import{useMDXComponents as d}from"./index--99GJRpy.js";import{ai as m,aj as f}from"./index-DcLuPBLE.js";import{Primary as w}from"./AccordionExample.stories-BDJmBt2c.js";import"./iframe-N1LN56t6.js";import"../sb-preview/runtime.js";import"./index-BeQm5Nye.js";import"./index-D-8MO0q_.js";import"./getPrototypeOf-Dd3z3pme.js";import"./index-Cd_nEWrx.js";import"./index-DrFu-skq.js";import"./styles-CT8IB-8H.js";import"./SearchBar-Bo8gSd2G.js";import"./useHighlightSearch-BS91Vsvl.js";import"./SearchBar-A1-fmYYo.js";var p={exports:{}},t={};/** @license React v16.14.0
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u=j,x=60103;t.Fragment=60107;if(typeof Symbol=="function"&&Symbol.for){var l=Symbol.for;x=l("react.element"),t.Fragment=l("react.fragment")}var y=u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,S=Object.prototype.hasOwnProperty,v={key:!0,ref:!0,__self:!0,__source:!0};function g(s,e,a){var n,h={},i=null,o=null;a!==void 0&&(i=""+a),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(n in e)S.call(e,n)&&!v.hasOwnProperty(n)&&(h[n]=e[n]);if(s&&s.defaultProps)for(n in e=s.defaultProps,e)h[n]===void 0&&(h[n]=e[n]);return{$$typeof:x,type:s,key:i,ref:o,props:h,_owner:y.current}}t.jsx=g;t.jsxs=g;p.exports=t;var r=p.exports;function c(s){const e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...d(),...s.components};return r.jsxs(r.Fragment,{children:[r.jsx(m,{title:"Overview"}),`
`,r.jsx(e.h1,{id:"react-highlight-search",children:"React Highlight Search"}),`
`,r.jsxs(e.p,{children:["Fast search highlighting for React. It finds text anywhere inside your components, highlights it with the ",r.jsx(e.a,{href:"https://developer.mozilla.org/en-US/docs/Web/API/CSS_Custom_Highlight_API",rel:"nofollow",children:"CSS Custom Highlight API"}),", and lets users move between the matches. You wrap your markup and pass a search string, without changing the components inside."]}),`
`,r.jsxs(e.ul,{children:[`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Fast."})," 7,700 matches in 1,100 rows are found and painted in about 30 ms, about twice as fast as with ",r.jsx(e.code,{children:"<span>"})," tags (measured in Chromium). The browser paints the matches itself, so no elements are added."]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Deep."})," Finds text at any nesting level, also when a match is split between elements, like ",r.jsx(e.code,{children:"Hello <b>World</b>"}),"."]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"One search for the whole page."})," Counts the matches in all sections, tabs and accordions, and moves between them with ",r.jsx(e.code,{children:"next()"})," and ",r.jsx(e.code,{children:"prev()"}),"."]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Flexible."})," Several terms with their own colors, ",r.jsx(e.code,{children:"RegExp"}),", whole words, and accents (",r.jsx(e.code,{children:"cafe"})," finds ",r.jsx(e.code,{children:"café"}),")."]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Small."})," 8.6 kB gzipped, with no dependencies besides React. Works with React 16.14 and newer."]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Works in every modern browser."})," Safari and old browsers get ",r.jsx(e.code,{children:"<span>"})," tags automatically."]}),`
`]}),`
`,r.jsx(f,{of:w,sourceState:"none"}),`
`,r.jsx(e.h2,{id:"quick-start",children:"Quick start"}),`
`,r.jsx(e.pre,{children:r.jsx(e.code,{className:"language-bash",children:`npm install react-highlight-search
`})}),`
`,r.jsx(e.pre,{children:r.jsx(e.code,{className:"language-jsx",children:`import { HighlightSearchWrapper } from "react-highlight-search";

<HighlightSearchWrapper searchString="world">
    <p>
        Hello <b>World</b>!
    </p>
</HighlightSearchWrapper>;
`})}),`
`,r.jsxs(e.p,{children:["To search several sections at once, or to move between matches, put the wrappers in a ",r.jsx(e.code,{children:"HighlightSearchProvider"}),":"]}),`
`,r.jsx(e.pre,{children:r.jsx(e.code,{className:"language-jsx",children:`<HighlightSearchProvider searchString={searchString}>
    <SearchBar /> {/* useHighlightSearch(): total, current, next(), prev() */}
    <HighlightSearchWrapper groupId="general">…</HighlightSearchWrapper>
    <HighlightSearchWrapper groupId="security">…</HighlightSearchWrapper>
</HighlightSearchProvider>
`})}),`
`,r.jsx(e.h2,{id:"fast-by-default",children:"Fast by default"}),`
`,r.jsxs(e.ul,{children:[`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"No DOM changes."})," The matches are painted without extra elements, so there is less work for the browser and nothing that can break your layout. ",r.jsx(e.a,{href:"?path=/story/example-highlightsearchwrapper--highlight-renderer",children:"See the story"})]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Tags where they are needed."})," Safari, all iPhone and iPad browsers, and browsers without the API (before Chrome 105 or Firefox 140) get ",r.jsx(e.code,{children:"<span>"})," tags automatically. Safari has the API, but leaves some matches unpainted."]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"You choose the mode."})," ",r.jsx(e.code,{children:'renderer="span"'})," switches to tags, for all sections or for a single one, for example when you want padding or rounded corners. ",r.jsx(e.a,{href:"?path=/story/example-highlightsearchwrapper--span-renderer",children:"See the story"}),", or switch ",r.jsx(e.code,{children:"renderer"})," in the ",r.jsx(e.a,{href:"?path=/docs/example-deep-search-example--docs",children:"deep search example"})]}),`
`]}),`
`,r.jsx(e.h2,{id:"finding-text",children:"Finding text"}),`
`,r.jsxs(e.ul,{children:[`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Deep search."})," Finds text at any nesting level, also when a match is split between elements, like ",r.jsx(e.code,{children:"Hello <b>World</b>"}),". ",r.jsx(e.code,{children:"matchAcrossElements"})," sets how far a match can reach. ",r.jsx(e.a,{href:"?path=/docs/example-deep-search-example--docs",children:"Try it"})]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Several terms."})," Pass an array to search for all of them at once. Each term gets its own name to style, so it can have its own color. ",r.jsx(e.a,{href:"?path=/docs/example-multi-term-search-example--docs",children:"Try it"})]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Patterns."})," Strings are matched literally, so ",r.jsx(e.code,{children:"."})," or ",r.jsx(e.code,{children:"("})," are plain text. Pass a ",r.jsx(e.code,{children:"RegExp"})," to find dates, emails or anything else with a pattern. ",r.jsx(e.a,{href:"?path=/docs/example-regexp-and-accents-example--docs",children:"Try it"})]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Accents."})," With ",r.jsx(e.code,{children:"ignoreAccents"}),", ",r.jsx(e.code,{children:"cafe"})," also finds ",r.jsx(e.code,{children:"café"}),". ",r.jsx(e.a,{href:"?path=/docs/example-regexp-and-accents-example--docs",children:"Try it"})]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Whole words."})," ",r.jsx(e.code,{children:"wordMatch"})," finds only whole words or word starts, in any alphabet. ",r.jsx(e.a,{href:"?path=/story/example-highlightsearchwrapper--whole-words",children:"See the story"})]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Excluded content."})," Anything with ",r.jsx(e.code,{children:"data-hlsearch-ignore"})," is not searched. ",r.jsx(e.a,{href:"?path=/story/example-highlightsearchwrapper--excluded-content",children:"See the story"})]}),`
`]}),`
`,r.jsx(e.h2,{id:"moving-between-matches",children:"Moving between matches"}),`
`,r.jsxs(e.ul,{children:[`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"One search for many sections."})," The provider puts the matches of all wrappers in document order and counts them per section. It works with ",r.jsx(e.a,{href:"?path=/docs/example-accordion-example--docs",children:"accordions"})," and ",r.jsx(e.a,{href:"?path=/docs/example-settings-tabs-example--docs",children:"tabs"}),", also with closed ones, as long as they stay mounted."]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Navigation."})," ",r.jsx(e.code,{children:"next()"}),", ",r.jsx(e.code,{children:"prev()"})," and ",r.jsx(e.code,{children:"goTo()"})," come from the ",r.jsx(e.code,{children:"useHighlightSearch()"})," hook or from a ref. ",r.jsx(e.a,{href:"?path=/story/example-highlightsearchprovider--jump-to-match",children:"See the story"})]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Scrolling."})," ",r.jsx(e.code,{children:"next()"}),", ",r.jsx(e.code,{children:"prev()"})," and ",r.jsx(e.code,{children:"goTo()"})," scroll to the match. A new search doesn't, so the page doesn't jump while the user types. Turn that on with ",r.jsx(e.code,{children:"scrollOnSearch"}),". Set your own options with ",r.jsx(e.code,{children:"scrollToActive"}),", or turn all scrolling off with ",r.jsx(e.code,{children:"false"}),". See ",r.jsx(e.a,{href:"?path=/story/example-highlightsearchprovider--scroll-to-active",children:"scrollToActive"})," and ",r.jsx(e.a,{href:"?path=/story/example-highlightsearchprovider--scroll-on-search",children:"scrollOnSearch"})]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Not skipping match 1."})," After a search, the first ",r.jsx(e.code,{children:"next()"})," goes to match 1 if it isn't visible: off the screen or in a closed section. Turn this off with ",r.jsx(e.code,{children:"startAtFirst: false"}),". ",r.jsx(e.a,{href:"?path=/story/example-highlightsearchprovider--start-at-first",children:"See the story"})]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Changing content."})," Highlights follow the content when it changes, and the active match stays the same when another section changes. ",r.jsx(e.a,{href:"?path=/story/example-highlightsearchprovider--live-content",children:"See the story"})]}),`
`]}),`
`,r.jsx(e.h2,{id:"styling",children:"Styling"}),`
`,r.jsxs(e.ul,{children:[`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"CSS."})," Style the matches with ",r.jsx(e.code,{children:"::highlight(hlsearch-span-el)"}),", or with ",r.jsx(e.code,{children:".hlsearch-span-el"})," when they are tags. Your own classes in ",r.jsx(e.code,{children:"spanClassName"})," and ",r.jsx(e.code,{children:"activeClassName"})," switch to tags, so any CSS works. ",r.jsx(e.a,{href:"?path=/story/example-highlightsearchprovider--several-class-names",children:"See the story"})]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.strong,{children:"Inline styles."})," ",r.jsx(e.code,{children:"spanStyle"})," styles every match, ",r.jsx(e.code,{children:"activeStyle"})," the active one. These need elements, so they switch to tags. ",r.jsx(e.a,{href:"?path=/story/example-highlightsearchprovider--active-style",children:"See the story"})]}),`
`]}),`
`,r.jsx(e.h2,{id:"good-to-know",children:"Good to know"}),`
`,r.jsxs(e.ul,{children:[`
`,r.jsx(e.li,{children:"Works with React 16.14 and newer, and has no dependencies besides React."}),`
`,r.jsxs(e.li,{children:["Works in Next.js: the package is marked with ",r.jsx(e.code,{children:'"use client"'}),"."]}),`
`,r.jsx(e.li,{children:"TypeScript types are included."}),`
`,r.jsxs(e.li,{children:[r.jsx(e.code,{children:"debounceMs"})," waits until the user stops typing, which helps on long pages."]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.code,{children:"wordMatch"})," needs Safari 16.4 or newer."]}),`
`]}),`
`,r.jsx(e.h2,{id:"all-props",children:"All props"}),`
`,r.jsxs(e.p,{children:["See ",r.jsx(e.a,{href:"?path=/docs/example-highlightsearchprovider--docs",children:"HighlightSearchProvider"})," and ",r.jsx(e.a,{href:"?path=/docs/example-highlightsearchwrapper--docs",children:"HighlightSearchWrapper"}),": they list all props, and you can change most of them and see the result. The full documentation is in the ",r.jsx(e.a,{href:"https://github.com/oppositeart/react-highlight-search#readme",rel:"nofollow",children:"README"}),", and the changes from 2.x are in the ",r.jsx(e.a,{href:"https://github.com/oppositeart/react-highlight-search/blob/main/CHANGELOG.md",rel:"nofollow",children:"changelog"}),"."]})]})}function M(s={}){const{wrapper:e}={...d(),...s.components};return e?r.jsx(e,{...s,children:r.jsx(c,{...s})}):c(s)}export{M as default};
