import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Gt as i,Nt as a,Rt as o,Ut as s,co as c,f as l,io as u,oo as d,pt as f,ro as p,t as m,yt as h}from"./iframe-CFCsljY7.js";import{Mt as g,in as _,n as v,tn as y}from"./index.es-Bn1abwob.js";import{o as b,r as x}from"./utils-D15FvD48.js";import{n as S,t as C}from"./Button-D7nNiwek.js";import{n as w,t as T}from"./MenuItem-CQEuEy_2.js";import{n as E,t as D}from"./Menu-CqZhVbmN.js";var O,k,A,j,M,N,P,F=e((()=>{u(),c(),S(),m(),O=[`sdsStyle`,`selected`,`onPageChange`,`onNextPage`,`onPreviousPage`,`goToPage`,`totalCount`,`siblingCount`,`currentPage`,`pageSize`,`truncateDropdown`],k=p(C,{target:`e61vbx4`})(e=>{let t=s(e);return`
      width: 28px;
      height: 28px;
      cursor: "pointer";

      & svg {
        width: 12px;
        color: ${t?.base?.ornamentSecondary};
      }

      &:hover {
        & svg {
          color: ${t?.base?.ornamentSecondaryInteraction}
        }
      }
    `},`;`),A=p(`li`,{shouldForwardProp:e=>!O.includes(e),target:`e61vbx3`})(e=>{let{disabled:t,sdsStyle:n}=e,r=i(e),c=s(e),l=o(e);return`
      width: 28px;
      height: 28px;
      cursor: ${t?`auto`:`pointer`};
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: ${n===`round`?l?.rounded:l?.m}px;

      &[data-order="first"] {
        margin-right: ${r?.m}px;
      }

      &[data-order="last"] {
        margin-left: ${r?.m}px;
      }

      & svg {
        color: ${t?c?.base?.ornamentDisabled:c?.base?.ornamentSecondary};
      }

      &:hover {
        background-color: ${t?`transparent`:c?.base?.fillPrimaryInteraction};

        & svg {
          color: ${t?c?.base?.ornamentDisabled:c?.base?.ornamentSecondaryInteraction}
        }
      }

      ${a(e)}
    `},`;`),j=p(`ul`,{shouldForwardProp:e=>!O.includes(e),target:`e61vbx2`})(l,` display:flex;flex-wrap:wrap;padding:0;margin:0;& li{list-style:none;}`),M=e=>{let t=s(e);return d(`background-color:`,t?.base?.fillPrimaryInteraction,`;color:`,t?.base?.textPrimary,`;box-shadow:inset 0 0 0 1px `,t?.base?.borderSecondary,`;&:hover{box-shadow:inset 0 0 0 1px `,t?.base?.borderSecondary,`;}`,h(e),`;`,``)},N=p(`li`,{shouldForwardProp:e=>!O.includes(e),target:`e61vbx1`})(f,` `,e=>{let{selected:t,sdsStyle:n}=e,r=i(e),c=o(e),l=s(e);return d(`color:`,l?.base?.textSecondary,`;cursor:pointer;list-style:none;padding:0 `,r?.s,`px;min-width:28px;height:28px;margin-right:`,r?.s,`px;display:flex;justify-content:center;align-items:center;border-radius:`,n===`round`?c?.rounded:c?.l,`px;user-select:none;&:hover{background-color:`,l?.base?.fillPrimaryInteraction,`;color:`,l?.base?.textPrimary,`;}&:nth-last-of-type(-n + 2){margin-right:0;}`,t&&M(e),` `,a(e),`;`,``)},`;`),P=p(N,{target:`e61vbx0`})({name:`16nfuj0`,styles:`width:28px;max-width:28px`})})),I,L=e((()=>{u(),E(),I=p(D,{target:`e1v4jq3t0`})({name:`u0tllw`,styles:`& .MuiPaper-root{max-height:120px;}`})})),R,z,B,V=e((()=>{v(),R=t(n()),b(),w(),F(),L(),z=t(r()),B=e=>{let{pageList:t,onPageChange:n,sdsStyle:r}=e,[i,a]=(0,R.useState)(null),o=e=>{a(e.currentTarget)},s=()=>{a(null)};return(0,z.jsxs)(P,{sdsStyle:r,children:[(0,z.jsx)(k,{"aria-label":`Go to a page`,onClick:o,size:`small`,sdsStyle:`minimal`,sdsType:`secondary`,backgroundOnHover:!1,children:(0,z.jsx)(g,{...x,size:16})}),(0,z.jsx)(I,{anchorEl:i,keepMounted:!0,open:!!i,onClose:s,children:t.map(e=>(0,z.jsx)(T,{onClick:()=>{n(e),s()},sdsType:`action`,children:e},e))})]})}})),H,U,W,G=e((()=>{H=t(n()),U=(e,t)=>{let n=t-e+1;return Array.from({length:n},(t,n)=>n+e)},W=({totalCount:e,pageSize:t,siblingCount:n=1,currentPage:r})=>(0,H.useMemo)(()=>{let i=Math.ceil(e/t);if(n+5>=i)return U(1,i);let a=Math.max(r-n,1),o=Math.min(r+n,i),s=a>2,c=o<i-2,l=i;if(!s&&c){let e=3+2*n,t=U(1,e),r=U(e+1,i-1);return[...t,r,i]}if(s&&!c){let e=3+2*n,t=U(i-e+1,i);return[1,U(2,i-e),...t]}if(s&&c){let e=U(a,o),t=U(2,a-1),n=U(o+1,i-1);return[1,t,...e,n,l]}},[e,t,n,r])})),K,q,J,Y,X=e((()=>{v(),K=t(n()),b(),V(),F(),G(),q=t(r()),J=(e,t,n,r,i)=>{function a(e,t){(e.key===`Enter`||e.code===`Space`)&&r(t)}return e.map(e=>Array.isArray(e)?t?(0,q.jsx)(B,{pageList:e,onPageChange:r,sdsStyle:n},e.join(`-`)):(0,q.jsx)(N,{sdsStyle:n,children:(0,q.jsx)(k,{"aria-label":`Go to a page`,disabled:!0,size:`small`,sdsStyle:`minimal`,sdsType:`primary`,children:(0,q.jsx)(g,{...x,size:16})})},e.join(`-`)):(0,q.jsx)(N,{onClick:()=>r(e),onKeyDown:t=>a(t,e),selected:e===i,sdsStyle:n,tabIndex:0,children:e},e))},Y=(0,K.forwardRef)((e,t)=>{let{sdsStyle:n=`round`,onPageChange:r,onNextPage:i,onPreviousPage:a,totalCount:o,siblingCount:s=1,currentPage:c,pageSize:l,truncateDropdown:u=!0}=e;if(l<1)throw Error(`PageSize can not be smaller than 1!`);let d=W({currentPage:c,pageSize:l,siblingCount:s,totalCount:o})||[];if(c===0||d.length<2)return null;let f=d[d.length-1];return(0,q.jsxs)(j,{ref:t,...e,children:[(0,q.jsx)(A,{"aria-label":`Previous page`,"data-order":`first`,disabled:c===1,onClick:()=>c>1&&a(),onKeyDown:p,tabIndex:0,sdsStyle:n,children:(0,q.jsx)(_,{...x,size:12})},`prevPage`),J(d,u,n,r,c),(0,q.jsx)(A,{"aria-label":`Next page`,"data-order":`last`,disabled:c===f,onClick:()=>c!==f&&i(),onKeyDown:m,tabIndex:0,sdsStyle:n,children:(0,q.jsx)(y,{...x,size:12})},`onNextPage`)]});function p(e){(e.key===`Enter`||e.code===`Space`)&&c>1&&a()}function m(e){(e.key===`Enter`||e.code===`Space`)&&c!==f&&i()}})}));export{X as n,Y as t};