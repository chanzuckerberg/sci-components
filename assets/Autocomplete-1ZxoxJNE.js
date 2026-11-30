import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Bt as i,D as a,Fa as o,Fi as s,Ft as c,Gt as l,Ja as u,Ka as d,Ra as f,Rt as p,Ut as m,Wt as h,_n as g,da as _,ii as v,io as y,ki as b,nn as x,pa as S,rn as C,ro as w,t as T,vr as E,x as D}from"./iframe-aUWOY_gM.js";import{X as ee,i as te,n as O}from"./index.es-yVsw2E0O.js";import{c as k,o as A,r as j,t as ne}from"./utils-D15FvD48.js";import{n as M,t as N}from"./Button-CNsnPO40.js";import{i as P,n as F,r as I,t as L}from"./InputSearch-8FmvAy9g.js";import{n as R,t as re}from"./MenuItem-DeeJfrUe.js";import{n as ie,t as ae}from"./userTabbing-BNIxhW0A.js";var z,oe,se,ce,le,ue,de,B=e((()=>{y(),g(),F(),T(),C(),z=[`count`,`keepSearchOnSelect`,`search`,`InputBaseProps`,`PopperBaseProps`,`onClickAway`,`hasGroupBy`],oe=w(b,{shouldForwardProp:e=>!z.includes(e),target:`eelfr3l5`})(`+.`,f.popper,`>.`,f.paper,` .`,f.groupLabel,`{`,a,`;}`,e=>{let{search:t,groupBy:n}=e,r=l(e),i=c(e),a=m(e);return`
      ${!t&&`height: 0; margin: 0 !important;`};
      
      // (masoudmanson): We need to apply the focus styles to the input element
      // when the user is tabbing through the options. To find out more, take a
      // look at the useDetectUserTabbing hook.
      &[data-user-is-tabbing="true"]:focus-within {
        border-radius: 4px;
        outline: 2px solid ${a?.base?.borderPrimaryInteraction};
        outline-offset: 1px;
      }

      .MuiFormControl-root {
        outline: none;
      }

      .MuiOutlinedInput-root.MuiInputBase-formControl.MuiInputBase-adornedEnd {
        padding: 0 ${r?.m}px;

        .MuiAutocomplete-input {
          padding: ${r?.xs}px ${r?.s}px;
        }
      }

      & + .${f.popper} > .${f.paper} {
        .${f.listbox} {
          max-height: 40vh;
          /* (v9): the listbox now renders as a MenuList, which (unlike MUI's
             default AutocompleteListbox) has no overflow. Restore it so the
             listbox is the scrollable region instead of the Paper. */
          overflow: auto;
          padding: 0 ${n?0:r?.xs}px;

          .${f.option} {
            min-height: unset;

            &.${f.focused} {
              background-color: ${a?.base?.fillPrimaryInteraction};
            }

            &[aria-selected="true"] {
              background-color: ${a?.base?.surfacePrimary};
            }

            &[aria-disabled="true"] {
              opacity: 1;
            }

            &[aria-selected="true"].${f.focused} {
              background-color: ${a?.base?.fillPrimaryInteraction};
            }
          }

          & > li:last-child .${f.groupUl} {
            border-bottom: none;
            margin-bottom: 0;
            padding-bottom: 0;
          }
        }

        .${f.groupLabel} {
          top: 0;
          color: ${a?.base?.textSecondary};
          background-color: ${a?.base?.surfacePrimary};
          padding: 0 ${r?.m}px;
        }

        .${f.groupUl} {
          position: relative;
          margin: 0 0 ${r?.s}px;
          border-bottom: ${i?.base?.divider};
          padding: ${r?.xxs}px ${r?.xs}px;

          & li:last-of-type {
            position: relative;
          }
        }

        .${f.noOptions} {
          padding: ${r?.xxs}px ${r?.m}px ${r?.xs}px;
        }

        .${f.loading} {
          padding: 0 ${r?.xs}px;
        }
      }
    `},`;`),se=w(`div`,{shouldForwardProp:e=>!z.includes(e),target:`eelfr3l4`})(e=>{let{search:t}=e;if(!t)return`
        border: 0;
        padding: 0;
        white-space: nowrap;
        clip-path: inset(100%);
        clip: rect(0 0 0 0);
        overflow: hidden;
        margin: 0;
        speak: none;
      `},`;`),ce=w(L,{shouldForwardProp:e=>!z.includes(e),target:`eelfr3l3`})(`background-color:transparent!important;margin:0;.MuiInputBase-root{width:100%;}caret-color:`,({search:e})=>e?`auto`:`transparent`,`;`),le=w(_,{target:`eelfr3l2`})(e=>{let t=p(e),n=h(e),r=c(e),i=l(e),a=m(e);return`
      background-image: none;
      padding: ${i?.xs}px 0;
      background-color: ${a?.base?.surfacePrimary};
      border: ${r?.none};
      outline: 1px solid ${x(a?.base?.borderSecondary||`#000`,15)};
      border-radius: ${t?.l}px;
      box-shadow: ${n?.m};
      box-sizing: border-box;
    `},`;`),ue=w(`div`,{target:`eelfr3l1`})(D,` `,e=>{let{disabled:t}=e,n=m(e);return`
      color: ${t?n?.base?.textDisabled:n?.base?.textSecondary};
      white-space: pre-wrap;
    `},`;`),de=w(`div`,{target:`eelfr3l0`})({name:`1fttcpj`,styles:`display:flex;flex-direction:column`})})),V,H,fe,U,W=e((()=>{g(),V=t(n()),S(),O(),A(),M(),P(),R(),B(),ae(),H=t(r()),fe=t(n()),U=e=>{let{multiple:t,disableCloseOnSelect:n=t,getOptionLabel:r=q,InputBaseProps:i=ne,isOptionEqualToValue:a=J,keepSearchOnSelect:c=!1,label:l=`Label`,loading:d=!1,loadingText:f=``,noOptionsText:p=`No options`,onInputChange:m=k,renderOption:h=he,renderValue:g=me,search:_=!1,clearOnBlur:v=!1,blurOnSelect:y=!t,onClickAway:b,onClick:x,onOpen:S,onClose:C,disabled:w,intent:T=`default`}=e,D=u(),O=(0,V.useRef)(null),[A,M]=(0,V.useState)(``);ie(O);let P=R(),F=(0,V.useRef)(null),L=ae(F);return(0,H.jsx)(oe,{ref:O,clearOnBlur:v,disableCloseOnSelect:n,disablePortal:!0,renderValue:g,loading:d,loadingText:f,noOptionsText:p,renderOption:h,getOptionLabel:r,isOptionEqualToValue:a,inputValue:A,renderInput:B,multiple:t,onOpen:W,onClose:G,...e,blurOnSelect:!t&&y,onBlur:U,onInputChange:K,disabled:w||!_,onChange:z,slots:{paper:le,popper:P,listbox:L,...e.slots}});function R(){return(0,V.useCallback)(e=>(0,H.jsx)(s,{modifiers:[{enabled:!0,name:`offset`,options:{offset:[0,D.app?.spacing.s]}}],...e}),[])}function ae(e){return(0,V.useMemo)(()=>(0,V.forwardRef)(function(t,n){let r=o(n,e);return(0,H.jsx)(E,{...t,ref:r})}),[])}function z(t,n,r,i){if(F.current){let e=F.current.scrollTop;requestAnimationFrame(()=>{F.current&&(F.current.scrollTop=e)})}e.onChange?.(t,n,r,i)}function B(e){return(0,H.jsx)(se,{search:_,children:(0,H.jsx)(ce,{id:`location-search`,"aria-label":`Search Input`,tabIndex:_?0:-1,"aria-hidden":!_,label:l,placeholder:l,ref:e.slotProps.input.ref,search:_,onKeyDown:e=>{e.key===`Backspace`&&e.stopPropagation()},slotProps:{htmlInput:e.slotProps.htmlInput,input:{...e.slotProps.input.ref,"aria-hidden":!_,endAdornment:(0,H.jsx)(I,{position:`end`,children:A&&(0,H.jsx)(N,{tabIndex:_?0:-1,"aria-hidden":!_,disabled:!_,"aria-label":`Clear Button`,className:`input-search-clear-icon`,onClick:pe,sdsType:`secondary`,size:`large`,sdsStyle:`minimal`,backgroundOnHover:!1,children:(0,H.jsx)(te,{...j,size:16})})}),inputMode:_?`text`:`none`,startAdornment:(0,H.jsx)(I,{position:`start`,children:(0,H.jsx)(N,{"aria-label":`Search Button`,tabIndex:_?0:-1,"aria-hidden":!_,disabled:!_,sdsType:`secondary`,size:`large`,sdsStyle:`minimal`,backgroundOnHover:!1,children:(0,H.jsx)(ee,{...j,size:16})})})}},intent:T,...i})})}function U(t){v&&M(``),e.onBlur?.(t)}function W(e){S?.(e),x?.(e)}function G(e,t){C?.(e,t),b?.(e,t)}function K(e,n,r){t?r===`clear`?M(``):(r===`input`||r===`reset`&&!c)&&M(n):M(r===`input`?n:``),m&&m(e,n,r)}function pe(){M(``),m&&m({target:{value:``}},``,`clear`)}function q(e){return typeof e==`object`&&`name`in e?e.name:e.toString()}function J(e,t){return typeof t==`object`&&t&&`name`in t?e.name===t.name:e.name===t}function me(){return null}function he(e,n,{selected:i}){let a,{component:o,details:s,count:c,icon:l,disabled:u,...d}=n,f=r(n);return a=o||(0,H.jsxs)(de,{children:[f,s&&(0,H.jsx)(ue,{disabled:u,className:`menuItem-details`,children:s})]}),(0,fe.createElement)(re,{column:c,disabled:u||e[`aria-disabled`]===!0,icon:l,isMultiSelect:t,selected:i,...e,...d,key:n.name},a)}}})),G,K,pe=e((()=>{y(),T(),G=w(`div`,{target:`e1teds5i1`})(e=>{let{width:t=280}=e;return`
      position: relative;
      width: ${t}px;
    `},`;`),K=w(`p`,{target:`e1teds5i0`})(a,` `,e=>{let t=l(e);return`
      color: ${m(e)?.base?.textSecondary};
      padding: 0 ${t?.xs}px ${t?.xxs}px;
      margin: 0;
    `},`;`)})),q,J,me,he=e((()=>{q=t(n()),W(),pe(),J=t(r()),me=e=>{let{autocompleteProps:t,onValueChange:n,value:r,multiple:i,label:a,InputBaseProps:o,popperOpen:s,inputValue:c,...l}=e,{name:u,width:d,props:f}=t,[p,m]=(0,q.useState)(v(i,r)),[h,g]=(0,q.useState)(v(i,r));(0,q.useEffect)(()=>{r!==void 0&&m(r)},[r]);let _=(0,q.useCallback)((e,t,r,a)=>{f?.onChange?.(e,t,r,a),n(u,e,t,r,a),i?g(t):t&&!Array.isArray(t)&&Object.prototype.hasOwnProperty.call(t,`name`)&&m(t)},[u,i,n,f]);return(0,J.jsxs)(G,{width:d,className:`SdsAutocompleteMultiColumn-column-root`,children:[(0,J.jsx)(K,{className:`SdsAutocompleteMultiColumn-column-title`,children:u}),(0,J.jsx)(U,{label:a,InputBaseProps:o,open:s,multiple:i,inputValue:c,options:t.options,onChange:_,value:i?h:p,search:!1,...l,...t.props,groupBy:void 0})]});function v(e,t){return t===void 0?e?[]:null:t}}})),Y,ge,_e,ve,ye,be=e((()=>{y(),g(),F(),T(),Y=[`anchorEl`,`count`,`keepSearchOnSelect`,`search`,`InputBaseProps`,`title`,`PopperBaseProps`,`onClickAway`,`ClickAwayListenerProps`],ge=w(s,{shouldForwardProp:e=>!Y.includes(e)||e===`anchorEl`,target:`e48e76h3`})(e=>{let t=p(e),n=h(e),r=l(e),i=c(e);return`
      background-color: ${m(e)?.base?.surfacePrimary};
      background-image: none;
      border: ${i?.none};
      border-radius: ${t?.l}px;
      box-shadow: ${n?.m};
      padding: ${r?.s}px ${r?.xs}px ${r?.xs}px;
      box-sizing: border-box;
      z-index: 1400;

      .${f.popper}.${f.popperDisablePortal} {
        position: relative !important;
        transform: none !important;
      
        .MuiPaper-root .${f.listbox} {
          padding: 0;
        }
      }
    `},`;`),_e=w(_,{shouldForwardProp:e=>!Y.includes(e),target:`e48e76h2`})(e=>{let t=h(e);return`
      background-color: ${m(e)?.base?.surfacePrimary};
      background-image: none;
      box-shadow: ${t?.none};
      margin: 0;
      border-radius: 0;
      padding-top: 0;
      padding-bottom: 0;
    `},`;`),ve=w(`div`,{target:`e48e76h1`})({name:`zjik7`,styles:`display:flex`}),ye=w(L,{shouldForwardProp:e=>!Y.includes(e),target:`e48e76h0`})(({search:e})=>!e&&`height: 0; display: none; margin: 0 !important;`,` margin:0;.MuiInputBase-root{width:100%;}caret-color:`,({search:e})=>e?`auto`:`transparent`,`;`)})),xe,Se,Ce=e((()=>{g(),T(),xe=d(`div`)`
  ${e=>{let t=l(e);return`
      position: relative;
      width: 1px;
      background-color: ${m(e)?.base?.divider};
      margin: 0 ${t?.xs}px;
    `}}
`,Se=d(`span`)`
  ${e=>{let t=l(e),n=i(e),r=m(e);return`
      background-color: ${r?.base?.surfacePrimary};
      position: absolute;
      right: -${t?.xs}px;
      top: -${t?.xxxs}px;

      svg {
        color: ${r?.base?.ornamentDisabled};
        width: ${n?.xs.width}px;
        height: ${n?.xs.height}px;
      }
    `}}
`})),X,we,Te=e((()=>{Ce(),X=t(r()),we=({icon:e})=>(0,X.jsx)(xe,{children:e&&(0,X.jsx)(Se,{children:e})})})),Z,Q,Ee,De=e((()=>{g(),O(),Z=t(n()),A(),M(),P(),he(),be(),ae(),Te(),Q=t(r()),Ee=e=>{let{InputBaseProps:t,open:n,PopperPlacement:r=`bottom-start`,PopperBaseProps:i,search:a=!1,label:o=`Search`,onClickAway:s,onClick:c,ClickAwayListenerProps:l,options:d,onInputChange:f,onBlur:p,multiple:m,value:h,onChange:g,PopperComponent:_=ge,...y}=e,b=u(),x=n!==void 0,[S,C]=(0,Z.useState)(``),[w,T]=(0,Z.useState)(x?n:!1);(0,Z.useEffect)(()=>{x&&T(n)},[x,n]);let E=(0,Z.useRef)(null),[D,O]=Z.useState(null);ie(E),(0,Z.useEffect)(()=>{O(E?.current)},[E]);let[k,A]=(0,Z.useState)({});(0,Z.useEffect)(()=>{h!==void 0&&A(h)},[d,h]);let ne=(e,t,n,r,i)=>{A(t=>({...t,[e]:n})),g?.(t,{...k,[e]:n},r,i)};return(0,Q.jsx)(v,{onClickAway:R,...l,children:(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(ye,{id:`location-search`,label:o,placeholder:o,value:S,onChange:F,onClick:P,onBlur:L,ref:E,search:a,onKeyDown:re,slotProps:{input:{...t?.ref,endAdornment:(0,Q.jsx)(I,{position:`end`,children:S&&(0,Q.jsx)(N,{"aria-label":`clear-button`,className:`input-search-clear-icon`,sdsType:`secondary`,size:`large`,sdsStyle:`minimal`,onClick:M,backgroundOnHover:!1,children:(0,Q.jsx)(te,{...j,size:16})})}),inputMode:`text`,startAdornment:(0,Q.jsx)(I,{position:`start`,children:(0,Q.jsx)(N,{"aria-label":`search-button`,sdsType:`secondary`,size:`large`,sdsStyle:`minimal`,backgroundOnHover:!1,children:(0,Q.jsx)(ee,{...j,size:16})})})}},...t}),D&&(0,Q.jsx)(_,{modifiers:[{name:`offset`,options:{offset:[0,b.app?.spacing.s]}}],open:w,anchorEl:D,placement:r,disablePortal:!0,...i,children:(0,Q.jsx)(ve,{className:`SdsAutocompleteMultiColumn-wrapper`,children:d.map((e,n)=>(0,Q.jsxs)(Z.Fragment,{children:[(0,Q.jsx)(me,{autocompleteProps:e,onValueChange:ne,value:k?k[e.name]:void 0,multiple:m,label:o,InputBaseProps:{...t,autoFocus:!1,tabIndex:-1},popperOpen:w,inputValue:S,slots:{paper:_e},...y},e.name),n<d.length-1&&(0,Q.jsx)(we,{icon:e.icon})]},e.name+n))})})]})});function M(){C(``),f?.({target:{value:``}},``,`clear`)}function P(e){c?.(e),!x&&T(!w)}function F(e){C(e.target.value),f&&(e.target.value===``?f(e,``,`clear`):f(e,e.target.value,`input`))}function L(t){e.clearOnBlur&&C(``),p?.(t)}function R(e){if(w){if(s?.(e,`blur`),x)return;T(!1)}}function re(t){if(e?.onKeyDown)e?.onKeyDown?.(t);else if(t.key===`Backspace`&&t.stopPropagation(),t.key===`Escape`){if(x){c?.();return}T(!1)}else T(!0)}}})),$,Oe,ke=e((()=>{n(),W(),B(),De(),be(),$=t(r()),Oe=e=>{let{options:t,value:n,onChange:r,...i}=e;return t&&t[0]&&`options`in t[0]?t.length>1?(0,$.jsx)(Ee,{options:t,value:n,onChange:r,...i,groupBy:void 0}):(0,$.jsx)(U,{options:t[0].options,value:n,onChange:r,...i}):(0,$.jsx)(U,{options:t,onChange:r,value:n,...i})}}));export{le as a,be as i,ke as n,B as o,ge as r,Oe as t};