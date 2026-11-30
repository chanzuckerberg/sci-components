import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./jsx-runtime-f3rHp9ZU.js";import{kt as r,n as i}from"./index.es-Bn1abwob.js";import{n as a,o}from"./utils-D15FvD48.js";import{n as s,t as c}from"./Callout-CBmvyFhz.js";import{i as l,r as u}from"./Button-D7nNiwek.js";import{n as d,t as f}from"./ButtonDropdown-DkLOfydE.js";import{a as p,i as m,n as h,r as g,t as _}from"./constants-DKkEB_YN.js";var v,y,b,x=e((()=>{l(),d(),s(),v=t(n()),y=(0,v.jsx)(c,{intent:`negative`,title:`Invalid Props!`,body:(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(`strong`,{children:`ButtonDropdown`}),` does not support the`,` `,(0,v.jsx)(`strong`,{children:`destructive`}),` type. Please choose either`,` `,(0,v.jsx)(`strong`,{children:`primary`}),` or `,(0,v.jsx)(`strong`,{children:`secondary`}),`.`]})}),b=e=>{let{backgroundAppearance:t,sdsStyle:n,startIcon:r,sdsType:i,...a}=e;return i===`destructive`?y:(0,v.jsx)(u,{backgroundAppearance:e.backgroundAppearance,children:(0,v.jsx)(f,{backgroundAppearance:t,startIcon:r,sdsStyle:n,sdsType:i,...a})})}})),S,C,w,T,E;e((()=>{i(),p(),x(),o(),S=t(n()),C={argTypes:{backgroundAppearance:{control:{type:a},description:`Tells the button which surface it sits on so it can pick colors with enough contrast. Set it to "dark" when the button is placed on a dark background in light mode.`,options:[`matchBackground`,`dark`],table:{defaultValue:{summary:`matchBackground`}}},backgroundOnHover:{control:{type:`boolean`},description:`Only applies when sdsStyle is "minimal". When false, the button drops its padding and renders no background on hover or press, so it sits flush with surrounding text.`,table:{defaultValue:{summary:`true`}}},children:{control:{type:`text`},description:`The button label. The trailing chevron is only rendered when a label is present.`},disabled:{control:{type:`boolean`},description:`Disables the button when set to true.`,table:{defaultValue:{summary:`false`}}},startIcon:{control:{labels:g,type:`select`},description:'An optional icon placed before the label, usually a Phosphor or `@czi-sds/icons` icon, for example `<DownloadSimpleIcon weight="bold" />`. The button sizes and colors it.',mapping:m,options:Object.keys(m)},size:{control:{type:a},description:`Size of the button. Also sets the size of the trailing chevron.`,options:[`small`,`medium`,`large`],table:{defaultValue:{summary:`large`}}},sdsStyle:{control:{type:a},description:`Style of the button. Same values as Button.`,options:[`solid`,`outline`,`minimal`],required:!0,table:{defaultValue:{summary:`solid`}}},sdsType:{control:{type:a},description:`Color scheme of the button. Unlike Button, "destructive" is not supported.`,options:[`primary`,`secondary`],required:!0,table:{defaultValue:{summary:`primary`}}}},component:b,title:`Components/Buttons/ButtonDropdown`},w={args:{backgroundAppearance:`matchBackground`,backgroundOnHover:!0,children:`Label`,disabled:!1,startIcon:m.download,onClick:_.onClick,size:`large`,sdsStyle:`solid`,sdsType:`primary`}},T={args:{backgroundAppearance:`matchBackground`,disabled:!1,startIcon:(0,S.jsx)(r,{weight:`bold`}),onClick:_.onClick,sdsStyle:`solid`,size:`large`,sdsType:`primary`},parameters:{controls:{exclude:h},snapshot:{skip:!0}},render:e=>(0,S.jsx)(b,{...e,"aria-label":`button-dropdown`,"data-testid":`button-dropdown`})},E=[`Default`,`Test`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    backgroundAppearance: "matchBackground",
    backgroundOnHover: true,
    children: "Label",
    disabled: false,
    startIcon: BUTTON_DROPDOWN_ICON_OPTIONS.download,
    onClick: BUTTON_DROPDOWN_ACTIONS.onClick,
    size: "large",
    sdsStyle: "solid",
    sdsType: "primary"
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    backgroundAppearance: "matchBackground",
    disabled: false,
    startIcon: <DownloadSimpleIcon weight="bold" />,
    onClick: BUTTON_DROPDOWN_ACTIONS.onClick,
    sdsStyle: "solid",
    size: "large",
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
    return <ButtonDropdown {...props} aria-label="button-dropdown" data-testid="button-dropdown" />;
  }
}`,...T.parameters?.docs?.source}}}}))();export{w as Default,T as Test,E as __namedExportsOrder,C as default};