"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./Icon-DxgMlC1v.js";import{n as l,t as u}from"./TreeSelect-GNbZU2Z0.js";import{n as d,t as f}from"./playOpen-B0Bs2tUK.js";var p=r({CascadeMultiple:()=>y,Default:()=>v,DefaultExpanded:()=>S,Disabled:()=>C,ExclusiveMultiple:()=>b,Open:()=>w,Searchable:()=>x,__namedExportsOrder:()=>T,default:()=>h}),m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=n((()=>{a(),c(),l(),s(),f(),m=e(),h={title:`Components/Advanced Inputs/TreeSelect`,component:u},g=[{label:`story.treeselect_design`,value:`design`,icon:m.jsx(t,{name:`EditIcon`,size:`sm`}),children:[{label:`story.treeselect_colors`,value:`colors`,children:[{label:`story.treeselect_primary`,value:`primary`},{label:`story.treeselect_secondary`,value:`secondary`}]},{label:`story.treeselect_typography`,value:`typography`}]},{label:`story.treeselect_components`,value:`components`,icon:m.jsx(t,{name:`ProjectIcon`,size:`sm`}),children:[{label:`story.treeselect_button`,value:`button`},{label:`story.treeselect_input`,value:`input`}]}],_=(n,r)=>n.map(n=>({...n,label:typeof n.label==`string`?r(n.label):n.label,children:n.children?_(n.children,r):void 0})),v={render:n=>{let{t:r}=i(o),e=_(g,r);return m.jsx(u,{...n,treeData:e,placeholder:r(`story.treeselect_placeholder`)})}},y={render:n=>{let{t:r}=i(o),e=_(g,r);return m.jsx(u,{...n,treeData:e,multiple:!0,checkStrategy:`cascade`,defaultExpandedKeys:[`design`],placeholder:r(`story.treeselect_placeholder`)})}},b={render:n=>{let{t:r}=i(o),e=_(g,r);return m.jsx(u,{...n,treeData:e,multiple:!0,checkStrategy:`exclusive`,defaultExpandedKeys:[`design`],placeholder:r(`story.treeselect_placeholder`)})}},x={render:n=>{let{t:r}=i(o),e=_(g,r);return m.jsx(u,{...n,treeData:e,searchable:!0,placeholder:r(`story.treeselect_placeholder`)})}},S={render:n=>{let{t:r}=i(o),e=_(g,r);return m.jsx(u,{...n,treeData:e,defaultExpandedKeys:[`design`,`colors`],placeholder:r(`story.treeselect_placeholder`)})}},C={render:n=>{let{t:r}=i(o),e=_(g,r);return m.jsx(u,{...n,treeData:e,disabled:!0,value:`colors`,placeholder:r(`story.treeselect_placeholder`)})}},w={...v,play:d},T=[`Default`,`CascadeMultiple`,`ExclusiveMultiple`,`Searchable`,`DefaultExpanded`,`Disabled`,`Open`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const treeData = translateTreeData(defaultTreeData, t);
    return (
      <TreeSelect
        {...args}
        treeData={treeData}
        placeholder={t("story.treeselect_placeholder")}
      />
    );
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const treeData = translateTreeData(defaultTreeData, t);
    return (
      <TreeSelect
        {...args}
        treeData={treeData}
        multiple
        checkStrategy="cascade"
        defaultExpandedKeys={["design"]}
        placeholder={t("story.treeselect_placeholder")}
      />
    );
  },
}`,...y.parameters?.docs?.source},description:{story:`cascade（デフォルト）: 親チェックで子全選択、子の一部で親が indeterminate。
「Design」を選ぶと Colors・Typography・Primary・Secondary が全て選択される。`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const treeData = translateTreeData(defaultTreeData, t);
    return (
      <TreeSelect
        {...args}
        treeData={treeData}
        multiple
        checkStrategy="exclusive"
        defaultExpandedKeys={["design"]}
        placeholder={t("story.treeselect_placeholder")}
      />
    );
  },
}`,...b.parameters?.docs?.source},description:{story:`exclusive: 親子排他。親を選ぶと子が解除され、子を選ぶと親が解除される。
集計粒度の選択（「年」と「月」の同時選択を防ぐ）などに適する。`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const treeData = translateTreeData(defaultTreeData, t);
    return (
      <TreeSelect
        {...args}
        treeData={treeData}
        searchable
        placeholder={t("story.treeselect_placeholder")}
      />
    );
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const treeData = translateTreeData(defaultTreeData, t);
    return (
      <TreeSelect
        {...args}
        treeData={treeData}
        defaultExpandedKeys={["design", "colors"]}
        placeholder={t("story.treeselect_placeholder")}
      />
    );
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const treeData = translateTreeData(defaultTreeData, t);
    return (
      <TreeSelect
        {...args}
        treeData={treeData}
        disabled
        value="colors"
        placeholder={t("story.treeselect_placeholder")}
      />
    );
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...Default,
  play: openFirstPopup,
}`,...w.parameters?.docs?.source}}}})))()}export{b as a,E as c,C as i,v as n,x as o,S as r,p as s,y as t};