import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./jsx-runtime-f3rHp9ZU.js";import{n as r,t as i}from"./Callout-BDm48_Ce.js";import{n as a,t as o}from"./Icon-CAfKl5yj.js";import{n as s,t as c}from"./ButtonDropdownLegacy-By1PyLaS.js";import{n as l,t as u}from"./customSvgIcon-BFyw7OVS.js";import{n as d,t as f}from"./customSdsIcon-CxcXSN-f.js";import{a as p,i as m,n as h,r as g}from"./default-CynZlDTF.js";var _,v,y,b,x,S,C,w=e((()=>{d(),l(),_=t(n()),{action:v}=__STORYBOOK_MODULE_ACTIONS__,y=[`disabled`,`icon`,`sdsStyle`,`sdsType`,`onClick`],b=`Label`,x={onClick:v(`onClick`)},S={download:`Download`,copy:`Copy`,circlesOverlap2:`CirclesOverlap2`,trashCan:`TrashCan`,customSdsIcon:(0,_.jsx)(f,{sdsSize:`s`},`customSdsIcon`),customSvgIcon:(0,_.jsx)(u,{style:{height:`16px`,width:`16px`}},`customIcon`)},C={download:`SDS Icon: Download`,copy:`SDS Icon: Copy`,circlesOverlap2:`SDS Icon: CirclesOverlap2`,trashCan:`SDS Icon: TrashCan`,customSdsIcon:`Custom SDS Icon`,customSvgIcon:`Custom SVG Icon`}})),T,E,D=e((()=>{s(),w(),p(),a(),r(),T=t(n()),E=e=>{let{sdsStyle:t,icon:n,sdsType:r,...a}=e;return t===`icon`&&n===void 0?h:t!==`icon`&&r===`tertiary`?m:t===`icon`&&r===`destructive`?g:(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(i,{intent:`negative`,title:`Deprecated!`,sdsStyle:`persistent`,icon:(0,T.jsx)(o,{sdsIcon:`ExclamationMarkCircle`,sdsSize:`s`}),body:(0,T.jsxs)(T.Fragment,{children:[`The `,(0,T.jsx)(`strong`,{children:`ButtonDropdownLegacy`}),` component is deprecated!`,(0,T.jsx)(`br`,{}),`Please use `,(0,T.jsx)(`strong`,{children:`ButtonDropdown`}),` component instead.`]})}),(0,T.jsx)(c,{sdsStyle:t,icon:n,sdsType:r,...a,children:b})]})}})),O,k,A,j,M;e((()=>{a(),w(),D(),O=t(n()),k={argTypes:{disabled:{control:{type:`boolean`}},icon:{control:{labels:C,type:`select`},mapping:S,options:Object.keys(S)},sdsSize:{control:{type:`radio`},if:{arg:`sdsStyle`,eq:`icon`},options:[`small`,`medium`,`large`]},sdsStyle:{control:{type:`radio`},options:[`rounded`,`square`,`icon`],required:!0},sdsType:{control:{type:`radio`},options:[`primary`,`secondary`,`tertiary`,`destructive`],required:!0}},component:E,title:`Deprecated/ButtonDropdownLegacy`},A={args:{disabled:!1,icon:`Download`,onClick:x.onClick,sdsSize:`medium`,sdsStyle:`square`,sdsType:`primary`}},j={args:{disabled:!1,icon:(0,O.jsx)(o,{sdsIcon:`Download`,sdsSize:`s`}),onClick:x.onClick,sdsStyle:`rounded`,sdsType:`primary`},parameters:{controls:{exclude:y},snapshot:{skip:!0}},render:e=>(0,O.jsx)(E,{"data-testid":`button-dropdown`,...e,children:b})},M=[`Default`,`Test`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: false,
    icon: "Download",
    onClick: BUTTON_DROPDOWN_ACTIONS.onClick,
    sdsSize: "medium",
    sdsStyle: "square",
    sdsType: "primary"
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: false,
    icon: <Icon sdsIcon="Download" sdsSize="s" />,
    onClick: BUTTON_DROPDOWN_ACTIONS.onClick,
    sdsStyle: "rounded",
    sdsType: "primary"
  },
  parameters: {
    controls: {
      exclude: BUTTON_DROPDOWN_EXCLUDED_CONTROLS
    },
    snapshot: {
      skip: true
    }
  },
  render: (props: Args): JSX.Element => {
    return <ButtonDropdownLegacy data-testid="button-dropdown" {...props}>
        {BUTTON_DROPDOWN_TEXT}
      </ButtonDropdownLegacy>;
  }
}`,...j.parameters?.docs?.source}}}}))();export{A as Default,j as Test,M as __namedExportsOrder,k as default};