import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Mt as i,Rt as a,a as o,kt as s,n as c,zt as l}from"./index.es-yVsw2E0O.js";import{n as u,o as d}from"./utils-D15FvD48.js";import{i as f,n as p,r as m,t as h}from"./Button-CNsnPO40.js";import{r as g,t as _}from"./src-kS51xqk-.js";import{n as v,t as y}from"./customSvgIcon-DLXhSnKe.js";var b,x,S,C,w,T,E,D,O,k=e((()=>{_(),c(),v(),b=t(r()),{action:x}=__STORYBOOK_MODULE_ACTIONS__,S=[`endIcon`,`startIcon`,`onClick`,`sdsStyle`,`sdsType`,`text`,`label`,`disabled`,`sdsSize`,`icon`,`isAllCaps`,`backgroundOnHover`,`size`,`children`,`backgroundAppearance`],C=[`solid`,`outline`,`minimal`],w=[`small`,`medium`,`large`],T=[`primary`,`secondary`,`destructive`],E={none:void 0,x:(0,b.jsx)(o,{weight:`bold`},`x`),download:(0,b.jsx)(s,{weight:`bold`},`download`),copy:(0,b.jsx)(l,{weight:`bold`},`copy`),dotsThree:(0,b.jsx)(i,{weight:`bold`},`dotsThree`),cube:(0,b.jsx)(a,{weight:`bold`},`cube`),sparkles:(0,b.jsx)(g,{weight:`bold`},`sparkles`),customSvgIcon:(0,b.jsx)(y,{style:{height:`16px`,width:`16px`}},`customIcon`)},D={none:`No Icon`,x:`Phosphor X`,download:`Phosphor DownloadSimple`,copy:`Phosphor Copy`,dotsThree:`Phosphor DotsThree`,cube:`Phosphor Cube`,sparkles:`@czi-sds/icons Sparkles`,customSvgIcon:`Custom SVG Icon`},O={onClick:x(`onClick`)}})),A,j,M=e((()=>{n(),p(),f(),A=t(r()),j=e=>{let{sdsStyle:t}=e;return(0,A.jsx)(m,{backgroundAppearance:e.backgroundAppearance,children:(0,A.jsx)(h,{...e,sdsStyle:t})})}})),N,P,F,I,L;e((()=>{k(),M(),d(),N=t(r()),P={argTypes:{backgroundOnHover:{control:{type:`boolean`},description:`Only applies when sdsStyle is "minimal". When false, the button drops its padding and renders no background on hover or press, so it sits flush with surrounding text.`,table:{defaultValue:{summary:`true`}}},backgroundAppearance:{control:{type:u},description:`Tells the button which surface it sits on so it can pick colors with enough contrast. Set it to "dark" when the button is placed on a dark background in light mode.`,options:[`matchBackground`,`dark`],table:{defaultValue:{summary:`matchBackground`}}},children:{control:{type:`text`},description:`The content of the button, usually its label.`},disabled:{control:{type:`boolean`},description:"If `true`, the component is disabled.",table:{defaultValue:{summary:`false`}}},endIcon:{control:{labels:D,type:`select`},description:`Element placed after the children.`,mapping:E,options:Object.keys(E)},onClick:{action:O.onClick},size:{control:{type:u},description:"The size of the component. `small` is equivalent to the dense button styling.",options:w,table:{defaultValue:{summary:`large`}}},sdsStyle:{control:{type:u},description:`Style of the button, in descending order of emphasis. Solid is filled, outline draws a 1px border over a transparent background, and minimal is text only.`,options:C,table:{defaultValue:{summary:`solid`}}},sdsType:{control:{type:u},description:`Color scheme of the button within the chosen style. Primary uses the accent color, secondary is neutral, and destructive signals an irreversible action.`,options:T,table:{defaultValue:{summary:`primary`}}},startIcon:{control:{labels:D,type:`select`},description:`Element placed before the children.`,mapping:E,options:Object.keys(E)}},component:j,title:`Components/Buttons/Button`},F={args:{disabled:!1,size:`large`,sdsStyle:`rounded`,sdsType:`primary`,children:`Label`,backgroundOnHover:!0,backgroundAppearance:`matchBackground`}},I={args:{disabled:!1,sdsStyle:`rounded`,sdsType:`primary`,children:`Label`,size:`large`},parameters:{controls:{exclude:S},snapshot:{skip:!0}},render:e=>(0,N.jsx)(j,{...e,"data-testid":`button`})},L=[`Default`,`Test`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: false,
    size: "large",
    sdsStyle: "rounded",
    sdsType: "primary",
    children: "Label",
    backgroundOnHover: true,
    backgroundAppearance: "matchBackground"
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: false,
    sdsStyle: "rounded",
    sdsType: "primary",
    children: "Label",
    size: "large"
  },
  parameters: {
    controls: {
      exclude: BUTTON_EXCLUDED_CONTROLS
    },
    snapshot: {
      skip: true
    }
  },
  render: (props: Args) => <Button {...props} data-testid="button" />
}`,...I.parameters?.docs?.source}}}}))();export{F as Default,I as Test,L as __namedExportsOrder,P as default};