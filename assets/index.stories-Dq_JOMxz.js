import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{H as i,kt as a,n as o}from"./index.es-Bn1abwob.js";import{n as s,t as c}from"./Button-QiHlQs31.js";import{n as l,t as u}from"./CellBasic-B3dLKfix.js";import{n as d,t as f}from"./CellComponent-7PYTAelq.js";import{n as p,t as m}from"./CellHeader-CixMGhjF.js";import{n as h,t as g}from"./Tag-BsFsg6wY.js";import{n as _,t as v}from"./Dropdown-CCQPoI29.js";import{n as y,t as b}from"./InputText-STDANhNs.js";import{n as x,t as S}from"./Link-CMKdbqZa.js";import{n as C,t as w}from"./PreComposedTable-DyNNK1nf.js";function T({column:e}){let t=e.getFilterValue()??[void 0,void 0];return(0,E.jsxs)(`div`,{style:{display:`flex`,gap:4,alignItems:`center`},children:[(0,E.jsx)(b,{id:`${e.id}-min`,label:`Min`,hideLabel:!0,placeholder:`Min`,type:`number`,sdsType:`textField`,value:t[0]??``,onChange:t=>e.setFilterValue(e=>[t.target.value?Number(t.target.value):void 0,e?.[1]]),size:`small`}),(0,E.jsx)(`span`,{style:{flexShrink:0},children:`—`}),(0,E.jsx)(b,{id:`${e.id}-max`,label:`Max`,hideLabel:!0,placeholder:`Max`,type:`number`,sdsType:`textField`,value:t[1]??``,onChange:t=>e.setFilterValue(e=>[e?.[0],t.target.value?Number(t.target.value):void 0]),size:`small`})]})}var E,D,O,k,A,j,M,N=e((()=>{n(),o(),s(),l(),d(),p(),y(),x(),h(),_(),E=t(r()),D=[{department:`Engineering`,email:`john.doe@example.com`,id:`1`,lastActive:`2024-01-15`,location:`San Francisco`,name:`John Doe`,projects:5,role:`Software Engineer`,salary:85e3,startDate:`2022-03-15`,status:`Active`},{department:`Product`,email:`jane.smith@example.com`,id:`2`,lastActive:`2024-01-14`,location:`New York`,name:`Jane Smith`,projects:3,role:`Product Manager`,salary:95e3,startDate:`2021-08-20`,status:`Active`},{department:`Design`,email:`bob.johnson@example.com`,id:`3`,lastActive:`2024-01-10`,location:`Austin`,name:`Bob Johnson`,projects:2,role:`Designer`,salary:75e3,startDate:`2023-01-10`,status:`Inactive`},{department:`Data`,email:`alice.brown@example.com`,id:`4`,lastActive:`2024-01-16`,location:`Seattle`,name:`Alice Brown`,projects:7,role:`Data Scientist`,salary:9e4,startDate:`2022-11-05`,status:`Active`},{department:`Engineering`,email:`charlie.wilson@example.com`,id:`5`,lastActive:`2024-01-15`,location:`Remote`,name:`Charlie Wilson`,projects:4,role:`DevOps Engineer`,salary:88e3,startDate:`2023-06-12`,status:`Active`}],O=[{accessorKey:`name`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),secondaryText:`${e()} is a test`,shouldShowTooltipOnHover:!1,shouldShowUnderlineOnHover:!0,link:`https://www.google.com`,linkComponent:`a`,linkProps:{target:`_blank`},...t}),enableSorting:!1,header:({header:e,...t})=>(0,E.jsx)(m,{hideSortIcon:!0,hover:!0,shouldShowTooltipOnHover:!0,tooltipProps:{componentSlot:(0,E.jsx)(S,{href:`https://www.google.com`,sdsStyle:`dashed`,sdsSize:`xs`,children:`A sample link to Google`}),placement:`top`,textAlign:`left`,width:`wide`},tooltipSubtitle:`Measures the model's ability to distinguish between classes. Represents the probability that a randomly chosen positive example is ranked higher than a randomly chosen negative one. Higher values indicate better discriminative performance across thresholds.`,tooltipText:`Name`,...t,children:`Name`}),meta:{isGrow:!0,pinning:`left`},minSize:150},{accessorKey:`email`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),secondaryText:e(),shouldShowUnderlineOnHover:!0,link:`mailto:${e()}`,linkProps:{target:`_blank`},shouldShowTooltipOnHover:!1,primaryTextWrapLineCount:1,...t}),header:`Email`,meta:{isGrow:!0},minSize:200},{accessorKey:`role`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),shouldShowTooltipOnHover:!1,...t}),header:`Role`,meta:{verticalAlign:`middle`},minSize:150},{accessorKey:`department`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),shouldShowTooltipOnHover:!1,...t}),header:`Department`,minSize:120},{accessorKey:`status`,cell:({getValue:e,...t})=>(0,E.jsx)(f,{...t,children:(0,E.jsx)(g,{label:e(),color:e()===`Active`?`positive`:`negative`,sdsStyle:`outline`})}),header:`Status`,minSize:100},{accessorKey:`lastActive`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),tabularNums:!0,shouldShowTooltipOnHover:!1,horizontalAlign:`right`,extraRightPadding:t?.column?.getCanSort()?20:0,...t}),header:`Last Active`,meta:{headerCellProps:{horizontalAlign:`right`}},minSize:120},{accessorKey:`projects`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),tabularNums:!0,shouldShowTooltipOnHover:!1,horizontalAlign:`right`,extraRightPadding:t?.column?.getCanSort()?20:0,...t}),header:`Projects`,meta:{headerCellProps:{horizontalAlign:`right`}},minSize:100},{accessorKey:`salary`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:`$${e().toLocaleString()}`,tabularNums:!0,extraRightPadding:t?.column?.getCanSort()?20:0,horizontalAlign:`right`,...t}),header:`Salary`,meta:{headerCellProps:{horizontalAlign:`right`}},minSize:120},{accessorKey:`location`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),shouldShowTooltipOnHover:!1,tabularNums:!0,...t}),header:`Location`,minSize:150},{accessorKey:`startDate`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),tabularNums:!0,shouldShowTooltipOnHover:!1,horizontalAlign:`right`,extraRightPadding:t?.column?.getCanSort()?20:0,...t}),header:`Start Date`,meta:{headerCellProps:{horizontalAlign:`right`}},minSize:120},{cell:({row:e,...t})=>(0,E.jsx)(f,{horizontalAlign:`center`,...t,children:(0,E.jsxs)(`div`,{style:{display:`flex`,justifyContent:`end`},children:[(0,E.jsx)(c,{sdsStyle:`minimal`,sdsType:`secondary`,size:`medium`,"aria-label":`Edit ${e.original.name}`,onClick:()=>console.log(`Edit`,e.original),children:(0,E.jsx)(i,{weight:`bold`})}),(0,E.jsx)(c,{sdsStyle:`minimal`,sdsType:`secondary`,size:`medium`,"aria-label":`More options for ${e.original.name}`,onClick:()=>console.log(`Downlaod`,e.original),children:(0,E.jsx)(a,{weight:`bold`})})]})}),enableSorting:!1,header:`Actions`,id:`actions`,meta:{headerCellProps:{horizontalAlign:`right`},pinning:`right`,verticalAlign:`middle`},size:100}],k=[{accessorKey:`name`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),shouldShowTooltipOnHover:!1,...t}),header:`Name`,meta:{isGrow:!0,pinning:`left`},minSize:150},{accessorKey:`email`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),shouldShowTooltipOnHover:!1,...t}),header:`Email`,meta:{isGrow:!0},minSize:200},{accessorKey:`role`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),shouldShowTooltipOnHover:!1,...t}),header:`Role`,minSize:150},{accessorKey:`department`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),shouldShowTooltipOnHover:!1,...t}),header:`Department`,minSize:120},{accessorKey:`status`,cell:({getValue:e,...t})=>(0,E.jsx)(f,{...t,children:(0,E.jsx)(g,{label:e(),color:e()===`Active`?`positive`:`negative`,sdsStyle:`outline`})}),filterFn:`equalsString`,header:`Status`,meta:{filterComponent:({column:e})=>(0,E.jsx)(v,{label:`Status`,options:[{name:`All`},{name:`Active`},{name:`Inactive`}],onChange:(t,n)=>{e.setFilterValue(n?.name===`All`?void 0:n?.name)},InputDropdownProps:{width:`100%`}})},minSize:140},{accessorKey:`salary`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:`$${e().toLocaleString()}`,tabularNums:!0,horizontalAlign:`right`,...t}),enableColumnFilter:!1,header:`Salary`,meta:{headerCellProps:{horizontalAlign:`right`}},minSize:120},{accessorKey:`startDate`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),tabularNums:!0,shouldShowTooltipOnHover:!1,horizontalAlign:`right`,...t}),enableColumnFilter:!1,header:`Start Date`,meta:{headerCellProps:{horizontalAlign:`right`},pinning:`right`},minSize:120}],A=[{accessorKey:`name`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),shouldShowTooltipOnHover:!1,...t}),header:`Name`,meta:{isGrow:!0,pinning:`left`},minSize:150},{accessorKey:`role`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),shouldShowTooltipOnHover:!1,...t}),header:`Role`,minSize:150},{accessorKey:`status`,cell:({getValue:e,...t})=>(0,E.jsx)(f,{...t,children:(0,E.jsx)(g,{label:e(),color:e()===`Active`?`positive`:`negative`,sdsStyle:`outline`})}),filterFn:`equalsString`,header:`Status`,meta:{filterComponent:({column:e})=>(0,E.jsx)(v,{label:`Status`,options:[{name:`All`},{name:`Active`},{name:`Inactive`}],onChange:(t,n)=>{e.setFilterValue(n?.name===`All`?void 0:n?.name)},InputDropdownProps:{width:`100%`}})},minSize:100},{accessorKey:`salary`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:`$${e().toLocaleString()}`,tabularNums:!0,horizontalAlign:`right`,...t}),filterFn:`inNumberRange`,header:`Salary`,meta:{filterComponent:T,headerCellProps:{horizontalAlign:`right`}},minSize:180},{accessorKey:`projects`,cell:({getValue:e,...t})=>(0,E.jsx)(u,{primaryText:e(),tabularNums:!0,horizontalAlign:`right`,...t}),filterFn:`inNumberRange`,header:`Projects`,meta:{filterComponent:T,headerCellProps:{horizontalAlign:`right`}},minSize:180}],j={log:e=>{console.log(e)},none:void 0},M=[`data`,`border`,`tableWidth`,`tableRowProps`,`columns`,`tableOptions`,`onRowSelect`,`paginationConfig`,`shouldPinSelectRowToLeft`,`sdsStyle`,`enableColumnFiltering`,`enableGlobalFiltering`,`enablePagination`,`enableRowSelection`,`enableSorting`,`enableRowPinning`,`tableMaxHeight`,`enableStickyHeader`]})),P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;e((()=>{P=t(n()),C(),N(),s(),F=t(r()),I={argTypes:{border:{control:`boolean`,description:`Show border`,table:{defaultValue:{summary:`true`}}},columns:{control:!1,description:`Table column definitions with React components - not editable in controls`},data:{control:`object`,description:`Array of data objects to display in the table rows`},enableColumnFiltering:{control:`boolean`,description:`Enable column filtering`,table:{defaultValue:{summary:`false`}}},enableGlobalFiltering:{control:`boolean`,description:`Enable global search`,table:{defaultValue:{summary:`false`}}},enablePagination:{control:`boolean`,description:`Enable pagination`,table:{defaultValue:{summary:`false`}}},enableRowSelection:{control:`boolean`,description:`Enable row selection with checkboxes`,table:{defaultValue:{summary:`false`}}},enableSorting:{control:`boolean`,description:`Enable column sorting`,table:{defaultValue:{summary:`false`}}},onRowSelect:{control:{labels:{log:`log selected rows`},type:`select`},description:`Callback function when rows are selected`,mapping:j,options:Object.keys(j)},paginationConfig:{control:`object`,description:`Pagination configuration`},shouldPinSelectRowToLeft:{control:`boolean`,description:`Pin the select row to the left`,table:{defaultValue:{summary:`true`}}},sdsStyle:{control:`inline-radio`,description:`Style of the table`,options:[`lined`,`striped`],table:{defaultValue:{summary:`lined`}}},tableOptions:{control:`object`,description:`Pass-through TanStack Table options. Any option from useReactTable can be provided here (e.g. autoResetPageIndex, globalFilterFn, meta, etc.).`},tableRowProps:{control:`object`,description:`Props to pass to the table row`},tableWidth:{control:`text`,description:`Sets the width of the table container`,table:{defaultValue:{summary:`100%`}}}},component:w,title:`Components/Table/PreComposedTable`,parameters:{a11y:{config:{rules:[{enabled:!1,id:`empty-table-header`}]}}}},L={args:{columns:O,data:D,enableGlobalFiltering:!1,enablePagination:!0,enableRowSelection:!0,enableSorting:!0,onRowSelect:void 0,paginationConfig:{pageSize:10},shouldPinSelectRowToLeft:!0,tableWidth:`100%`,border:!0,sdsStyle:`lined`},render:({data:e,columns:t,...n})=>(0,F.jsx)(w,{data:e,columns:t,...n})},R={args:{columns:O,data:D,enableGlobalFiltering:!0,enablePagination:!1,enableRowSelection:!0,enableSorting:!0,tableWidth:`100%`},parameters:{controls:{exclude:M}},render:({data:e,columns:t,...n})=>(0,F.jsx)(w,{data:e,columns:t,...n})},z={args:{columns:O,data:D,enableGlobalFiltering:!1,enablePagination:!0,enableRowSelection:!0,enableSorting:!0,paginationConfig:{pageSize:3},tableWidth:`100%`},parameters:{controls:{exclude:M}},render:({data:e,columns:t,...n})=>(0,F.jsx)(w,{data:e,columns:t,...n})},B={args:{columns:O,data:D,enableGlobalFiltering:!1,enablePagination:!0,enableRowSelection:!0,enableSorting:!0,paginationConfig:{pageSize:10},tableWidth:`600px`},parameters:{controls:{exclude:M}},render:({data:e,columns:t,...n})=>(0,F.jsx)(w,{data:e,columns:t,...n})},V=e=>{let[t,n]=(0,P.useState)([]);return(0,F.jsx)(w,{...e,data:D,columns:O,enableColumnFiltering:!0,enableSorting:!0,tableWidth:`100%`,tableOptions:{onColumnFiltersChange:e=>{let r=typeof e==`function`?e(t):e;n(r),console.log(`Column filters changed:`,r)},state:{columnFilters:t}}})},H={parameters:{controls:{exclude:M}},render:e=>(0,F.jsx)(V,{...e})},U={args:{columns:k,data:D,enableColumnFiltering:!0,enablePagination:!1,enableRowSelection:!0,enableSorting:!0,tableWidth:`100%`},parameters:{controls:{exclude:M}},render:({data:e,columns:t,...n})=>(0,F.jsx)(w,{data:e,columns:t,...n})},W=e=>{let t=(0,P.useRef)(null);return(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`div`,{style:{marginBottom:16},children:[(0,F.jsxs)(`p`,{style:{margin:`0 0 8px`},children:[`Use the `,(0,F.jsx)(`code`,{children:`ref`}),` prop to access the underlying TanStack Table instance. This gives you full control over sorting, filtering, pagination, row selection, and more.`]}),(0,F.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,F.jsx)(c,{sdsStyle:`outline`,sdsType:`primary`,size:`small`,onClick:()=>t.current?.table.resetColumnFilters(),children:`Clear All Filters`}),(0,F.jsx)(c,{sdsStyle:`outline`,sdsType:`primary`,size:`small`,onClick:()=>t.current?.table.resetSorting(),children:`Reset Sorting`}),(0,F.jsx)(c,{sdsStyle:`outline`,sdsType:`primary`,size:`small`,onClick:()=>t.current?.table.toggleAllRowsSelected(!0),children:`Select All Rows`}),(0,F.jsx)(c,{sdsStyle:`outline`,sdsType:`primary`,size:`small`,onClick:()=>t.current?.table.toggleAllRowsSelected(!1),children:`Deselect All Rows`}),(0,F.jsx)(c,{sdsStyle:`outline`,sdsType:`secondary`,size:`small`,onClick:()=>{t.current?.table.resetColumnFilters(),t.current?.table.resetSorting(),t.current?.table.toggleAllRowsSelected(!1)},children:`Reset Everything`})]})]}),(0,F.jsx)(w,{ref:t,data:D,columns:O,enableColumnFiltering:!0,enableSorting:!0,enableRowSelection:!0,enablePagination:!0,paginationConfig:{pageSize:5},tableWidth:`100%`,...e})]})},G={parameters:{controls:{exclude:M}},render:e=>(0,F.jsx)(W,{...e})},K=e=>{let t=(0,P.useRef)(null);return(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`div`,{style:{marginBottom:16},children:[(0,F.jsxs)(`p`,{style:{margin:`0 0 8px`},children:[`Use the `,(0,F.jsx)(`code`,{children:`tableOptions`}),` prop to pass any TanStack Table option directly to the underlying table instance. This example uses`,` `,(0,F.jsx)(`code`,{children:`autoResetPageIndex: false`}),` so filtering does not jump back to page 1, and `,(0,F.jsx)(`code`,{children:`debugTable: true`}),` to show console output.`]}),(0,F.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,F.jsx)(c,{sdsStyle:`outline`,sdsType:`primary`,size:`small`,onClick:()=>t.current?.table.resetColumnFilters(),children:`Clear All Filters`}),(0,F.jsx)(c,{sdsStyle:`outline`,sdsType:`primary`,size:`small`,onClick:()=>t.current?.table.resetSorting(),children:`Reset Sorting`})]})]}),(0,F.jsx)(w,{ref:t,data:D,columns:O,enableColumnFiltering:!0,enableSorting:!0,enableRowSelection:!0,enablePagination:!0,paginationConfig:{pageSize:3},tableWidth:`100%`,tableOptions:{autoResetPageIndex:!1,debugTable:!0},...e})]})},q={parameters:{controls:{exclude:M}},render:e=>(0,F.jsx)(K,{...e})},J={args:{columns:A,data:D,enableColumnFiltering:!0,enableSorting:!0,enableRowSelection:!0,tableWidth:`100%`},parameters:{controls:{exclude:M}},render:({data:e,columns:t,...n})=>(0,F.jsx)(w,{data:e,columns:t,...n})},Y=[`Default`,`WithGlobalFiltering`,`WithPagination`,`FixedWidth`,`WithColumnFiltering`,`WithSelectiveColumnFiltering`,`WithTableActions`,`WithTableOptions`,`WithCustomColumnFilters`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    columns: COLUMNS_DEFINITION,
    data: SAMPLE_DATA,
    enableGlobalFiltering: false,
    enablePagination: true,
    enableRowSelection: true,
    enableSorting: true,
    onRowSelect: undefined,
    paginationConfig: {
      pageSize: 10
    },
    shouldPinSelectRowToLeft: true,
    tableWidth: "100%",
    border: true,
    sdsStyle: "lined"
  },
  render: ({
    data: _data,
    columns: _columns,
    ...args
  }: Args) => <PreComposedTable data={_data} columns={_columns} {...args} />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    columns: COLUMNS_DEFINITION,
    data: SAMPLE_DATA,
    enableGlobalFiltering: true,
    enablePagination: false,
    enableRowSelection: true,
    enableSorting: true,
    tableWidth: "100%"
  },
  parameters: {
    controls: {
      exclude: PRE_COMPOSED_TABLE_EXCLUDED_CONTROLS
    }
  },
  render: ({
    data: _data,
    columns: _columns,
    ...args
  }: Args) => <PreComposedTable data={_data} columns={_columns} {...args} />
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    columns: COLUMNS_DEFINITION,
    data: SAMPLE_DATA,
    enableGlobalFiltering: false,
    enablePagination: true,
    enableRowSelection: true,
    enableSorting: true,
    paginationConfig: {
      pageSize: 3
    },
    tableWidth: "100%"
  },
  parameters: {
    controls: {
      exclude: PRE_COMPOSED_TABLE_EXCLUDED_CONTROLS
    }
  },
  render: ({
    data: _data,
    columns: _columns,
    ...args
  }: Args) => <PreComposedTable data={_data} columns={_columns} {...args} />
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    columns: COLUMNS_DEFINITION,
    data: SAMPLE_DATA,
    enableGlobalFiltering: false,
    enablePagination: true,
    enableRowSelection: true,
    enableSorting: true,
    paginationConfig: {
      pageSize: 10
    },
    tableWidth: "600px"
  },
  parameters: {
    controls: {
      exclude: PRE_COMPOSED_TABLE_EXCLUDED_CONTROLS
    }
  },
  render: ({
    data: _data,
    columns: _columns,
    ...args
  }: Args) => <PreComposedTable data={_data} columns={_columns} {...args} />
}`,...B.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      exclude: PRE_COMPOSED_TABLE_EXCLUDED_CONTROLS
    }
  },
  render: (props: Args) => <ColumnFilteringDemo {...props} />
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    columns: COLUMNS_WITH_SELECTIVE_FILTERS,
    data: SAMPLE_DATA,
    enableColumnFiltering: true,
    enablePagination: false,
    enableRowSelection: true,
    enableSorting: true,
    tableWidth: "100%"
  },
  parameters: {
    controls: {
      exclude: PRE_COMPOSED_TABLE_EXCLUDED_CONTROLS
    }
  },
  render: ({
    data: _data,
    columns: _columns,
    ...args
  }: Args) => <PreComposedTable data={_data} columns={_columns} {...args} />
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      exclude: PRE_COMPOSED_TABLE_EXCLUDED_CONTROLS
    }
  },
  render: (props: Args) => <TableActionsDemo {...props} />
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      exclude: PRE_COMPOSED_TABLE_EXCLUDED_CONTROLS
    }
  },
  render: (props: Args) => <TableOptionsDemo {...props} />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    columns: COLUMNS_WITH_CUSTOM_FILTERS,
    data: SAMPLE_DATA,
    enableColumnFiltering: true,
    enableSorting: true,
    enableRowSelection: true,
    tableWidth: "100%"
  },
  parameters: {
    controls: {
      exclude: PRE_COMPOSED_TABLE_EXCLUDED_CONTROLS
    }
  },
  render: ({
    data: _data,
    columns: _columns,
    ...args
  }: Args) => <PreComposedTable data={_data} columns={_columns} {...args} />
}`,...J.parameters?.docs?.source}}}}))();export{L as Default,B as FixedWidth,H as WithColumnFiltering,J as WithCustomColumnFilters,R as WithGlobalFiltering,z as WithPagination,U as WithSelectiveColumnFiltering,G as WithTableActions,q as WithTableOptions,Y as __namedExportsOrder,I as default};