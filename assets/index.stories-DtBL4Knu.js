import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Ja as i,Ti as a,Ui as o,_n as s}from"./iframe-aUWOY_gM.js";import{dt as c,in as l,n as u}from"./index.es-yVsw2E0O.js";import{n as d,t as f}from"./Callout-iJPCda0H.js";import{n as p,t as m}from"./Button-CNsnPO40.js";import{n as h,t as g}from"./ButtonToggle-DnFAoLIW.js";import{n as _,t as v}from"./Panel-BTSIRJYd.js";import{o as y,r as b}from"./loremIpsum-Coyr_r0Q.js";var x,S,C,w,T,E=e((()=>{s(),x=t(n()),y(),d(),_(),h(),u(),S=t(r()),C=(0,S.jsx)(f,{intent:`negative`,title:`Invalid Props!`,body:(0,S.jsxs)(S.Fragment,{children:[`The `,(0,S.jsx)(`strong`,{children:`Basic`}),` Panel only supports `,(0,S.jsx)(`strong`,{children:`left`}),` or`,` `,(0,S.jsx)(`strong`,{children:`right`}),` positions. Please update the`,` `,(0,S.jsx)(`strong`,{children:`position`}),` prop to one of these valid values.`]})}),w=e=>{let{open:t,sdsType:n,position:r=`left`,children:i,width:o}=e,s={bottom:`0`,left:`0 0 0 ${o}`,right:`0 ${o} 0 0`},c=n===`basic`?s[r]:`0`;return(0,S.jsx)(a,{sx:{margin:t?c:`0`},children:i})},T=e=>{let{sdsType:t=`basic`,position:n=`left`}=e,r=i(),[o,s]=(0,x.useState)(!1),l={alignItems:`center`,border:`dashed 1px ${r?.palette?.sds?.base?.divider}`,color:r?.palette?.sds?.base?.textSecondary,display:`flex`,height:`100%`,justifyContent:`center`,width:`100%`},u=(0,S.jsx)(a,{sx:l,role:`presentation`,children:`[Panel Content]`}),d=(0,S.jsx)(a,{sx:l,children:`[Panel Header]`});return t===`basic`&&n===`bottom`?C:(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(v,{sdsType:t,open:o,closeButtonOnClick:()=>s(!1),onClose:()=>s(!1),HeaderComponent:d,...e,children:u}),(0,S.jsxs)(w,{sdsType:t,open:o,...e,children:[(0,S.jsx)(g,{"aria-label":`button-toggle`,startIcon:(0,S.jsx)(c,{weight:`bold`}),size:`large`,sdsType:`primary`,sdsStyle:`minimal`,onClick:()=>s(e=>!e),sdsStage:o?`on`:`off`,backgroundOnHover:!0}),(0,S.jsx)(`p`,{children:b}),(0,S.jsx)(`p`,{children:b}),(0,S.jsx)(`p`,{children:b}),(0,S.jsx)(`p`,{children:b})]})]})}})),D,O=e((()=>{D=[`sdsType`,`position`,`width`,`disableScrollLock`,`HeaderComponent`,`CloseButtonComponent`,`closeButtonOnClick`,`isBackdropClickEnabled`]})),k,A,j=e((()=>{_(),k=t(r()),A=e=>(0,k.jsx)(v,{sdsType:`basic`,open:!0,"data-testid":`panel`,...e,children:`[Panel Content]`})})),M,N,P,F=e((()=>{M=t(n()),_(),p(),s(),y(),u(),h(),N=t(r()),P=e=>{let[t,n]=M.useState(!0);return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(a,{sx:{padding:4},children:(0,N.jsx)(g,{"aria-label":`button-toggle`,startIcon:(0,N.jsx)(c,{weight:`bold`}),size:`large`,sdsType:`primary`,sdsStyle:`minimal`,onClick:()=>n(e=>!e),sdsStage:t?`on`:`off`,backgroundOnHover:!0})}),(0,N.jsx)(v,{sdsType:`overlay`,open:t,closeButtonOnClick:()=>{n(!1)},onClose:()=>n(!1),HeaderComponent:(0,N.jsx)(o,{variant:`h3`,sx:{margin:`0 !important`,padding:`0 !important`},children:`Panel Header`}),CloseButtonComponent:(0,N.jsx)(m,{sdsStyle:`minimal`,size:`large`,sdsType:`secondary`,"data-testid":`panel-close-button`,"aria-label":`Panel Toggle`,backgroundOnHover:!1,children:(0,N.jsx)(l,{weight:`bold`})}),"data-testid":`panel`,...e,children:b})]})}})),I,L,R,z=e((()=>{I=t(n()),_(),s(),y(),u(),h(),L=t(r()),R=e=>{let[t,n]=I.useState(!0);return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(a,{sx:{paddingBottom:4},children:(0,L.jsx)(g,{"aria-label":`button-toggle`,startIcon:(0,L.jsx)(c,{weight:`bold`}),size:`large`,sdsType:`primary`,sdsStyle:`minimal`,onClick:()=>n(e=>!e),sdsStage:t?`on`:`off`,backgroundOnHover:!0})}),(0,L.jsx)(v,{sdsType:`overlay`,open:t,closeButtonOnClick:()=>{n(!1)},onClose:()=>n(!1),HeaderComponent:(0,L.jsx)(o,{variant:`h3`,sx:{margin:`0 !important`,padding:`0 !important`},children:`Scrollable Panel`}),position:`right`,...e,children:b}),(0,L.jsxs)(a,{children:[(0,L.jsx)(o,{variant:`h3`,children:`Scrollable Content`}),(0,L.jsx)(`p`,{children:b}),(0,L.jsx)(`p`,{children:b}),(0,L.jsx)(`p`,{children:b}),(0,L.jsx)(`p`,{children:b}),(0,L.jsx)(`p`,{children:b})]})]})}})),B,V,H,U,W,G,K;e((()=>{E(),O(),j(),F(),z(),B=t(r()),V={argTypes:{isBackdropClickEnabled:{control:{type:`boolean`},description:`If true, clicking on the backdrop will close the panel. Only applies to overlay panels.`,table:{defaultValue:{summary:`false`}}},position:{control:{type:`select`},description:`Which edge the panel is attached to. A basic panel takes "left" or "right"; an overlay adds "bottom".`,options:[`left`,`right`,`bottom`],table:{defaultValue:{summary:`left`}}},sdsType:{control:{type:`select`},description:`"basic" sits in the page and stays until you close it; "overlay" floats over the page with a header and close button. It also decides which other props apply, so TypeScript needs it spelled out even though the component falls back to "basic".`,options:[`basic`,`overlay`],table:{defaultValue:{summary:`basic`}}},transitionDuration:{control:{type:`number`},description:"How long the Panel takes to slide in and out, in milliseconds. Accepts a single number or `{ enter, exit }`. Defaults to 225ms in and 195ms out; `0` removes the animation.",table:{defaultValue:{summary:`{ enter: 225, exit: 195 }`}}},width:{control:{type:`text`},description:`How wide the panel is, or how tall it is when positioned along the bottom. Numbers are read as pixels. Values below the default are ignored, since the panel keeps that as its minimum in both directions.`,table:{defaultValue:{summary:`240 (basic), 320 (overlay)`}}}},component:T,title:`Components/Panel`},H={args:{position:`left`,sdsType:`basic`,width:`320px`}},U={parameters:{a11y:{config:{rules:[{enabled:!1,id:`aria-hidden-focus`}]}},controls:{exclude:D},snapshot:{skip:!0}},render:e=>(0,B.jsx)(R,{...e})},W={parameters:{a11y:{config:{rules:[{enabled:!1,id:`aria-hidden-focus`}]}},controls:{exclude:D},snapshot:{skip:!0}},render:e=>(0,B.jsx)(P,{...e})},G={parameters:{controls:{exclude:D},snapshot:{skip:!0}},render:e=>(0,B.jsx)(A,{...e})},K=[`Default`,`ScrollBehavior`,`CustomHeaderAndCloseButton`,`Test`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    position: "left",
    sdsType: "basic",
    width: "320px"
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  parameters: {
    // TODO: Fix accessibility (a11y) issues once the MUI team resolves the problem
    // with the 'disableEnforceFocus' prop in the Modal component.
    a11y: {
      config: {
        rules: [{
          enabled: false,
          id: "aria-hidden-focus"
        }]
      }
    },
    controls: {
      exclude: PANEL_EXCLUDED_CONTROLS
    },
    snapshot: {
      skip: true
    }
  },
  render: (args: Args) => <ScrollBehaviorDemo {...args} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  parameters: {
    // TODO: Fix accessibility (a11y) issues once the MUI team resolves the problem
    // with the 'disableEnforceFocus' prop in the Modal component.
    a11y: {
      config: {
        rules: [{
          enabled: false,
          id: "aria-hidden-focus"
        }]
      }
    },
    controls: {
      exclude: PANEL_EXCLUDED_CONTROLS
    },
    snapshot: {
      skip: true
    }
  },
  render: (args: Args) => <CustomHeaderAndCloseButtonDemo {...args} />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      exclude: PANEL_EXCLUDED_CONTROLS
    },
    snapshot: {
      skip: true
    }
  },
  render: (args: Args) => <TestDemo {...args} />
}`,...G.parameters?.docs?.source}}}}))();export{W as CustomHeaderAndCloseButton,H as Default,U as ScrollBehavior,G as Test,K as __namedExportsOrder,V as default};