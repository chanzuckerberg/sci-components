import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{E as i,Gt as a,Ka as o,L as s,Rt as c,Ut as l,Wt as u,_n as d,bi as f,ci as p,co as m,f as h,fi as g,io as _,mi as v,oo as y,ro as b,t as x,ui as S,x as ee,xi as C,z as w}from"./iframe-aUWOY_gM.js";import{i as T,o as E,s as te,t as D}from"./utils-D15FvD48.js";import{n as O,t as k}from"./Button-CNsnPO40.js";import{n as A,r as j,t as M}from"./warnings-B9GVZ91K.js";var N,P,ne,re,ie,ae,oe,se,ce,le=e((()=>{_(),d(),x(),m(),f(),N=[`visualElement`,`sdsType`,`imagePosition`,`imagePadding`,`overlineText`,`titleText`,`subtitleText`,`metadataText`,`contentBlock`,`decorativeBorder`,`boundingBox`,`buttons`,`visualElementType`,`image`,`icon`,`buttonsPosition`,`clickableCard`,`imageSize`,`clickableCardProps`,`cardSdsType`,`classes`],P=(e,t,n)=>e===`wide`&&t===`image`?n===`left`?`row`:`row-reverse`:t===`icon`?`row`:`column`,ne=(e,t,n,r,i)=>e===`image`?t&&n&&(r&&i===`left`||i===`right`):t&&n,re=b(v,{shouldForwardProp:e=>!N.includes(e),target:`e1dovfyq5`})(e=>{let{imagePosition:t=`left`,sdsType:n=`wide`,boundingBox:r=!0,decorativeBorder:i=!1,imagePadding:o=!1,visualElementType:s,clickableCard:d=!1}=e,f=l(e),p=c(e),m=u(e),h=a(e),g=P(n,s,t),_=ne(s,r,i,o,t);return y(`position:relative;display:flex;background-color:transparent;background-image:none;flex-direction:`,g,`;overflow:visible!important;box-shadow:none;border-radius:`,p?.xl,`px;.MuiCardActionArea-focusHighlight{background:transparent;}&:hover,&:active{box-shadow:`,d?m?.l:m?.none,`!important;}`,r&&y(`border:1px solid `,f?.base?.borderSecondary,`;background-color:`,f?.base?.backgroundPrimary,`;`,``),` `,_&&y(`&:before{content:"";position:absolute;background-color:`,f?.accent?.foreground,`;z-index:10;`,n===`wide`&&y(`top:-1px;bottom:-1px;left:-1px;width:`,h?.xs,`px;border-top-left-radius:`,p?.xl,`px;border-bottom-left-radius:`,p?.xl,`px;`,``),` `,n===`narrow`&&y(`height:`,h?.xs,`px;top:-1px;left:-1px;right:-1px;border-top-left-radius:`,p?.xl,`px;border-top-right-radius:`,p?.xl,`px;`,``),`;}`,``),` `,n===`wide`&&_&&y(`border-top-left-radius:`,p?.l,`px;border-bottom-left-radius:`,p?.l,`px;`,``),` `,n===`narrow`&&_&&y(`border-top-left-radius:`,p?.l,`px;border-top-right-radius:`,p?.l,`px;`,``),`;`,``)},`;`),ie=b(C,{shouldForwardProp:e=>!N.includes(e),target:`e1dovfyq4`})(e=>{let{imagePosition:t=`left`,cardSdsType:n=`wide`,visualElementType:r}=e,i=l(e),a=c(e);return`
      display: flex;
      flex-direction: ${P(n,r,t)};
      align-items: unset;
      height: 100%;
      width: 100%;
      padding: 0;
      margin: 0;
      overflow: auto;
      text-align: unset;
      border-radius: ${a?.xl}px;

      background-color: ${i?.base?.backgroundPrimary};

      &:hover,
      &:active {
        background-color: ${i?.base?.surfacePrimary};
      }
    `},`;`),ae=b(`div`,{shouldForwardProp:e=>!N.includes(e),target:`e1dovfyq3`})(e=>{let{boundingBox:t=!0}=e,n=a(e);return y(t?y(`padding:`,n?.xl,`px 0 `,n?.xl,`px `,n?.xl,`px;`,``):y(`padding-right:`,n?.xl,`px;`,``),`;`,``)},`;`),oe=b(`div`,{shouldForwardProp:e=>!N.includes(e),target:`e1dovfyq2`})(e=>{let{boundingBox:t=!0,sdsType:n=`wide`,visualElementType:r}=e,i=a(e),o=n===`narrow`?r===`image`?`${i?.xl}px 0 0 0`:0:`0 0 0 ${i?.xl}px`;return y(`display:flex;flex-direction:column;min-width:100px;width:100%;height:100%;`,t?y(`padding:`,i?.xl,`px;`,``):y(`padding:`,o,`;`,``),`;`,``)},`;`),se=b(S,{shouldForwardProp:e=>!N.includes(e),target:`e1dovfyq1`})(h,` `,e=>{let t=l(e),n=a(e);return`
      color: ${t?.base?.textPrimary};
      margin: ${n?.l}px 0 0;
      padding: 0;
      white-space: pre-wrap;
    `},`;`),ce=b(`div`,{target:`e1dovfyq0`})({name:`1x7nnnc`,styles:`display:flex;flex-direction:column;justify-content:space-between;height:100%`})})),F,ue,I,L,R,z,B=e((()=>{d(),x(),F=[`visualElement`,`sdsType`,`imagePosition`,`imagePadding`,`overlineText`,`titleText`,`subtitleText`,`metadataText`,`contentBlock`],ue=o(`div`,{shouldForwardProp:e=>!F.includes(e)})`
  ${e=>`
      display: flex;
      flex-direction: column;
      gap: ${a(e)?.xxs}px;
    `}
`,I=o(`p`,{shouldForwardProp:e=>!F.includes(e)})`
  ${i}
  ${e=>`
      color: ${l(e)?.base?.textSecondary};
      margin: 0;
    `}
`,L=o(`p`,{shouldForwardProp:e=>!F.includes(e)})`
  ${w}
  ${e=>`
      color: ${l(e)?.base?.textPrimary};
      margin: 0;
    `}
`,R=o(`p`,{shouldForwardProp:e=>!F.includes(e)})`
  ${s}
  ${e=>`
      color: ${l(e)?.base?.textPrimary};
      margin: 0;
    `}
`,z=o(`p`,{shouldForwardProp:e=>!F.includes(e)})`
  ${ee}
  ${e=>{let t=l(e),n=a(e);return`
      color: ${t?.base?.textSecondary};
      margin: ${n?.s}px 0 0 0;
    `}}
`})),V,H,U,W,de,fe,pe,me,he=e((()=>{V=t(n()),B(),E(),H=t(r()),U=e=>({text:t,className:n})=>t?typeof t==`string`?(0,H.jsx)(e,{className:T(n),children:t}):t:null,W=U(I),de=U(L),fe=U(R),pe=U(z),me=(0,V.forwardRef)(function(e,t){let{overlineText:n,titleText:r,subtitleText:i,metadataText:a,classes:o=D}=e,{cardHeader:s,cardOverline:c,cardTitle:l,cardSubtitle:u,cardMetadata:d}=o;return(0,H.jsxs)(`div`,{ref:t,children:[(0,H.jsxs)(ue,{className:T(s),children:[(0,H.jsx)(W,{text:n,className:c}),(0,H.jsx)(de,{text:r,className:l}),(0,H.jsx)(fe,{text:i,className:u})]}),(0,H.jsx)(pe,{text:a,className:d})]})})})),ge,G,_e=e((()=>{_(),d(),x(),ge=[`buttonsPosition`],G=b(g,{shouldForwardProp:e=>!ge.includes(e),target:`ewfyato0`})(e=>{let{buttonsPosition:t=`left`}=e,n=a(e);return`
      margin: 0;
      padding: ${n?.xl}px 0 0;
      display: flex;
      gap: ${n?.m}px;
      justify-content: ${t===`right`?`flex-end`:`flex-start`};

      & > * {
        margin: 0 !important;
      }
    `},`;`)})),K,q,ve,J,ye=e((()=>{K=t(n()),_e(),O(),A(),E(),q=t(r()),ve=e=>K.isValidElement(e)&&e.type===k?!0:(j(M.ContentCardActionsOnlyButtons),!1),J=(0,K.forwardRef)(function(e,t){let{buttonsPosition:n,clickableCard:r,children:i,classes:a=D}=e,{cardActions:o}=a,s=K.Children.toArray(Array.isArray(i)?i:[i]).filter(ve);if(r){s.length>1&&j(M.ClickableContentCardNumberOfButtons);let e=s.shift();return e?(0,q.jsx)(G,{ref:t,buttonsPosition:n,className:T(o),children:[K.cloneElement(e,{component:`div`,...e?.props})]}):null}return(0,q.jsx)(G,{ref:t,buttonsPosition:n,className:T(o),children:s})})})),be,xe,Se=e((()=>{x(),d(),be=[`imagePadding`,`boundingBox`,`sdsType`,`imageSize`,`image`,`imagePosition`],xe=o(`div`,{shouldForwardProp:e=>!be.includes(e)})`
  ${e=>{let{imagePadding:t=!1,boundingBox:n=!0,sdsType:r=`wide`,imagePosition:i=`left`}=e,o=a(e),s=c(e),l=s?.xl?`calc(${s.xl}px - 1px)`:`0`;return y`
      display: flex;
      align-items: start;
      ${r===`narrow`&&`justify-content: center;`}

      img {
        border-radius: ${n&&t?0:r===`narrow`?`${l} ${l} 0 0`:i===`left`?`${l} 0 0 ${l}`:`0 ${l} ${l} 0`};
      }

      ${!n||!t?y`
          padding: 0;
        `:r===`narrow`?y`
          padding: ${o?.xl}px;
          padding-bottom: 0;
        `:y`
        padding: ${o?.xl}px;
        ${i===`left`?`padding-right: 0;`:`padding-left: 0;`}
      `}
    `}}
`})),Y,X,Z,Ce=e((()=>{Y=t(n()),Se(),d(),X=t(r()),Z=(0,Y.forwardRef)(function(e,t){let{image:n,imageSize:r,sdsType:i,className:a}=e,o={height:`100%`,maxHeight:i===`narrow`?r:`100%`,maxWidth:i===`narrow`?`100%`:r,minHeight:r,minWidth:i===`narrow`?`unset`:r,width:`100%`},s=typeof n==`string`?(0,X.jsx)(p,{component:`img`,src:n,alt:`Content Card Media`,sx:{...o}}):Y.isValidElement(n)&&n.type===p?Y.cloneElement(n,{component:`img`,sx:{...n.props.sx,...o}}):Y.isValidElement(n)?Y.cloneElement(n,{style:{...o,objectFit:`cover`,objectPosition:`center`}}):null;return(0,X.jsx)(xe,{ref:t,...e,className:a,children:s})})})),we=e((()=>{})),Q,$,Te,Ee,De,Oe=e((()=>{Q=t(n()),d(),le(),he(),ye(),E(),Ce(),we(),B(),$=t(r()),Te=e=>{let[t,n]=(0,Q.useState)(!1);return{dynamicSdsType:t?`narrow`:e,handleResize:e=>{e<595&&!t?n(!0):e>605&&t&&n(!1)},isNarrow:t}},Ee=(e,t,n,r)=>Q.Children.map(e,e=>Q.isValidElement(e)&&e.type===J?Q.cloneElement(e,{...e.props,buttonsPosition:n,classes:r,clickableCard:t}):e),De=Q.forwardRef((e,t)=>{let{visualElementType:n=`none`,image:r,icon:i,imagePadding:a=!1,imageSize:o=300,overlineText:s,titleText:c,subtitleText:l,metadataText:u,boundingBox:d=!0,children:f,sdsType:p=`wide`,clickableCard:m=!1,imagePosition:h=`left`,buttonsPosition:g=`left`,clickableCardProps:_,classes:v=D}=e,{cardMedia:y,cardContent:b,cardHeader:x,cardMetadata:S,cardOverline:ee,cardSubtitle:C,cardTitle:w,cardActions:E,cardPaper:O,clickableCardButton:k}=v,A=m?!0:d,j=(0,Q.useRef)(null),{handleResize:M,dynamicSdsType:N}=Te(p);(0,Q.useEffect)(()=>{let e=j.current;if(!e)return;let t=new ResizeObserver(e=>{for(let t of e)M(t.contentRect.width)});return t.observe(e),()=>{t.disconnect()}},[M]);let P=(0,$.jsxs)($.Fragment,{children:[n===`image`&&r?(0,$.jsx)(Z,{imagePadding:a,boundingBox:A,sdsType:N,imageSize:o,image:r,imagePosition:h,className:T(y)}):n===`icon`&&i?(0,$.jsx)(ae,{boundingBox:A,className:T(y),children:i}):null,(0,$.jsxs)(oe,{boundingBox:A,clickableCard:m,className:T(b),sdsType:N,visualElementType:n,children:[(0,$.jsx)(me,{overlineText:s,titleText:c,subtitleText:l,metadataText:u,classes:{cardHeader:x,cardMetadata:S,cardOverline:ee,cardSubtitle:C,cardTitle:w}}),(0,$.jsx)(ce,{children:Ee(f,m,g,{cardActions:E})})]})]});return(0,$.jsx)(re,{ref:te([t,j]),...e,sdsType:N,boundingBox:A,className:T(O),children:m?(0,$.jsx)(ie,{..._,cardSdsType:N,visualElementType:n,imagePosition:h,className:T(k),children:P}):P})})}));export{z as a,L as c,le as d,ye as i,B as l,Oe as n,I as o,J as r,R as s,De as t,se as u};