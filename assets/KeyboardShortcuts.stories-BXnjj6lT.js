"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-BH5xGdKt.js";import{t as l}from"./classnames-CNnCuON2.js";import{n as u,t as d}from"./VisualUppercase-Vj-LnXrW.js";import{n as f,t as p}from"./Kbd-lKQ6h21J.js";var m,h,g,_,v,y,b,x,S,C;function w(){return(w=t((()=>{m=`_root_1vukx_4`,h=`_title_1vukx_9`,g=`_list_1vukx_16`,_=`_item_1vukx_23`,v=`_label_1vukx_34`,y=`_keys_1vukx_38`,b=`_separator_1vukx_45`,x=`_sm_1vukx_50`,S=`_lg_1vukx_59`,C={root:m,title:h,list:g,item:_,label:v,keys:y,separator:b,sm:x,lg:S}})))()}var T,E,D,O;function k(){return(k=t((()=>{T=e(a(),1),E=e(l(),1),f(),w(),u(),D=i(),O=T.forwardRef(({shortcuts:e,title:t,titleLevel:n,separator:r=`+`,size:i=`md`,className:a,...o},s)=>{let c=n?`h${n}`:null;return D.jsxs(`div`,{className:(0,E.default)(`wim-keyboard-shortcuts`,C.root,C[i],a),children:[t&&(c?D.jsx(c,{className:C.title,children:D.jsx(d,{children:t})}):D.jsx(`p`,{className:C.title,children:D.jsx(d,{children:t})})),D.jsx(`dl`,{ref:s,className:C.list,...o,children:e.map((e,t)=>D.jsxs(`div`,{className:C.item,children:[D.jsx(`dt`,{className:C.label,children:e.label}),D.jsx(`dd`,{className:C.keys,children:e.keys.map((e,t)=>D.jsxs(T.Fragment,{children:[t>0&&D.jsx(`span`,{className:C.separator,"aria-hidden":`true`,children:r}),D.jsx(p,{size:i,children:e})]},t))})]},t))})]})}),O.displayName=`KeyboardShortcuts`})))()}var A=n({Default:()=>N,Large:()=>I,MacStyle:()=>L,Small:()=>F,WithTitle:()=>P,__namedExportsOrder:()=>R,default:()=>M}),j,M,N,P,F,I,L,R;function z(){return(z=t((()=>{c(),o(),k(),j=i(),M={title:`Components/Navigation Utilities/KeyboardShortcuts`,component:O,parameters:{layout:`centered`},argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},separator:{control:`text`}}},N={render:function(e){let{t}=s(r);return j.jsx(O,{...e,size:`md`,shortcuts:[{label:t(`story.ks_open_cmd_palette`),keys:[`Ctrl`,`K`]},{label:t(`story.ks_save`),keys:[`Ctrl`,`S`]},{label:t(`story.ks_undo`),keys:[`Ctrl`,`Z`]},{label:t(`story.ks_redo`),keys:[`Ctrl`,`Shift`,`Z`]},{label:t(`story.ks_find`),keys:[`Ctrl`,`F`]}]})}},P={render:function(e){let{t}=s(r);return j.jsx(O,{...e,size:`md`,title:t(`story.ks_general`),shortcuts:[{label:t(`story.ks_open_cmd_palette`),keys:[`Ctrl`,`K`]},{label:t(`story.ks_save`),keys:[`Ctrl`,`S`]},{label:t(`story.ks_undo`),keys:[`Ctrl`,`Z`]},{label:t(`story.ks_redo`),keys:[`Ctrl`,`Shift`,`Z`]},{label:t(`story.ks_find`),keys:[`Ctrl`,`F`]}]})}},F={render:function(e){let{t}=s(r);return j.jsx(O,{...e,size:`sm`,shortcuts:[{label:t(`story.ks_open_cmd_palette`),keys:[`Ctrl`,`K`]},{label:t(`story.ks_save`),keys:[`Ctrl`,`S`]},{label:t(`story.ks_undo`),keys:[`Ctrl`,`Z`]},{label:t(`story.ks_redo`),keys:[`Ctrl`,`Shift`,`Z`]},{label:t(`story.ks_find`),keys:[`Ctrl`,`F`]}]})}},I={render:function(e){let{t}=s(r);return j.jsx(O,{...e,size:`lg`,shortcuts:[{label:t(`story.ks_open_cmd_palette`),keys:[`Ctrl`,`K`]},{label:t(`story.ks_save`),keys:[`Ctrl`,`S`]},{label:t(`story.ks_undo`),keys:[`Ctrl`,`Z`]},{label:t(`story.ks_redo`),keys:[`Ctrl`,`Shift`,`Z`]},{label:t(`story.ks_find`),keys:[`Ctrl`,`F`]}]})}},L={render:function(e){let{t}=s(r);return j.jsx(O,{...e,size:`md`,title:t(`story.ks_editing`),shortcuts:[{label:t(`story.ks_open_cmd_palette`),keys:[`⌘`,`K`]},{label:t(`story.ks_save`),keys:[`⌘`,`S`]},{label:t(`story.ks_undo`),keys:[`⌘`,`Z`]},{label:t(`story.ks_redo`),keys:[`⌘`,`⇧`,`Z`]},{label:t(`story.ks_select_all`),keys:[`⌘`,`A`]}]})}},R=[`Default`,`WithTitle`,`Small`,`Large`,`MacStyle`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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