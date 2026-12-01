import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Bt as i,Gt as a,Mt as o,Rt as s,Ut as c,_n as l,b as u,cr as d,io as f,ja as p,ro as m,t as h}from"./iframe-Bba6WxY4.js";import{Jt as g,n as _,q as v}from"./index.es-Bn1abwob.js";import{o as y,r as b}from"./utils-D15FvD48.js";function x(){return x=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},x.apply(null,arguments)}var S,C,w,T,E,D,O,k,A,j,M,N,P=e((()=>{f(),l(),_(),o(),h(),S=m(d,{target:`eanvvd48`})(e=>{let{selected:t}=e,n=a(e),r=s(e),i=c(e);return`
      padding: ${n?.xxs}px ${n?.xs}px !important;
      border-radius: ${r?.m}px;
      min-height: unset;
      opacity: 1;

      &.MuiAutocomplete-option {
        min-height: unset;
      }

      &.MuiButtonBase-root {
        background-color: transparent;
        opacity: 1;

        &:hover, &.${p.focusVisible} {
          background-color: ${i?.base?.fillPrimaryInteraction};

          &[aria-selected="true"] {
            background-color: ${i?.base?.fillPrimaryInteraction};
          }
        }
      }

      &.${p.root} svg {
        align-self: flex-start;
      }

      &.${p.root} .${p.disabled} {
        opacity: 1 !important;
      }

      &.MuiAutocomplete-option[aria-selected="true"] {
        background-color: unset !important;

        &:hover {
          background-color: ${i?.base?.fillPrimaryInteraction} !important;
        }

        ${j}, ${M}, ${N} {
          color: ${t?i?.base?.ornamentPrimary:i?.base?.ornamentSecondary};
        }
      }

      &.MuiAutocomplete-option[aria-disabled="true"] {
        opacity: 1;
      }

      &:hover {
        background-color: ${i?.base?.fillPrimaryInteraction};
        ${j}, ${M}, ${N} {
          color: ${t?i?.base?.ornamentPrimary:i?.base?.ornamentSecondary};
        }
      }

      &.Mui-selected.MuiListItem-root.MuiListItem-button {
        background-color: ${i?.base?.surfacePrimary};
        &:hover {
          background-color: ${i?.base?.fillPrimaryInteraction};
        }
      }

      &:active {
        ${j}, ${M}, ${N} {
          color: ${i?.base?.ornamentPrimary};
        }

        &:active {
          ${j}, ${M}, ${N} {
            color: ${i?.base?.ornamentPrimary};
          }
        }
      }
    `},`;`),C=m(`span`,{target:`eanvvd47`})({name:`18ov00z`,styles:`display:flex;justify-content:space-between;align-items:flex-start;width:100%`}),w=e=>{let{disabled:t}=e;return t?`
    color: ${c(e)?.base?.textDisabled};
    cursor: default;
  `:``},T=m(`span`,{target:`eanvvd46`})(u,` `,e=>`
      color: ${c(e)?.base?.textPrimary};
      display: flex;
      white-space: pre-wrap;
    `,` `,w,`;`),E=m(`span`,{target:`eanvvd45`})(e=>{let{disabled:t}=e,n=a(e),r=i(e),o=c(e),s=o?.base?.ornamentDisabled;return`
      margin-right: ${n?.xs}px;
      margin-top: ${n?.xxxs}px;
      height: ${r?.s.height}px;
      color: ${o?.accent?.ornament};

      svg {
        height: ${r?.s.height}px;
        width: ${r?.s.width}px;
        ${t?`color: ${s}; fill: ${s};`:``}
      }
    `},`;`),D=m(`span`,{target:`eanvvd44`})(u,` `,e=>{let t=c(e),n=a(e);return`
      text-align: right;
      color: ${t?.base?.textPrimary};
      margin-left: ${n?.m}px;
    `},` `,w,`;`),O=m(`span`,{target:`eanvvd43`})(e=>{let t=a(e),n=i(e);return`
      display: flex;
      align-self: start;
      margin-right: ${t?.xs}px;
      margin-top: ${t?.xxs}px;
      height: ${n?.s.height}px;
    `},`;`),k=e=>{let{selected:t,disabled:n}=e,r=c(e),i=n?r?.base?.ornamentDisabled:r?.base?.ornamentPrimary;return`
    color: ${t?i:`transparent`};
  `},A={shouldForwardProp:e=>e!==`selected`&&e!==`disabled`},j=m(g,x({},{target:`eanvvd42`},A))(k,`;`),M=m(v,x({},{target:`eanvvd41`},A))(k,`;`),N=m(`svg`,{target:`eanvvd40`})(e=>{let{selected:t,disabled:n}=e,r=c(e),i=n?r?.base?.ornamentDisabled:r?.base?.ornamentPrimary;return`
      color: ${t?i:`transparent`};
    `},`;`)})),F,I,L,R=e((()=>{F=t(n()),y(),P(),I=t(r()),L=(0,F.forwardRef)(function(e,t){let{children:n,column:r=null,disabled:i,icon:a,isMultiSelect:o=!1,sdsStyle:s=`determinate`,sdsType:c=`default`,...l}=e,{selected:u=!1}=l,d=c===`action`,f=()=>o?s===`determinate`?(0,I.jsx)(O,{children:(0,I.jsx)(j,{...b,size:12,selected:u,disabled:i})}):(0,I.jsx)(O,{children:(0,I.jsx)(M,{...b,size:12,selected:u,disabled:i})}):(0,I.jsx)(O,{children:(0,I.jsx)(N,{viewBox:`0 0 12 12`,xmlns:`http://www.w3.org/2000/svg`,width:`12`,height:`12`,fill:`currentColor`,selected:u,disabled:i,children:(0,I.jsx)(`circle`,{cx:`6`,cy:`6`,r:`2`})})});return(0,I.jsxs)(S,{...l,disabled:i,ref:t,children:[!d&&f(),(0,I.jsxs)(C,{children:[(0,I.jsxs)(T,{selected:u,className:`primary-text`,disabled:i,children:[a&&(0,I.jsx)(E,{disabled:i,children:a}),n]}),r&&(0,I.jsx)(D,{disabled:i,children:r})]})]})})}));export{R as n,L as t};