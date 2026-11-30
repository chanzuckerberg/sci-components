import{i as e,s as t}from"./preload-helper-BdFrVu1K.js";import{t as n}from"./react-9SMi-QmY.js";import{t as r}from"./jsx-runtime-f3rHp9ZU.js";import{Pr as i,_n as a}from"./iframe-aUWOY_gM.js";import{Gt as o,n as s,sn as c}from"./index.es-yVsw2E0O.js";import{n as l,o as u}from"./utils-D15FvD48.js";import{n as d,t as f}from"./InputToggle-B3gAHpWi.js";import{r as p,t as m}from"./src-kS51xqk-.js";import{n as h,t as g}from"./Notification-B5pgz82v.js";import{a as _,o as v}from"./loremIpsum-Coyr_r0Q.js";import{n as y,t as b}from"./customSvgIcon-DLXhSnKe.js";import{n as x,t as S}from"./default-CiDd83hn.js";var C,w,T,E=e((()=>{a(),C=t(n()),v(),d(),h(),x(),w=t(r()),T=e=>{let{intent:t,onClose:n,buttonOnClick:r,buttonText:a,slideDirection:o,extraContent:s,autoDismiss:c}=e,[l,u]=(0,C.useState)(!1);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(i,{control:(0,w.jsx)(f,{checked:l,onChange:()=>{u(e=>!e)}}),label:`Hide Notification`,sx:{"& .MuiSwitch-root":{mr:`12px`},margin:`0 0 16px 0`}}),(0,w.jsxs)(g,{autoDismiss:c,dismissed:l,slideDirection:o,intent:t,onClose:n,buttonOnClick:r,buttonText:a,...e,children:[`This is a notification!`,s&&(0,w.jsxs)(`div`,{children:[_,(0,w.jsx)(`div`,{style:{marginTop:10},children:(0,w.jsx)(S,{data:[{dataRows:[{label:`Lorem ipsum`,value:14.03},{label:`Dollor`,value:432.53},{label:`Sit amet`,value:`7,776.05`}]}]})})]})]})]})}})),D,O,k,A,j,M,N,P,F,I=e((()=>{m(),s(),y(),D=t(r()),{action:O}=__STORYBOOK_MODULE_ACTIONS__,k=[`autoDismiss`,`buttonOnClick`,`buttonPosition`,`extraContent`,`icon`,`intent`,`onClose`,`slideDirection`,`label`],A={customSvgIcon:(0,D.jsx)(b,{},`customSvgIcon`),sparkles:(0,D.jsx)(p,{weight:`bold`},`sparkles`),book:(0,D.jsx)(c,{weight:`bold`},`book`),checkCircle:(0,D.jsx)(o,{weight:`bold`},`checkCircle`)},j={action:O(`onClick`),none:void 0},M={action:O(`onClick`),none:void 0},N=[`info`,`negative`,`positive`,`notice`],P=[!1,!0],F=[void 0,O(`onClick`)]})),L,R,z,B=e((()=>{L=t(n()),I(),v(),h(),R=t(r()),z=()=>{return(0,R.jsx)(R.Fragment,{children:N.map(t=>(0,R.jsx)(e,{intent:t},t))});function e({intent:e}){return(0,R.jsxs)(`div`,{style:{columnGap:`25px`,display:`inline-grid`,fontFamily:`sans-serif`,marginLeft:`50px`},children:[(0,R.jsxs)(`p`,{style:{fontSize:`2em`,gridColumn:`1 / 3`,marginBottom:0},children:[`Intent: `,(0,R.jsx)(`b`,{children:e})]}),P.map(n=>(0,R.jsx)(t,{intent:e,extraContent:n},String(n)))]})}function t({intent:e,extraContent:t}){let n={borderStyle:`solid none none none`,fontSize:`1.17em`,gridColumn:`1 / 3`,justifySelf:`stretch`,marginBottom:10,paddingTop:10},r={fontSize:`0.67em`,margin:`10px 0`};return(0,R.jsxs)(`div`,{style:{display:`contents`},children:[(0,R.jsxs)(`p`,{style:n,children:[`Extra content: `,(0,R.jsx)(`b`,{children:t?`yes`:`no`})]}),F.map(n=>(0,R.jsxs)(L.Fragment,{children:[(0,R.jsxs)(`p`,{style:r,children:[`Button: `,(0,R.jsx)(`b`,{children:n?`yes`:`no`})]}),(0,R.jsxs)(g,{slideDirection:`left`,"data-testid":`notification`,intent:e,extraContent:t,buttonOnClick:n,buttonText:`Click here`,children:[`Notification test text`,t&&(0,R.jsx)(`div`,{children:_})]},String(n))]},`parent`+String(n)))]})}}})),V,H,U=e((()=>{h(),V=t(r()),H=e=>(0,V.jsx)(g,{slideDirection:`left`,intent:`info`,...e,"data-testid":`notification`,children:`this is a notification`})})),W,G,K,q,J,Y;e((()=>{E(),I(),B(),U(),u(),W=t(r()),G={argTypes:{autoDismiss:{control:{type:`select`},description:`Dismisses the Notification on a timer. A number sets the delay in milliseconds, and true uses 8000. Leave it unset to keep the Notification visible until it is dismissed another way.`,options:[!0,!1,4e3,12e3,2e4],table:{defaultValue:{summary:`false`}}},buttonOnClick:{control:{labels:{action:`() => {}`,none:`undefined`},type:`select`},description:`Callback fired when the action button is clicked. Passing it is what renders the button, and the Notification does nothing else in response, so dismissing it is up to this handler.`,mapping:j,options:Object.keys(j)},buttonPosition:{control:{type:l},description:`Which side of the Notification the action button sits on.`,options:[`left`,`right`],table:{defaultValue:{summary:`right`}}},buttonText:{control:{type:`text`},description:`The label of the action button shown beneath the content. It only renders alongside buttonOnClick.`},icon:{control:{labels:{customSvgIcon:`Custom SVG Icon`,sparkles:`@czi-sds/icons Sparkles`,book:`Phosphor Book`,checkCircle:`Phosphor CheckCircle`},type:`select`},description:"Override the icon displayed before the children with an icon element, usually a Phosphor or `@czi-sds/icons` icon. The Notification draws it at its own size and color. Unless provided, the icon follows the intent.",mapping:A,options:Object.keys(A)},intent:{control:{type:l},description:`Required. Sets both the color of the component and the icon it defaults to.`,options:[`accent`,`info`,`negative`,`positive`,`notice`],table:{defaultValue:{summary:`info`}}},onClose:{control:{labels:{action:`() => {}`,none:`undefined`},type:`select`},description:"Callback fired when the component requests to be closed. When provided and no `action` prop is set, a close icon button is displayed that triggers the callback when clicked.",mapping:M,options:Object.keys(M)},slideDirection:{control:{type:l},description:`Required. The side the Notification slides in from and back out towards. The component falls back to "left", but the prop is not optional, so pass it explicitly.`,options:[`left`,`right`],table:{defaultValue:{summary:`left`}}}},component:T,title:`Components/Notification`},K={argTypes:{extraContent:{control:{type:`boolean`},description:`Story-only: adds a paragraph and a small table beneath the message, to show how the Notification grows with its content.`}},args:{autoDismiss:!1,buttonPosition:`right`,buttonText:`Click me`,extraContent:!1,slideDirection:`left`}},q={args:{label:`Label`},parameters:{controls:{exclude:k},snapshot:{skip:!0},a11y:{config:{rules:[{enabled:!1,id:`color-contrast`}]}}},render:e=>(0,W.jsx)(z,{...e})},J={parameters:{controls:{exclude:k},snapshot:{skip:!0}},render:e=>(0,W.jsx)(H,{...e})},Y=[`Default`,`ScreenshotTest`,`Test`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  // Declared on this story rather than the meta: NotificationProps still
  // declares extraContent, so a control on the meta would be published as one
  // of the component's props in the MCP props data.
  argTypes: {
    extraContent: {
      control: {
        type: "boolean"
      },
      description: "Story-only: adds a paragraph and a small table beneath the message, to show how the Notification grows with its content."
    }
  },
  args: {
    autoDismiss: false,
    buttonPosition: "right",
    buttonText: "Click me",
    extraContent: false,
    slideDirection: "left"
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Label"
  },
  parameters: {
    controls: {
      exclude: NOTIFICATION_EXCLUDED_CONTROLS
    },
    snapshot: {
      skip: true
    },
    a11y: {
      config: {
        rules: [{
          enabled: false,
          id: "color-contrast"
        }]
      }
    }
  },
  render: (args: Args) => <ScreenshotTestDemo {...args} />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      exclude: NOTIFICATION_EXCLUDED_CONTROLS
    },
    snapshot: {
      skip: true
    }
  },
  render: (args: Args) => <TestDemo {...args} />
}`,...J.parameters?.docs?.source}}}}))();export{K as Default,q as ScreenshotTest,J as Test,Y as __namedExportsOrder,G as default};