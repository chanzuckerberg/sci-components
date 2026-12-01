import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Bt as i,Gt as a,Ut as o,io as s,ro as c,t as l,v as u}from"./iframe-Bba6WxY4.js";import{Gt as d,n as f,s as p}from"./index.es-Bn1abwob.js";import{o as m,r as h}from"./utils-D15FvD48.js";var g,_,v=e((()=>{s(),l(),g=c(`div`,{target:`em85jr71`})(`display:flex;flex-direction:column;`,e=>{let t=a(e),n=o(e),r=e.borderIntent?n?.[e.borderIntent]?.border:`transparent`;return`
      gap: ${t?.s}px;
      position: relative;

      &::before {
        content: "";
        position: absolute;
        left: -${(t?.xs||0)+2}px;
        top: 0;
        bottom: 0;
        width: 2px;
        background-color: ${r};
        display: ${e.hasBorder?`block`:`none`};
      }
    `},`;`),_=c(`div`,{target:`em85jr70`})(u,` display:flex;align-items:start;`,e=>{let t=a(e),n=i(e),r=o(e)?.[e.intent];return`
      gap: ${t?.xs}px;
      color: ${r?.foreground};

      svg {
        margin-top: ${t?.xxxs}px;
        height: ${n?.xs.height}px;
        width: ${n?.xs.width}px;
        fill: ${r?.foreground};
        path {
          fill: ${r?.foreground};
        }
      }
    `},`;`)})),y,b,x,S,C=e((()=>{f(),y=t(n()),m(),v(),b=t(r()),x={negative:0,notice:1,positive:2},S=e=>{let{messages:t=[],children:n,border:r=!1,autoOrder:i=!0,orderBy:a,...o}=e,s=a?Object.fromEntries(a.map((e,t)=>[e,t])):x,c=y.useMemo(()=>{if(!(!t||t.length===0))return t.reduce((e,t)=>(s[e.intent]??999)<=(s[t.intent]??999)?e:t).intent},[t,s]),l=e=>{let{icon:t,intent:n}=e;if(t)return t;switch(n){case`positive`:return(0,b.jsx)(d,{...h,size:12});default:return(0,b.jsx)(p,{...h,size:12})}},u=y.useMemo(()=>i?[...t].sort((e,t)=>(s[e.intent]??999)-(s[t.intent]??999)):t,[t,i,s]);return(0,b.jsxs)(g,{borderIntent:c,hasBorder:r,...o,children:[n,u.map((e,t)=>(0,b.jsxs)(_,{intent:e.intent,children:[(0,b.jsx)(`span`,{children:l(e)}),(0,b.jsx)(`span`,{children:e.text})]},t))]})}}));export{C as n,S as t};