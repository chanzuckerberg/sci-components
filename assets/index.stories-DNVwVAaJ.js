import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{dt as i,kt as a,n as o}from"./index.es-yVsw2E0O.js";import{n as s,t as c}from"./Button-CNsnPO40.js";import{n as l,t as u}from"./Tag-s7Xxsoh4.js";import{n as d,t as f}from"./DropdownMenu-XpDW0YHK.js";import{n as p,t as m}from"./AUTOCOMPLETE_SINGLE_COLUMN_OPTIONS-1JPAnlbx.js";import{n as h,t as g}from"./AUTOCOMPLETE_MULTI_COLUMN_OPTIONS-DgLDEC9L.js";var _,v,y,b,x,S,C=e((()=>{h(),p(),_=[`keepSearchOnSelect`,`ClickAwayListenerProps`,`search`,`multiple`,`label`,`groupBy`,`open`,`options`,`title`,`width`,`subTitle`],v=`Github Labels`,y=`bottom-start`,b={none:void 0,section:e=>e.section},x={oneColumn:m,twoColumns:[g[0],g[1]],threeColumns:[g[0],g[1],g[2]]},S=[{name:`Menu Item 1`,section:`Section 1`},{name:`Menu Item 2`,section:`Section 1`},{name:`Menu Item 3`,section:`Section 1`},{name:`Menu Item 4`,section:`Section 2`},{name:`Menu Item 5`,section:`Section 2`},{name:`Menu Item 6`,section:`Section 2`}]})),w,T,E,D=e((()=>{w=t(n()),p(),d(),C(),T=t(r()),E=e=>{let{label:t,multiple:n,options:r=m,search:i,title:a}=e,o=(0,w.useRef)(null),[s,c]=w.useState(null);return(0,w.useEffect)(()=>{setTimeout(()=>{c(o.current)},1)},[o]),(0,T.jsx)(`div`,{style:{margin:`16px 0 0 24px`},ref:o,children:s?(0,T.jsx)(f,{...e,label:t,anchorEl:s,disableCloseOnSelect:!1,multiple:n,options:r,PopperBaseProps:{disablePortal:!1,placement:y},search:i,title:a,getOptionDisabled:e=>e.name===`Type: feature request`}):null})}})),O,k,A,j=e((()=>{l(),C(),D(),O=t(r()),k=t(n()),A=e=>{let t=[void 0,`Sample title text`],n=[!1,!0],r=[!1,!0],i={component:(0,O.jsxs)(`div`,{children:[`Available Labels:`,(0,O.jsxs)(`div`,{style:{marginTop:10},children:[(0,O.jsx)(u,{label:`bug`,sdsStyle:`outline`,color:`negative`}),(0,O.jsx)(u,{label:`feature`,sdsStyle:`outline`,color:`notice`}),(0,O.jsx)(u,{label:`refactor`,sdsStyle:`outline`,color:`neutral`})]})]}),name:`custom 2`,section:`custom component`},a=S.concat(i),o={display:`contents`},s={borderStyle:`solid none none none`,gridColumn:`1 / 3`,justifySelf:`stretch`,paddingTop:10};return(0,O.jsx)(O.Fragment,{children:t.map((e,t)=>(0,O.jsx)(c,{title:e},String(e)+t))});function c({title:e}){return(0,O.jsxs)(`div`,{style:{columnGap:`25px`,display:`inline-grid`,fontFamily:`sans-serif`,marginLeft:`50px`},children:[(0,O.jsxs)(`p`,{style:{fontSize:`2em`,gridColumn:`1 / 3`,marginBottom:10},children:[`Title: `,(0,O.jsx)(`b`,{children:e?`yes`:`no`})]}),n.map(t=>(0,O.jsx)(l,{title:e,search:t},String(t)))]})}function l({title:t,search:n}){let i={...s,borderWidth:`2px`,fontSize:`1.17em`,margin:0},c={margin:`0 300px 475px 0`},l={fontSize:`0.67em`,margin:`10px 0 475px`};return(0,O.jsxs)(`div`,{style:o,children:[(0,O.jsxs)(`p`,{style:i,children:[`Search: `,(0,O.jsx)(`b`,{children:n?`yes`:`no`})]}),r.map((r,i)=>{let o=r?e=>e.section:void 0;return(0,O.jsx)(`div`,{style:c,children:(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{style:l,children:[`Grouped: `,(0,O.jsx)(`b`,{children:r?`yes`:`no`})]}),(0,k.createElement)(E,{...e,groupBy:o,options:a,title:t,search:n,key:String(r),open:!0,width:250})]})},`level-${i})}`)})]})}}})),M,N,P,F=e((()=>{M=t(n()),p(),d(),N=t(r()),P=e=>{let{multiple:t,options:n=m,search:r}=e,i=(0,M.useRef)(null),[a,o]=(0,M.useState)(null),[s,c]=(0,M.useState)(h(!1)),[l,u]=(0,M.useState)(h(!0));return(0,M.useEffect)(()=>{o(i.current)},[]),(0,N.jsx)(`div`,{style:{margin:`16px 0 0 24px`},ref:i,children:a?(0,N.jsx)(f,{label:`Search`,anchorEl:a,open:!0,search:r,multiple:t,value:t?l:s,onChange:p,disableCloseOnSelect:t,options:n,onClickAway:d,groupBy:e=>e.section,width:300,...e}):null});function d(){return t&&c(l)}function p(e,n){return t||c(n),u(n)}function h(e){return e?[]:null}}})),I,L,R,z=e((()=>{o(),I=t(n()),p(),s(),d(),L=t(r()),R=e=>{let{multiple:t,options:n=m,search:r=!1}=e,o=(0,I.useRef)(null),[s,l]=(0,I.useState)(null),[u,d]=(0,I.useState)(y(!1)),[p,h]=(0,I.useState)(y(!0));(0,I.useEffect)(()=>{l(o.current)},[]);let g=()=>(0,L.jsxs)(`div`,{style:{alignItems:`center`,display:`flex`,gap:8},children:[(0,L.jsx)(c,{"aria-label":`More information`,sdsStyle:`minimal`,backgroundOnHover:!1,size:`large`,sdsType:`secondary`,children:(0,L.jsx)(i,{weight:`bold`})}),(0,L.jsx)(c,{"aria-label":`Download`,sdsStyle:`minimal`,backgroundOnHover:!1,size:`large`,sdsType:`secondary`,children:(0,L.jsx)(a,{weight:`bold`})})]});return(0,L.jsx)(`div`,{style:{margin:`16px 0 0 24px`},ref:o,children:s?(0,L.jsx)(f,{...e,label:`Search`,anchorEl:s,open:!0,search:r,multiple:t,headerComponentSlot:g(),value:t?p:u,onChange:v,disableCloseOnSelect:t,options:n,onClickAway:_,groupBy:e=>e.section,width:300}):null});function _(){return t&&d(p)}function v(e,n){return t||d(n),h(n)}function y(e){return e?[]:null}}})),B,V,H,U,W,G,K,q;e((()=>{C(),D(),j(),F(),z(),B=t(r()),V={argTypes:{ClickAwayListenerProps:{control:{type:`object`},description:`Passes props to the MUI ClickAwayListener.`},groupBy:{control:{labels:{none:`No group by`,section:`Group by section names`},type:`select`},description:`Groups menu items according to their assigned section.`,mapping:b,options:Object.keys(b)},keepSearchOnSelect:{control:{type:`boolean`},description:`Maintains a search input when a user selects a menu item (only if multiple selections are allowed via the multiple prop; otherwise the dropdown closes upon selection).`,table:{defaultValue:{summary:`false`}}},label:{control:{type:`text`},description:`The placeholder text of the search input.`,require:!0,table:{defaultValue:{summary:`Search`}}},multiple:{control:{type:`boolean`},description:`Allows user to select multiple menu items; see more in the MUI Autocomplete API.`,table:{defaultValue:{summary:`false`}}},open:{control:{type:`boolean`},description:`Whether the menu is showing. The menu holds no open state of its own, so this and anchorEl are what the opening control sets.`,table:{defaultValue:{summary:`false`}}},options:{control:{labels:{oneColumn:`One Column`,twoColumns:`Two Columns`,threeColumns:`Three Columns`},type:`select`},description:`Required. One object per menu item, each needing at least a name. An option that itself has an options array turns the menu into columns, which changes how it is sized.`,mapping:x,options:Object.keys(x)},search:{control:{type:`boolean`},description:`Provides a search bar at the top of the menu from which users can narrow the list of menu items.`,table:{defaultValue:{summary:`false`}}},title:{control:{type:`text`},description:`Sets a heading for the menu.`},subTitle:{control:{type:`text`},description:`A second line below the header's title. It is only rendered when title is set as well.`},width:{control:{type:`text`},description:`The width of the menu, as a number of pixels or any CSS width. The 160px minimum still applies underneath it, and a menu whose options are laid out in columns ignores this and sizes itself to its content.`,table:{defaultValue:{summary:`160`}}}},component:E,parameters:{a11y:{config:{rules:[{enabled:!1,id:`aria-input-field-name`},{enabled:!1,id:`aria-required-children`},{enabled:!1,id:`aria-required-parent`},{enabled:!1,id:`button-name`},{enabled:!1,id:`color-contrast`},{enabled:!1,id:`list`},{enabled:!1,id:`listitem`}]}}},title:`Components/Dropdowns/DropdownMenu`},H={args:{groupBy:b.section,keepSearchOnSelect:!0,multiple:!0,open:!0,options:x.oneColumn,search:!0,title:v,width:300}},U={args:{groupBy:b.section,keepSearchOnSelect:!0,multiple:!0,open:!0,options:x.threeColumns,search:!0,title:v},parameters:{controls:{exclude:_}},render:e=>(0,B.jsx)(E,{...e})},W={parameters:{controls:{exclude:_},snapshot:{skip:!0}},render:e=>(0,B.jsx)(A,{...e})},G={args:{keepSearchOnSelect:!1,multiple:!0,search:!0,title:v},parameters:{controls:{exclude:_},snapshot:{skip:!0}},render:e=>(0,B.jsx)(P,{"data-testid":`dropdown-menu`,...e})},K={args:{keepSearchOnSelect:!1,multiple:!0,search:!0,title:v},parameters:{controls:{exclude:_.filter(e=>e!==`search`&&e!==`title`)},snapshot:{skip:!0}},render:e=>(0,B.jsx)(R,{...e})},q=[`Default`,`MultiColumn`,`ScreenshotTest`,`Test`,`WithHeaderComponent`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    groupBy: DROPDOWN_MENU_GROUP_BY_OPTIONS.section,
    keepSearchOnSelect: true,
    multiple: true,
    open: true,
    options: DROPDOWN_MENU_DATA_OPTIONS.oneColumn,
    search: true,
    title: DROPDOWN_MENU_LABEL,
    width: 300
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    groupBy: DROPDOWN_MENU_GROUP_BY_OPTIONS.section,
    keepSearchOnSelect: true,
    multiple: true,
    open: true,
    options: DROPDOWN_MENU_DATA_OPTIONS.threeColumns,
    search: true,
    title: DROPDOWN_MENU_LABEL
  },
  parameters: {
    controls: {
      exclude: DROPDOWN_MENU_EXCLUDED_CONTROLS
    }
  },
  render: (args: Args) => <DropdownMenu {...args} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      exclude: DROPDOWN_MENU_EXCLUDED_CONTROLS
    },
    snapshot: {
      skip: true
    }
  },
  render: (args: Args) => <ScreenshotTestDemo {...args} />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    keepSearchOnSelect: false,
    multiple: true,
    search: true,
    title: DROPDOWN_MENU_LABEL
  },
  parameters: {
    controls: {
      exclude: DROPDOWN_MENU_EXCLUDED_CONTROLS
    },
    snapshot: {
      skip: true
    }
  },
  render: (args: Args) => <TestDemo data-testid="dropdown-menu" {...args} />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    keepSearchOnSelect: false,
    multiple: true,
    search: true,
    title: DROPDOWN_MENU_LABEL
  },
  parameters: {
    controls: {
      exclude: DROPDOWN_MENU_EXCLUDED_CONTROLS.filter(control => control !== "search" && control !== "title")
    },
    snapshot: {
      skip: true
    }
  },
  render: (args: Args) => <WithHeaderComponentDemo {...args} />
}`,...K.parameters?.docs?.source}}}}))();export{H as Default,U as MultiColumn,W as ScreenshotTest,G as Test,K as WithHeaderComponent,q as __namedExportsOrder,V as default};