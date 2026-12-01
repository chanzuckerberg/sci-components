import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./jsx-runtime-f3rHp9ZU.js";import{Gt as r,dt as i,n as a}from"./index.es-Bn1abwob.js";import{n as o,o as s}from"./utils-D15FvD48.js";import{n as c,t as l}from"./Banner-pWvjnY4q.js";import{r as u,t as d}from"./src-Cgi7UyMp.js";import{n as f,t as p}from"./customSvgIcon-BFyw7OVS.js";var m,h,g,_,v,y,b=e((()=>{d(),a(),f(),m=t(n()),{action:h}=__STORYBOOK_MODULE_ACTIONS__,g={onClose:h(`onClose`)},_=[`children`,`dismissed`,`dismissible`,`icon`,`intent`,`sdsType`],v=`Banner text lorem ipsum dolor mit`,y={checkCircle:(0,m.jsx)(r,{weight:`bold`},`checkCircle`),infoCircle:(0,m.jsx)(i,{weight:`bold`},`infoCircle`),sparkles:(0,m.jsx)(u,{weight:`bold`},`sparkles`),customSvgIcon:(0,m.jsx)(p,{style:{height:16,width:16}},`customSvgIcon`)}})),x,S,C=e((()=>{c(),x=t(n()),S=e=>(0,x.jsx)(l,{...e})})),w,T,E,D,O;e((()=>{b(),C(),s(),w=t(n()),T={argTypes:{children:{control:{type:`text`},description:`Required. The content of the Banner, laid out beside the icon and centered in the space left by the close button.`,required:!0},dismissed:{control:{type:`boolean`},description:`If true, the banner has been dismissed and renders nothing. Leave this unset to let the Banner keep track of its own dismissed state. Passing any value, false included, takes that over: the close button then only fires onClose, and the Banner closes when you set dismissed to true.`},dismissible:{control:{type:`boolean`},description:`If true, the banner can be dismissed by the user. This is what controls whether the close button is rendered.`,table:{defaultValue:{summary:`true`}}},icon:{control:{labels:{checkCircle:`Phosphor CheckCircle`,infoCircle:`Phosphor Info`,sparkles:`@czi-sds/icons Sparkles`,customSvgIcon:`Custom SVG Icon`},type:`select`},description:'An icon element, usually a Phosphor or `@czi-sds/icons` icon, shown in place of the icon the intent would pick. The Banner draws it at its own size and color. Without it, "positive" shows `CheckCircleIcon`, "negative" and "notice" show `WarningCircleIcon`, and every other intent shows `InfoIcon`.',mapping:y,options:Object.keys(y)},intent:{control:{type:o},description:`The intent color of the Banner component, which also selects the default icon.`,options:[`accent`,`info`,`negative`,`positive`,`notice`],table:{defaultValue:{summary:`info`}}},onClose:{action:g.onClose},sdsType:{control:{type:o},description:`Required. The primary variant fills the Banner with the intent's primary surface color and uses the on-fill text color. The secondary variant uses the intent's secondary surface color with the standard primary text color.`,options:[`primary`,`secondary`],required:!0}},component:S,parameters:{layout:`fullscreen`,a11y:{config:{rules:[{enabled:!1,id:`landmark-no-duplicate-banner`},{enabled:!1,id:`landmark-unique`}]}}},title:`Components/Banner`},E={args:{children:v,dismissed:!1,dismissible:!0,intent:`info`,sdsType:`primary`}},D={args:{children:`test text`,dismissible:!0,intent:`info`,sdsType:`primary`},parameters:{controls:{exclude:_},snapshot:{skip:!0}},render:e=>(0,w.jsx)(S,{...e,"data-testid":`banner`})},O=[`Default`,`Test`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    children: BANNER_TEXT,
    dismissed: false,
    dismissible: true,
    intent: "info",
    sdsType: "primary"
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    children: "test text",
    dismissible: true,
    intent: "info",
    sdsType: "primary"
  },
  parameters: {
    controls: {
      exclude: BANNER_EXCLUDED_CONTROLS
    },
    snapshot: {
      skip: true
    }
  },
  render: (props: Args): JSX.Element => <Banner {...props} data-testid="banner" />
}`,...D.parameters?.docs?.source}}}}))();export{E as Default,D as Test,O as __namedExportsOrder,T as default};