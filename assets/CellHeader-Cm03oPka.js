import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Gt as i,R as a,Ut as o,io as s,ro as c,t as l}from"./iframe-aUWOY_gM.js";import{an as u,en as d,n as f}from"./index.es-yVsw2E0O.js";import{o as p,r as m}from"./utils-D15FvD48.js";import{n as h,t as g}from"./Tooltip-BL5dc5AN.js";function _(){return _=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},_.apply(null,arguments)}var v,y,b,x,S,C,w,T,E,D,O=e((()=>{s(),f(),l(),v={center:`center`,left:`flex-start`,right:`flex-end`},y=[`active`,`horizontalAlign`,`shouldShowTooltipOnHover`,`tooltipProps`,`tooltipText`,`hideSortIcon`,`hover`,`shouldTruncate`],b=e=>{let{active:t=!1,hideSortIcon:n}=e,r=i(e),a=o(e);return`
    margin-left: ${r?.s}px;
    margin-bottom: ${r?.xxs}px;
    color: ${t?a?.accent?.foreground:`transparent`};
    display: ${n?t?`block`:`none`:`block`};
    outline: none !important;
  `},x={shouldForwardProp:e=>!y.includes(e)},S=c(d,_({},{target:`eyijci14`},x))(b,`;`),C=c(u,_({},{target:`eyijci13`},x))(b,`;`),w=()=>`
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
    word-break: break-all;
  `,T=c(`div`,{target:`eyijci12`})(a,` `,e=>{let{active:t=!1,horizontalAlign:n=`left`,hover:r=!0}=e,a=i(e),s=o(e),c=t?s?.accent?.foreground:s?.base?.textSecondary,l=t?s?.accent?.foregroundInteraction:s?.base?.textPrimary;return`
      outline: none;
      color: ${c};
      padding: ${a?.m}px !important;
      text-align: ${n};
      cursor: ${r?`pointer`:`default`};
      vertical-align: bottom;

      & .MuiButtonBase-root {
        outline: none;
      }

      &:hover {
        color: ${r?l:c};

        & .MuiButtonBase-root {
          color: ${l};
          opacity: 1;
        }

        & svg {
          color: ${t?s?.accent?.foregroundInteraction:s?.base?.ornamentSecondaryInteraction};
        }
      }
    `},`;`),E=c(`div`,{shouldForwardProp:e=>!y.includes(e),target:`eyijci11`})(a,` `,e=>{let{shouldTruncate:t=!1}=e;return`
      ${t&&w()}
    `},`;`),D=c(`div`,{shouldForwardProp:e=>!y.includes(e),target:`eyijci10`})(e=>{let{horizontalAlign:t=`left`}=e;return`
      align-items: flex-end;
      width: 100%;
      display: flex;
      justify-content: ${t?v[t]:`flex-start`};
    `},`;`)})),k,A,j,M,N=e((()=>{k=t(n()),p(),h(),O(),A=t(r()),j=e=>{let{active:t,children:n,direction:r=`desc`,hideSortIcon:i=!1,horizontalAlign:a,hover:o,shouldTruncate:s=!1}=e,c=(0,A.jsx)(r===`asc`?S:C,{...m,size:12,active:t,hideSortIcon:i});return(0,A.jsxs)(D,{horizontalAlign:a,children:[typeof n==`string`||typeof n==`number`?(0,A.jsx)(E,{shouldTruncate:s,children:n}):n,(!i||t)&&o&&c]})},M=(0,k.forwardRef)((e,t)=>{let{as:n=`th`,children:r,shouldShowTooltipOnHover:i=!1,tooltipProps:a,tooltipText:o=``,tooltipSubtitle:s,hover:c=!1,...l}=e;return i&&c?(0,A.jsx)(g,{arrow:!0,placement:`top-start`,subtitle:s,title:o,...a,children:(0,A.jsx)(T,{as:n,ref:t,hover:c,...l,children:(0,A.jsx)(j,{...e,hover:c,children:r})})}):(0,A.jsx)(T,{as:n,ref:t,hover:c,...l,children:(0,A.jsx)(j,{hover:c,...e,children:r})})})}));export{N as n,M as t};