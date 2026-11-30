import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Ar as i,Bt as a,Gi as o,Gt as s,Ht as c,Rt as l,Ut as u,Vi as d,Yi as f,_n as p,b as m,g as h,io as g,ro as _,t as v,zi as y}from"./iframe-CFCsljY7.js";import{Gt as b,a as x,an as S,dt as C,en as ee,n as w,s as te}from"./index.es-Bn1abwob.js";import{o as T,r as E}from"./utils-D15FvD48.js";import{n as D,t as O}from"./Button-D7nNiwek.js";var k,A,j=e((()=>{g(),p(),v(),k=[`calloutTitle`,`collapsed`,`severity`,`sdsStyle`,`hideBody`],A=_(o,{shouldForwardProp:e=>!k.includes(e),target:`ez44obe0`})(m,` `,e=>{let{intent:t=`info`,sdsStyle:n,hideBody:r,collapsed:i}=e,o=s(e),p=l(e),m=a(e),h=c(e),g=u(e),_=g?.[t]?.ornament??`black`,v=g?.[t]?.surfaceSecondary??`white`;return`
      margin: ${o?.m}px 0;
      border-radius: ${p?.xl}px;
      color: ${h?.text?.primary};
      padding: ${o?.m}px;
      background-color: ${v};
      align-items: ${r&&n===`expandable`&&i||r&&n!==`expandable`?`center`:`flex-start`};

      .${f.icon} {
        margin-top: ${r&&n===`expandable`&&i||r&&n!==`expandable`?0:o?.xxxs}px;
        margin-right: ${o?.s}px;
        padding: 0;

        svg {
          height: ${m?.s.height}px;
          width: ${m?.s.width}px;
        }

        path {
          fill: ${_};
        }
      }

      .${f.message} {
        width: 100%;
        padding: 0;
        margin: 0;

        .${d.root} {
          margin: 0;
        }
      }

      .${f.action} {
        display: ${n===`persistent`?`none`:`block`};
        margin: 0 0 0 ${o?.s}px;
        padding: 0;
        align-items: flex-start;

        > button {
          padding: 0;
        }
      }
    `},`;`)})),M,N=e((()=>{M=`CalloutTitle`})),P,F=e((()=>{g(),p(),v(),P=_(y,{target:`e183mai80`})(h,` margin:0;`)})),I,L,R=e((()=>{N(),F(),I=t(r()),L=({children:e})=>(0,I.jsx)(P,{children:e}),L.displayName=M})),z,B=e((()=>{g(),v(),z=_(`div`,{target:`e1uu77bg0`})(m,` `,e=>{let{hideTitle:t=!1}=e,n=s(e);return`
      margin: ${t?0:n?.xs}px 0 0 0;
    `},`;`)})),V,H,U=e((()=>{B(),V=t(r()),H=({children:e,hideTitle:t})=>(0,V.jsx)(z,{hideTitle:t,children:e})})),W,G=e((()=>{g(),v(),W=_(`div`,{target:`ep2313k0`})(e=>{let{hideTitle:t=!1,hideBody:n=!1}=e,r=s(e);return`
      margin: ${t&&n?0:r?.m}px 0 0 0;
    `},`;`)})),K,q,J=e((()=>{G(),K=t(r()),q=({children:e,hideTitle:t,hideBody:n})=>(0,K.jsx)(W,{hideTitle:t,hideBody:n,children:e})})),Y,X,Z,Q,$,ne=e((()=>{p(),w(),Y=t(n()),T(),j(),R(),U(),J(),D(),X=t(r()),Z=`open`,Q=`closed`,$=e=>{let{autoDismiss:t,dismissed:n,icon:r,intent:a,sdsStage:o=Z,title:s,body:c,hideTitle:l=!1,hideBody:u=!1,sdsStyle:d=`persistent`,children:f,extraContent:p,...m}=e,[h,g]=(0,Y.useState)(n),[_,v]=(0,Y.useState)(o);(0,Y.useEffect)(()=>{g(n),t&&setTimeout(()=>{g(!0)},typeof t==`boolean`?8e3:t)},[n,t]);let y=t=>{g(!0),e?.onClose&&e?.onClose(t)},w=()=>{if(r!==void 0)return r;switch(a){case`positive`:return(0,X.jsx)(b,{...E,size:16});case`info`:return(0,X.jsx)(C,{...E,size:16});default:return(0,X.jsx)(te,{...E,size:16})}},T=e=>d===`expandable`?(0,X.jsx)(O,{"aria-label":e?`open`:`close`,onClick:()=>{v(e?Z:Q)},size:`large`,sdsType:`secondary`,sdsStyle:`minimal`,backgroundOnHover:!1,children:e?(0,X.jsx)(S,{...E,size:16}):(0,X.jsx)(ee,{...E,size:16})}):d===`dismissible`?(0,X.jsx)(O,{"aria-label":`Dismiss`,onClick:y,sdsType:`secondary`,sdsStyle:`minimal`,size:`large`,backgroundOnHover:!1,children:(0,X.jsx)(x,{...E,size:16})}):null,D=d===`expandable`&&_===Q||!1;return(0,X.jsx)(i,{in:!h,children:(0,X.jsxs)(A,{onClose:y,action:T(D),icon:w(),intent:a,collapsed:D||!1,sdsStyle:d,hideBody:u,...m,children:[!l&&(0,X.jsx)(L,{children:s}),!u&&(0,X.jsx)(H,{hideTitle:l,children:c}),d===`expandable`&&!D&&(0,X.jsxs)(q,{hideTitle:l,hideBody:u,children:[f,p]})]})})}}));export{R as i,ne as n,L as r,$ as t};