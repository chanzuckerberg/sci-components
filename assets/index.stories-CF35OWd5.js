import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{_n as i,io as a,ro as o,vr as s}from"./iframe-CFCsljY7.js";import{bt as c,n as l}from"./index.es-Bn1abwob.js";import{n as u,o as d}from"./utils-D15FvD48.js";import{n as f,t as p}from"./MenuItem-CQEuEy_2.js";import{r as m,t as h}from"./src-Cgi7UyMp.js";import{n as g,t as _}from"./customSvgIcon-DIIKi9IT.js";var v,y,b,x,S,C,w,T,E,D,O=e((()=>{h(),l(),g(),v=t(r()),y=[`name`,`column`,`disabled`,`isMultiSelect`,`icon`,`sdsStyle`,`selected`],b={gear:(0,v.jsx)(c,{weight:`bold`},`gear`),sparkles:(0,v.jsx)(m,{weight:`bold`},`sparkles`),customSvgIcon:(0,v.jsx)(_,{sx:{height:14,width:14}},`customSvgIcon`)},x=[!1,!0],S=[`determinate`,`indeterminate`],C=[void 0,`123`],w=[void 0,(0,v.jsx)(c,{weight:`bold`},`gear`)],T=[!1,!0],E=[!1,!0],D=[`default`,`hover`,`active`,`focus`]})),k,A=e((()=>{a(),k=o(`div`,{target:`e1d4dpqk0`})({name:`xu0q36`,styles:`width:250px`})})),j,M,N=e((()=>{i(),f(),A(),j=t(r()),M=e=>{let{name:t}=e;return(0,j.jsx)(k,{children:(0,j.jsx)(s,{disablePadding:!0,children:(0,j.jsx)(p,{"data-testid":`MenuItem`,...e,children:t})})})}})),P,F,I,L=e((()=>{i(),O(),f(),P=t(r()),F=t(n()),I=e=>{let t={display:`contents`},n={borderStyle:`solid none none none`,gridColumn:`1 / 6`,justifySelf:`stretch`,paddingTop:10};return(0,P.jsx)(P.Fragment,{children:x.map(e=>(0,P.jsx)(r,{isMultiSelect:e},String(e)))});function r({isMultiSelect:e}){return(0,P.jsxs)(`div`,{style:{columnGap:`20px`,display:`inline-grid`,fontFamily:`sans-serif`,marginRight:`50px`},children:[(0,P.jsxs)(`p`,{style:{fontSize:`2em`,gridColumn:`1 / 6`,marginBottom:10},children:[`Multi-select: `,(0,P.jsx)(`b`,{children:e?`yes`:`no`})]}),C.map(t=>(0,P.jsx)(i,{isMultiSelect:e,column:t},String(t)))]})}function i({isMultiSelect:e,column:r}){let i={...n,alignSelf:`end`,borderWidth:`3px`,fontSize:`1.17em`,margin:`0 0 15px 0`};return(0,P.jsxs)(`div`,{style:t,children:[(0,P.jsxs)(`p`,{style:i,children:[`Column: `,(0,P.jsx)(`b`,{children:r?`yes`:`no`})]}),w.map(t=>(0,P.jsx)(a,{isMultiSelect:e,column:r,icon:t},t?`icon`:`no-icon`))]})}function a({isMultiSelect:e,column:r,icon:i}){let a={...n,alignSelf:`end`,borderWidth:`2px`,fontSize:`1em`,margin:`0 0 15px 0`};return(0,P.jsxs)(`div`,{style:t,children:[(0,P.jsxs)(`p`,{style:a,children:[`Icon: `,(0,P.jsx)(`b`,{children:i?`yes`:`no`})]}),T.map(t=>(0,P.jsx)(o,{isMultiSelect:e,column:r,icon:i,selected:t},String(t)))]})}function o({isMultiSelect:e,column:r,icon:i,selected:a}){let o={...n,alignSelf:`end`,borderWidth:`1px`,fontSize:`0.83em`,margin:`0 0 10px 0`};return(0,P.jsxs)(`div`,{style:t,children:[(0,P.jsxs)(`p`,{style:o,children:[`Selected: `,(0,P.jsx)(`b`,{children:a?`true`:`false`})]}),S.map(t=>(0,P.jsx)(c,{isMultiSelect:e,column:r,icon:i,selected:a,sdsStyle:t},String(t)))]})}function c({isMultiSelect:e,column:r,icon:i,selected:a,sdsStyle:o}){let s={...n,alignSelf:`end`,borderWidth:`1px`,fontSize:`0.83em`,margin:`0 0 10px 0`};return(0,P.jsxs)(`div`,{style:t,children:[(0,P.jsxs)(`p`,{style:s,children:[`SdsStyle: `,(0,P.jsx)(`b`,{children:o})]}),E.map(t=>(0,P.jsx)(l,{isMultiSelect:e,column:r,icon:i,selected:a,sdsStyle:o,disabled:t},String(t)))]})}function l({isMultiSelect:n,column:r,icon:i,selected:a,sdsStyle:o,disabled:c}){let l={marginBottom:20},u={fontSize:`0.67em`,margin:`10px 0 20px 0`};return(0,P.jsx)(`div`,{style:t,children:D.map(t=>(0,P.jsx)(s,{role:`menu`,component:`div`,disablePadding:!0,style:l,children:(c===!1||c===!0&&t==="default")&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`p`,{style:u,children:[c?`Disabled: `:`State: `,(0,P.jsx)(`b`,{children:c?`true`:t})]}),(0,F.createElement)(p,{...e,"data-testid":`menu-item`,isMultiSelect:n,column:r,icon:i,selected:a,sdsStyle:o,disabled:c,className:`pseudo-${t}`,key:t},`Name`)]})},t))})}}})),R,z,B,V,H,U,W;e((()=>{O(),N(),L(),d(),R=t(r()),z={argTypes:{column:{control:{type:`text`},description:`The column prop determines the content displayed in the right column of the menu item. This content can be customized to provide additional information or context for the menu item.`},disabled:{control:{type:`boolean`},description:"If `true`, the component is disabled.",table:{defaultValue:{summary:`false`}}},icon:{control:{labels:{gear:`Phosphor Gear`,sparkles:`@czi-sds/icons Sparkles`,customSvgIcon:`Custom SVG Icon`},type:`select`},description:"The icon shown at the start of the item, usually a Phosphor or `@czi-sds/icons` icon. The item draws it at its own size, in blue unless the icon sets a `color`.",mapping:b,options:Object.keys(b)},isMultiSelect:{control:{type:`boolean`},description:`When true, designates that the menu item supports multi-select functionality.`,table:{defaultValue:{summary:`false`}}},name:{control:{type:`text`},description:`Story-only: the item's text, which the story renders as the MenuItem's children.`},sdsStyle:{control:{type:u},description:`Determines the style of the menu item, whether it is determinate or indeterminate.`,options:[`determinate`,`indeterminate`],table:{defaultValue:{summary:`determinate`}}},sdsType:{control:{type:u},description:`An "action" item leaves out the selection mark at its start, for a menu whose items run a command rather than choose a value.`,options:[`default`,`action`],table:{defaultValue:{summary:`default`}}},selected:{control:{type:`boolean`},description:"If `true`, the component is selected.",table:{defaultValue:{summary:`false`}}}},component:M,parameters:{a11y:{config:{rules:[{enabled:!1,id:`aria-required-parent`}]}}},title:`Components/Dropdowns/MenuItem`},B={args:{column:`123,456`,disabled:!1,isMultiSelect:!1,name:`Text here`,sdsStyle:`determinate`,sdsType:`default`,selected:!1}},V={args:{column:`123,456`,disabled:!1,isMultiSelect:!1,name:`Text here`,sdsStyle:`determinate`,sdsType:`action`,selected:!1}},H={args:{name:`Text here`},parameters:{controls:{exclude:y},snapshot:{skip:!0}},render:e=>(0,R.jsx)(I,{...e})},U={args:{column:`123`,name:`Test text`},parameters:{controls:{exclude:y},snapshot:{skip:!0}},render:e=>(0,R.jsx)(M,{...e})},W=[`Default`,`ActionType`,`ScreenshotTest`,`Test`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    column: "123,456",
    disabled: false,
    isMultiSelect: false,
    name: "Text here",
    sdsStyle: "determinate",
    sdsType: "default",
    selected: false
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    column: "123,456",
    disabled: false,
    isMultiSelect: false,
    name: "Text here",
    sdsStyle: "determinate",
    sdsType: "action",
    selected: false
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Text here"
  },
  parameters: {
    controls: {
      exclude: MENU_ITEM_EXCLUDED_CONTROLS
    },
    snapshot: {
      skip: true
    }
  },
  render: (args: Args) => <ScreenshotTestDemo {...args} />
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    column: "123",
    name: "Test text"
  },
  parameters: {
    controls: {
      exclude: MENU_ITEM_EXCLUDED_CONTROLS
    },
    snapshot: {
      skip: true
    }
  },
  render: (args: Args) => <MenuItem {...args} />
}`,...U.parameters?.docs?.source}}}}))();export{V as ActionType,B as Default,H as ScreenshotTest,U as Test,W as __namedExportsOrder,z as default};