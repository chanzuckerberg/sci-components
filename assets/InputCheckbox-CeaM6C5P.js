import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./jsx-runtime-f3rHp9ZU.js";import{Bt as r,Ft as i,Gt as a,Ia as o,Nt as s,Pr as c,Pt as l,Rt as u,Ut as d,_n as f,b as p,io as m,oi as h,ro as g,t as _,x as v}from"./iframe-Bba6WxY4.js";import{Jt as y,n as b,q as x}from"./index.es-Bn1abwob.js";import{i as S,o as C,r as w,t as T}from"./utils-D15FvD48.js";var E,D,O,k,A,j,M,N,P,F=e((()=>{m(),f(),l(),_(),E={default:`base`,negative:`negative`,notice:`notice`,positive:`positive`},D=g(`span`,{target:`e79l7n56`})(e=>{let{intent:t=`default`}=e,n=r(e),a=i(e),o=E[t];return`
      height: ${n?.s.height}px;
      width: ${n?.s.width}px;
      border: ${a?.[o]?.default};
      border-radius: 2px;
    `},`;`),O=g(`div`,{target:`e79l7n55`})(e=>{let t=r(e),n=d(e);return`
      display: flex;
      align-items: center;
      justify-content: center;
      height: ${t?.s.height}px;
      width: ${t?.s.width}px;
      border-radius: 2px;
      background-color: ${n?.accent?.foreground};

      svg {
        height: ${t?.xs.height}px;
        width: ${t?.xs.width}px;
        color: ${n?.base?.ornamentPrimaryInverse};
      }
    `},`;`),k=g(h,{target:`e79l7n54`})(e=>{let{label:t}=e,n=a(e),r=u(e),i=d(e);return`
      &.${o.root} {
        ${s(e)}
        
        padding: 0;
        margin-right: ${t?n?.s:0}px;
        border-radius: ${r?.s}px;
        background-color: ${i?.base?.backgroundPrimary} !important;

        &:hover {
          background-color: transparent;
        }
      }
    `},`;`),A=g(`span`,{target:`e79l7n53`})({name:`7cafks`,styles:`display:flex;justify-content:start;flex-direction:column`}),j=g(`span`,{target:`e79l7n52`})(p,` `,e=>`
      margin-top: -${a(e)?.xxxs}px !important;
    `,`;`),M=g(`span`,{target:`e79l7n51`})(v,` `,e=>`
      color: ${d(e)?.base?.textSecondary};
    `,`;`),N=e=>{let t=d(e),n=i(e);return`
    user-select: none;

    ${D} {
      border: ${n?.base?.disabled};
    }

    ${O} {
      background-color: ${t?.base?.ornamentDisabled};
    }

    ${M} {
      color: ${t?.base?.textDisabled};
    }

    &:hover, &:active {
      ${D} {
        border: ${n?.base?.disabled};
      }

      ${O} {
        background-color: ${t?.base?.ornamentDisabled};
      }
    }
  `},P=g(c,{target:`e79l7n50`})(e=>{let{disabled:t}=e,n=d(e),r=i(e);return`
      align-items: start;
      margin-bottom: 0;
      margin-left: 0;
      margin-right: 0;
      width: fit-content;

      &:hover {
        ${D} {
          border: ${r?.base?.hover};
          background-color: ${t?`transparent`:n?.base?.fillPrimaryInteraction};
        }

        ${O} {
          background-color: ${n?.accent?.fillInteraction};
        }
      }

      &:active {
        ${D} {
          border: ${r?.base?.pressed};
        }

        ${O} {
          background-color: ${n?.accent?.fillPressed};
        }
      }

      ${t&&N(e)}
    `},`;`)})),I,L,R=e((()=>{b(),F(),C(),I=t(n()),L=e=>{let{caption:t,checkboxProps:n,disabled:r,intent:i=`default`,label:a,stage:o,value:s,classes:c=T,className:l,...u}=e,{root:d,labelCaptionContainer:f,label:p,caption:m,checkbox:h,checkboxCheckedIcon:g,checkboxDefaultIcon:_,checkboxIndeterminateIcon:v}=c,b;switch(o){case`checked`:b={...u,checked:!0,color:`primary`};break;case`unchecked`:b={...u,checked:!1,color:`default`};break;case`indeterminate`:b={...u,checked:!0,color:`primary`,indeterminate:!0};break;default:b=u}let C=t?(0,I.jsxs)(A,{className:S(f),children:[(0,I.jsx)(j,{className:S(p),children:a}),(0,I.jsx)(M,{className:S(m),children:t})]}):(0,I.jsx)(A,{className:S(f),children:(0,I.jsx)(j,{className:S(p),children:a})});return(0,I.jsx)(P,{control:(0,I.jsx)(k,{className:S(h),checkedIcon:(0,I.jsx)(O,{className:S(g),children:(0,I.jsx)(y,{...w,size:12})}),icon:(0,I.jsx)(D,{intent:i,className:S(_)}),indeterminateIcon:(0,I.jsx)(O,{className:S(v),children:(0,I.jsx)(x,{...w,size:12})}),intent:i,label:a,...n,...b}),disabled:r,label:a?C:null,value:s,className:S(d,l)})}}));export{R as n,L as t};