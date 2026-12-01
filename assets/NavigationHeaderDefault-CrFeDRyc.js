import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Ut as i,io as a,ro as o}from"./iframe-Bba6WxY4.js";import{m as s,n as c}from"./index.es-Bn1abwob.js";import{t as l}from"./src-XoVkMZAU.js";import{t as u}from"./NavigationHeader-BNLv83Ig.js";function d(){let[e,t]=(0,f.useState)(`datasets`);return(0,p.jsx)(`div`,{className:`app`,children:(0,p.jsx)(u,{activePrimaryNavKey:e,setActivePrimaryNavKey:t,buttons:[{children:`Sign in`,sdsStyle:`outline`,sdsType:`primary`},{children:(0,p.jsx)(s,{weight:`bold`}),onClick:()=>console.log(`Profile clicked`),sdsStyle:`minimal`,sdsType:`secondary`}],isSticky:!1,logo:(0,p.jsx)(m,{children:`Logo slot`}),logoUrl:`https://chanzuckerberg.com`,menuProps:{disablePortal:!0,disableScrollLock:!0},primaryNavItems:h,secondaryNavItems:g,showSearch:!1,tag:`Beta`,tagColor:`beta`,title:`Cell Atlas`})})}var f,p,m,h,g;e((()=>{a(),l(),c(),f=t(n()),p=t(r()),m=o(`div`,{target:`e18wdw290`})(e=>{let t=i(e);return`
      align-items: center;
      border: 1px dashed ${t?.base?.borderPrimary};
      color: ${t?.base?.textSecondary};
      display: flex;
      font-size: 10px;
      height: 24px;
      justify-content: center;
      width: 50px;
    `},`;`),h=[{itemType:`text`,key:`datasets`,label:`Datasets`,onClick:()=>console.log(`Datasets clicked`)},{itemType:`dropdown`,items:[{label:`Cell types`,onClick:()=>console.log(`Cell types clicked`)},{label:`Genes`,onClick:()=>console.log(`Genes clicked`)}],key:`explore`,label:`Explore`}],g=[{itemType:`text`,key:`docs`,label:`Docs`,onClick:()=>console.log(`Docs clicked`)}]}))();export{d as default};