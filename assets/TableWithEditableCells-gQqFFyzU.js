import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Gt as i,R as a,Rt as o,Ut as s,b as c,f as l,io as u,ro as d}from"./iframe-CFCsljY7.js";import{n as f,un as p}from"./index.es-Bn1abwob.js";import{t as m}from"./Button-D7nNiwek.js";import{t as h}from"./src-BLHxdq_t.js";import{t as g}from"./CellComponent-Bvzv2mrz.js";import{t as _}from"./CellHeader-clKjnjOe.js";import{c as v,i as y,o as b,r as x}from"./PreComposedTable-ZsFfhRmi.js";import{t as S}from"./Table-BAgfaiGF.js";import{t as C}from"./TableRow-B2Xekdci.js";import{t as w}from"./TableHeader-DDI_g7hQ.js";import{i as T,n as E}from"./dist-C7s2x5rv.js";function D(e){return Array.from({length:e},()=>({age:T.number.int({max:80,min:18}),firstName:T.person.firstName(),lastName:T.person.lastName(),status:T.helpers.shuffle([`relationship`,`complicated`,`single`])[0],visits:T.number.int(1e3)}))}function O(e){let t=String(e.getValue()),[n,r]=A.useState(t);return A.useEffect(()=>r(t),[t]),(0,j.jsx)(g,{verticalAlign:`center`,children:(0,j.jsx)(M,{"aria-label":`${e.column.id}, row ${e.row.index+1}`,onBlur:()=>e.table.options.meta?.updateData(e.row.index,e.column.id,n),onChange:e=>r(e.target.value),value:n})})}function k(){let[e,t]=A.useState(()=>D(3)),[n,r]=A.useState([]),i=b({columns:L,data:e,defaultColumn:{cell:O},getCoreRowModel:v(),meta:{updateData:(e,n,i)=>{t(t=>t.map((t,a)=>{if(a!==e)return t;let o=String(t[n]);return o===i?t:(r(t=>[`row ${e+1}, ${n}: "${o}" → "${i}"`,...t]),{...t,[n]:i})}))}}});return(0,j.jsxs)(`div`,{className:`app`,children:[(0,j.jsxs)(S,{children:[(0,j.jsx)(w,{children:i.getFlatHeaders().map(e=>(0,j.jsx)(_,{hideSortIcon:!0,children:x(e.column.columnDef.header,e.getContext())},e.id))}),(0,j.jsx)(`tbody`,{children:i.getRowModel().rows.map(e=>(0,j.jsx)(C,{shouldShowTooltipOnHover:!1,children:e.getVisibleCells().map(e=>(0,j.jsx)(A.Fragment,{children:x(e.column.columnDef.cell,e.getContext())},e.id))},e.id))})]}),(0,j.jsx)(N,{children:(0,j.jsx)(m,{onClick:()=>{t(D(3)),r([])},sdsStyle:`solid`,sdsType:`primary`,startIcon:(0,j.jsx)(p,{weight:`bold`}),children:`Replace the data`})}),(0,j.jsxs)(P,{children:[(0,j.jsx)(F,{children:`Changes written back to the data`}),(0,j.jsx)(I,{children:n.length?n.join(`
`):`Edit a cell, then click outside it.`})]})]})}var A,j,M,N,P,F,I,L;e((()=>{u(),h(),E(),f(),y(),A=t(n()),j=t(r()),M=d(`input`,{target:`e19gnnek4`})(l,` `,e=>{let t=o(e),n=s(e),r=i(e);return`
      background: transparent;
      border: 1px solid transparent;
      border-radius: ${t?.m}px;
      color: ${n?.base?.textPrimary};
      padding: ${r?.xxs}px ${r?.xs}px;
      width: 100%;

      &:hover {
        border-color: ${n?.base?.borderPrimary};
      }

      &:focus {
        border-color: ${n?.accent?.borderSelected};
        outline: none;
      }
    `},`;`),N=d(`div`,{target:`e19gnnek3`})(e=>`
      display: flex;
      margin-top: ${i(e)?.l}px;
    `,`;`),P=d(`div`,{target:`e19gnnek2`})(e=>`
      margin-top: ${i(e)?.l}px;
    `,`;`),F=d(`h4`,{target:`e19gnnek1`})(a,` margin:0;`),I=d(`pre`,{target:`e19gnnek0`})(c,` `,e=>{let t=o(e),n=s(e),r=i(e);return`
      background: ${n?.base?.backgroundSecondary};
      border-radius: ${t?.m}px;
      color: ${n?.base?.textSecondary};
      margin: ${r?.xs}px 0 0;
      max-height: 160px;
      overflow: auto;
      padding: ${r?.s}px;
    `},`;`),L=[{accessorKey:`firstName`,header:`First Name`},{accessorKey:`lastName`,header:`Last Name`},{accessorKey:`age`,header:`Age`},{accessorKey:`visits`,header:`Visits`},{accessorKey:`status`,header:`Status`}]}))();export{k as default};