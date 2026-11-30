import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Br as i,Bt as a,Di as o,Gt as s,Rr as c,Ut as l,Wt as u,_n as d,co as f,io as p,oo as m,ro as h,t as g}from"./iframe-aUWOY_gM.js";import{a as _,n as v}from"./index.es-yVsw2E0O.js";import{o as y,r as b}from"./utils-D15FvD48.js";import{n as x,t as S}from"./Button-CNsnPO40.js";var C,w=e((()=>{C={enter:225,exit:195}})),T,E,D,O,k,A=e((()=>{p(),d(),g(),f(),w(),T=[`sdsType`,`position`,`width`,`HeaderComponent`,`onClick`,`disableScrollLock`,`closeButtonOnClick`,`CloseButtonComponent`,`isBackdropClickEnabled`],E=e=>{let t=l(e),n=s(e);return m(`.`,i.paper,`{background-color:`,t?.base?.backgroundPrimary,`;padding:`,n?.l,`px;min-width:`,240,`px;min-height:`,240,`px;}`,``)},D=e=>{let t=l(e),n=s(e),r=u(e);return m(`pointer-events:none;.`,i.paper,`,.`,o.root,`{pointer-events:auto;}.`,i.paper,`{background-color:`,t?.base?.backgroundPrimary,`;padding:0 `,n?.xl,`px `,n?.xl,`px;min-width:`,320,`px;min-height:`,320,`px;box-shadow:`,r?.l,`;background-image:none;}`,``)},O=h(c,{shouldForwardProp:e=>!T.includes(e),target:`ejokiai1`})(e=>{let{sdsType:t=`basic`,anchor:n=`left`,width:r}=e,a=typeof r==`number`?`${r}px`:r,o=n===`bottom`?`100%`:a,s=n===`bottom`?a:`100%`;return m(`.`,i.paper,`{height:`,s,`;width:`,o,`;}`,t===`basic`&&E(e),` `,t===`overlay`&&D(e),`;`,``)},`;`),k=h(`div`,{target:`ejokiai0`})(e=>{let t=s(e),n=l(e);return m(`position:sticky;top:0;z-index:1000;background-color:`,n?.base?.backgroundPrimary,`;padding-bottom:`,t?.m,`px;margin-bottom:`,t?.m,`px;padding-top:`,t?.xl,`px;display:flex;justify-content:space-between;align-items:center;&::after{content:"";position:absolute;bottom:0;left:0;right:0;height:`,t?.xl,`px;transform:translateY(100%);background:linear-gradient(
          to bottom,
          `,n?.base?.backgroundPrimary,`,
          transparent
        );pointer-events:none;}`,``)},`;`)})),j,M=e((()=>{p(),g(),j=h(`div`,{target:`e100cy8r0`})(e=>`
      width: 100%;
      height: 100%;
      margin-right: ${s(e)?.l}px;
    `,`;`)})),N,P,F=e((()=>{M(),N=t(r()),P=e=>{let{children:t}=e;return(0,N.jsx)(j,{children:t})}})),I,L=e((()=>{p(),g(),I=h(`div`,{target:`e1a4ppk10`})(e=>{let t=a(e);return`
    display: flex;
    justify-content: end;
    align-items: center;

    button {
      height: auto !important;
      
      svg {
        width: ${t?.l?.width}px;
        height: ${t?.l?.height}px;
      }
    }
  `},`;`)})),R,z,B=e((()=>{v(),y(),x(),L(),R=t(r()),z=e=>{let{onClick:t,CloseButtonComponent:n}=e;return(0,R.jsx)(I,{onClick:t,children:n||(0,R.jsx)(S,{sdsStyle:`minimal`,sdsType:`secondary`,"aria-label":`Panel Toggle`,size:`large`,backgroundOnHover:!1,children:(0,R.jsx)(_,{...b,size:24})})})}}));function V(e){return e.sdsType===`overlay`}var H,U,W,G,K=e((()=>{H=t(n()),A(),F(),B(),w(),U=t(r()),W={backdrop:{invisible:!0},paper:{"aria-label":`Panel`}},G=H.forwardRef((e,t)=>{let{children:n,sdsType:r=`basic`,position:i=`left`,width:a,ModalProps:o,isBackdropClickEnabled:s=!1,slotProps:c,transitionDuration:l=C,...u}=e,d={...W,...c,backdrop:{...W.backdrop,...typeof c?.backdrop==`object`?c.backdrop:{}},paper:{...W.paper,...typeof c?.paper==`object`?c.paper:{}}},f=a??(r===`basic`?240:320),p=r===`basic`?`persistent`:`temporary`,m=r===`overlay`?i:i===`bottom`?`left`:i;return(0,U.jsxs)(O,{...u,ref:t,sdsType:r,anchor:m,variant:p,width:f,transitionDuration:l,ModalProps:{...o,disableEnforceFocus:!0,disableScrollLock:!0},slotProps:d,hideBackdrop:!s,children:[V(e)&&(0,U.jsxs)(k,{children:[e?.HeaderComponent&&(0,U.jsx)(P,{children:e?.HeaderComponent}),(0,U.jsx)(z,{onClick:e?.closeButtonOnClick,CloseButtonComponent:e?.CloseButtonComponent})]}),n]})})}));export{K as n,G as t};