import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Bt as i,Gt as a,Ut as o,f as s,io as c,ro as l,t as u}from"./iframe-Bba6WxY4.js";import{Gt as d,a as f,dt as p,n as m,s as h}from"./index.es-Bn1abwob.js";import{o as g,r as _}from"./utils-D15FvD48.js";import{n as v,t as y}from"./Button-QiHlQs31.js";var b,x,S,C,w,T,E,D,O,k=e((()=>{c(),v(),u(),b=l(`div`,{target:`e15g05664`})({name:`qke47e`,styles:`flex:1 1 auto;display:flex;justify-content:center;align-items:center`}),x=[`bannerType`,`intent`],S=l(`div`,{shouldForwardProp:e=>!x.includes(e),target:`e15g05663`})(e=>{let{bannerType:t,intent:n=`info`}=e,r=a(e),s=i(e),c=o(e),l=t===`primary`?c?.base?.ornamentOnFill:c?.[n]?.ornament;return`
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: ${r?.m}px;
      svg {
        fill: ${l};
        height: ${s?.s.height}px;
        width: ${s?.s.width}px;
      }
    `},`;`),C=[`bannerType`,`textChild`,`intent`],w=l(y,{shouldForwardProp:e=>!C.includes(e),target:`e15g05662`})(`flex:0 0 auto;`,e=>{let{bannerType:t}=e,n=o(e);return t===`primary`?`
        svg {
          fill: ${n?.base?.ornamentOnFill};
          opacity: .65;
        }

        svg:hover {
          opacity: 1;
        }
      `:`
      svg {
        fill: ${n?.base?.ornamentPrimary};
        opacity: .55;
      }

      svg:hover {
        opacity: 1;
      }
    `},`;`),T=e=>{let{intent:t=`info`}=e,n=o(e);return`
    background-color: ${n?.[t]?.surfacePrimary};
    color: ${n?.base?.textOnFill};
  `},E=e=>{let{intent:t=`info`}=e,n=o(e);return`
    background-color: ${n?.[t]?.surfaceSecondary};
    color: ${n?.base?.textPrimary};
  `},D=[`sdsType`,`textChild`,`intent`],O=l(`div`,{shouldForwardProp:e=>!D.includes(e),target:`e15g05660`})(s,` `,e=>{let{sdsType:t}=e,n=a(e);return`
      display: flex;
      align-items: center;
      padding: ${n?.xs}px ${n?.m}px;
  
      ${t===`primary`?T(e):``}
      ${t===`secondary`?E(e):``}
    `},`;`)})),A,j,M,N=e((()=>{m(),A=t(n()),g(),k(),j=t(r()),M=(0,A.forwardRef)(function(e,t){let{children:n,dismissed:r,dismissible:i=!0,onClose:a,sdsType:o,icon:s,intent:c=`info`,...l}=e,[u,m]=(0,A.useState)(!1);if(r||u)return null;let g=e=>{r===void 0&&m(!0),a&&a(e)},v=()=>{if(s)return s;switch(c){case`positive`:return(0,j.jsx)(d,{..._,size:16});case`negative`:case`notice`:return(0,j.jsx)(h,{..._,size:16});default:return(0,j.jsx)(p,{..._,size:16})}};return(0,j.jsxs)(O,{role:`banner`,sdsType:o,intent:c,ref:t,...l,children:[(0,j.jsxs)(b,{children:[(0,j.jsx)(S,{bannerType:o,intent:c,children:v()}),n]}),i&&(0,j.jsx)(w,{"aria-label":`Close`,bannerType:o,sdsType:`secondary`,size:`large`,sdsStyle:`minimal`,backgroundOnHover:!1,onClick:g,children:(0,j.jsx)(f,{..._,size:16})})]})})}));export{N as n,M as t};