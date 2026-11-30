import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Bt as i,Gi as a,Gt as o,Hr as s,Rt as c,Ti as l,Ut as u,Wt as d,_n as f,io as p,n as m,ro as h,t as g}from"./iframe-CFCsljY7.js";import{Gt as _,a as v,dt as y,n as b,s as x}from"./index.es-Bn1abwob.js";import{o as S,r as C}from"./utils-D15FvD48.js";import{n as w,t as T}from"./Button-D7nNiwek.js";var E,D,O,k,A,j=e((()=>{p(),f(),g(),w(),E=m(`xs`),D=[`slideDirection`],O=h(a,{shouldForwardProp:e=>!D.includes(e),target:`e1ktql9t2`})(E,` `,e=>{let{intent:t=`info`}=e,n=o(e),r=d(e),a=c(e),s=i(e),l=u(e),f=l?.[t]?.ornament??`black`;return`
      position: relative;
      overflow: hidden;
      background-color: ${l?.[t]?.surfaceSecondary??`white`};
      max-width: 480px;
      min-width: 280px;
      box-sizing: border-box;
      margin: ${n?.m}px 0;
      border-radius: ${a?.xl}px;
      color: ${l?.base?.textPrimary};
      padding: ${n?.m}px ${n?.m}px ${n?.m}px ${n?.l}px;
      align-items: flex-start;
      box-shadow: ${r?.s};

      &:before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: ${n?.xxs}px;
        height: 100%;
        background-color: ${l?.[t]?.ornament};
      }

      .MuiAlert-icon {
        margin-top: ${n?.xxxs}px;
        margin-right: ${n?.s}px;
        padding: 0;
        svg {
          height: ${s?.s.height}px;
          width: ${s?.s.width}px;
        }
        path {
          fill: ${f};
        }
      }

      .MuiAlert-message {
        padding: 0;
        margin-right: ${n?.m}px;
        width: 100%;

        > * {
          margin: ${n?.m}px 0px;

          &:last-child {
            margin-bottom: 0;
          }
        }

        button {
          display: block;
        }
      }

      .MuiAlert-action {
        margin-right: 0;
        padding: 0;
        align-items: flex-start;
        margin-top: ${n?.xxs}px;

        > button {
            padding: 0;
          }
        }
      }
    `},`;`),k=h(`div`,{target:`e1ktql9t1`})(e=>{let{buttonPosition:t=`right`}=e;return`
      display: flex;
      justify-content: ${t===`left`?`flex-start`:`flex-end`};
    `},`;`),A=h(T,{target:`e1ktql9t0`})(e=>{let t=o(e);return`
      position: absolute;
      right: ${t?.m}px;
      top: ${t?.m}px;
    `},`;`)})),M,N,P,F=e((()=>{f(),b(),M=t(n()),S(),w(),j(),N=t(r()),P=({autoDismiss:e,children:t,dismissed:n,slideDirection:r=`left`,intent:i,onClose:a,buttonOnClick:o,buttonText:c,buttonPosition:u,icon:d,...f})=>{let[p,m]=(0,M.useState)(n),h={...f};delete h.extraContent,(0,M.useEffect)(()=>{m(n),e&&setTimeout(()=>{m(!0)},typeof e==`boolean`?8e3:e)},[n,e]);let g=e=>{m(!0),a&&a(e)},b=()=>{if(d!==void 0)return d;switch(i){case`positive`:return(0,N.jsx)(_,{...C,size:16});case`info`:return(0,N.jsx)(y,{...C,size:16});default:return(0,N.jsx)(x,{...C,size:16})}};return(0,N.jsx)(N.Fragment,{children:(0,N.jsx)(s,{in:!p,direction:r,mountOnEnter:!0,unmountOnExit:!0,timeout:250,children:(0,N.jsx)(l,{children:(0,N.jsxs)(O,{onClose:a?g:void 0,action:a?(0,N.jsx)(A,{onClick:g,sdsStyle:`minimal`,sdsType:`secondary`,"data-testid":`notificationCloseButton`,backgroundOnHover:!1,children:(0,N.jsx)(v,{...C,size:16})}):null,icon:b(),className:`elevated`,intent:i,slideDirection:r,...h,children:[t,o!==void 0&&(0,N.jsx)(k,{buttonPosition:u,children:(0,N.jsx)(T,{sdsStyle:`minimal`,sdsType:`secondary`,size:`medium`,onClick:o,children:c})})]})})})})}}));export{F as n,P as t};