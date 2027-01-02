"use client";
import{a,n as t,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{t as l}from"./classnames-CNnCuON2.js";import{n,t as d}from"./VisualUppercase-Dm-s-bz3.js";import{n as f,t as p}from"./Kbd-BD-8mjT3.js";var m,h,g,_,v,y,b,x,S,C;function w(){return(w=t((()=>{m=`_root_eh8z1_7`,h=`_title_eh8z1_12`,g=`_list_eh8z1_19`,_=`_item_eh8z1_26`,v=`_label_eh8z1_37`,y=`_keys_eh8z1_41`,b=`_separator_eh8z1_48`,x=`_sm_eh8z1_53`,S=`_lg_eh8z1_62`,C={root:m,title:h,list:g,item:_,label:v,keys:y,separator:b,sm:x,lg:S}})))()}var T,E,D,O;function k(){return(k=t((()=>{T=a(e(),1),E=a(l(),1),f(),w(),n(),D=u(),O=T.forwardRef(({shortcuts:a,title:t,titleLevel:r,separator:u=`+`,size:i=`md`,className:e,...o},s)=>{let c=r?`h${r}`:null;return D.jsxs(`div`,{className:(0,E.default)(`wim-keyboard-shortcuts`,C.root,C[i],e),children:[t&&(c?D.jsx(c,{className:C.title,children:D.jsx(d,{children:t})}):D.jsx(`p`,{className:C.title,children:D.jsx(d,{children:t})})),D.jsx(`dl`,{ref:s,className:C.list,...o,children:a.map((a,t)=>D.jsxs(`div`,{className:C.item,children:[D.jsx(`dt`,{className:C.label,children:a.label}),D.jsx(`dd`,{className:C.keys,children:a.keys.map((a,t)=>D.jsxs(T.Fragment,{children:[t>0&&D.jsx(`span`,{className:C.separator,"aria-hidden":`true`,children:u}),D.jsx(p,{size:i,children:a})]},t))})]},t))})]})}),O.displayName=`KeyboardShortcuts`})))()}var A=r({Default:()=>N,Large:()=>I,MacStyle:()=>L,Small:()=>F,WithTitle:()=>P,__namedExportsOrder:()=>R,default:()=>M}),j,M,N,P,F,I,L,R;function z(){return(z=t((()=>{s(),i(),k(),j=u(),M={title:`Components/Navigation Utilities/KeyboardShortcuts`,component:O,parameters:{layout:`centered`},argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},separator:{control:`text`}}},N={render:function(a){let{t}=o(c);return j.jsx(O,{...a,size:`md`,shortcuts:[{label:t(`story.ks_open_cmd_palette`),keys:[`Ctrl`,`K`]},{label:t(`story.ks_save`),keys:[`Ctrl`,`S`]},{label:t(`story.ks_undo`),keys:[`Ctrl`,`Z`]},{label:t(`story.ks_redo`),keys:[`Ctrl`,`Shift`,`Z`]},{label:t(`story.ks_find`),keys:[`Ctrl`,`F`]}]})}},P={render:function(a){let{t}=o(c);return j.jsx(O,{...a,size:`md`,title:t(`story.ks_general`),shortcuts:[{label:t(`story.ks_open_cmd_palette`),keys:[`Ctrl`,`K`]},{label:t(`story.ks_save`),keys:[`Ctrl`,`S`]},{label:t(`story.ks_undo`),keys:[`Ctrl`,`Z`]},{label:t(`story.ks_redo`),keys:[`Ctrl`,`Shift`,`Z`]},{label:t(`story.ks_find`),keys:[`Ctrl`,`F`]}]})}},F={render:function(a){let{t}=o(c);return j.jsx(O,{...a,size:`sm`,shortcuts:[{label:t(`story.ks_open_cmd_palette`),keys:[`Ctrl`,`K`]},{label:t(`story.ks_save`),keys:[`Ctrl`,`S`]},{label:t(`story.ks_undo`),keys:[`Ctrl`,`Z`]},{label:t(`story.ks_redo`),keys:[`Ctrl`,`Shift`,`Z`]},{label:t(`story.ks_find`),keys:[`Ctrl`,`F`]}]})}},I={render:function(a){let{t}=o(c);return j.jsx(O,{...a,size:`lg`,shortcuts:[{label:t(`story.ks_open_cmd_palette`),keys:[`Ctrl`,`K`]},{label:t(`story.ks_save`),keys:[`Ctrl`,`S`]},{label:t(`story.ks_undo`),keys:[`Ctrl`,`Z`]},{label:t(`story.ks_redo`),keys:[`Ctrl`,`Shift`,`Z`]},{label:t(`story.ks_find`),keys:[`Ctrl`,`F`]}]})}},L={render:function(a){let{t}=o(c);return j.jsx(O,{...a,size:`md`,title:t(`story.ks_editing`),shortcuts:[{label:t(`story.ks_open_cmd_palette`),keys:[`⌘`,`K`]},{label:t(`story.ks_save`),keys:[`⌘`,`S`]},{label:t(`story.ks_undo`),keys:[`⌘`,`Z`]},{label:t(`story.ks_redo`),keys:[`⌘`,`⇧`,`Z`]},{label:t(`story.ks_select_all`),keys:[`⌘`,`A`]}]})}},R=[`Default`,`WithTitle`,`Small`,`Large`,`MacStyle`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <KeyboardShortcuts
        {...args}
        size="md"
        shortcuts={[
          { label: t("story.ks_open_cmd_palette"), keys: ["Ctrl", "K"] },
          { label: t("story.ks_save"), keys: ["Ctrl", "S"] },
          { label: t("story.ks_undo"), keys: ["Ctrl", "Z"] },
          { label: t("story.ks_redo"), keys: ["Ctrl", "Shift", "Z"] },
          { label: t("story.ks_find"), keys: ["Ctrl", "F"] },
        ]}
      />
    );
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <KeyboardShortcuts
        {...args}
        size="md"
        title={t("story.ks_general")}
        shortcuts={[
          { label: t("story.ks_open_cmd_palette"), keys: ["Ctrl", "K"] },
          { label: t("story.ks_save"), keys: ["Ctrl", "S"] },
          { label: t("story.ks_undo"), keys: ["Ctrl", "Z"] },
          { label: t("story.ks_redo"), keys: ["Ctrl", "Shift", "Z"] },
          { label: t("story.ks_find"), keys: ["Ctrl", "F"] },
        ]}
      />
    );
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <KeyboardShortcuts
        {...args}
        size="sm"
        shortcuts={[
          { label: t("story.ks_open_cmd_palette"), keys: ["Ctrl", "K"] },
          { label: t("story.ks_save"), keys: ["Ctrl", "S"] },
          { label: t("story.ks_undo"), keys: ["Ctrl", "Z"] },
          { label: t("story.ks_redo"), keys: ["Ctrl", "Shift", "Z"] },
          { label: t("story.ks_find"), keys: ["Ctrl", "F"] },
        ]}
      />
    );
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <KeyboardShortcuts
        {...args}
        size="lg"
        shortcuts={[
          { label: t("story.ks_open_cmd_palette"), keys: ["Ctrl", "K"] },
          { label: t("story.ks_save"), keys: ["Ctrl", "S"] },
          { label: t("story.ks_undo"), keys: ["Ctrl", "Z"] },
          { label: t("story.ks_redo"), keys: ["Ctrl", "Shift", "Z"] },
          { label: t("story.ks_find"), keys: ["Ctrl", "F"] },
        ]}
      />
    );
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <KeyboardShortcuts
        {...args}
        size="md"
        title={t("story.ks_editing")}
        shortcuts={[
          { label: t("story.ks_open_cmd_palette"), keys: ["⌘", "K"] },
          { label: t("story.ks_save"), keys: ["⌘", "S"] },
          { label: t("story.ks_undo"), keys: ["⌘", "Z"] },
          { label: t("story.ks_redo"), keys: ["⌘", "⇧", "Z"] },
          { label: t("story.ks_select_all"), keys: ["⌘", "A"] },
        ]}
      />
    );
  },
}`,...L.parameters?.docs?.source}}}})))()}export{F as a,L as i,A as n,P as o,I as r,z as s,N as t};