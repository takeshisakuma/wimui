"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./Text-DakNlzSq.js";import{n as d,t as f}from"./Avatar-NYrouexf.js";import{n as p,t as m}from"./TreeDiagram-CEi0826w.js";var h=r({Collapsed:()=>S,Default:()=>b,Horizontal:()=>x,Selectable:()=>C,WithAvatars:()=>w,__namedExportsOrder:()=>T,default:()=>v}),g,_,v,y,b,x,S,C,w,T;function E(){return(E=n((()=>{g=a(e(),1),s(),i(),d(),l(),p(),_=u(),v={title:`Components/Visualization/TreeDiagram`,component:m,parameters:{layout:`padded`},argTypes:{orientation:{control:`radio`,options:[`vertical`,`horizontal`]}}},y=(a=!1)=>{let{t:n}=o(c),r=(r,u,i,e)=>({value:r,label:u,description:n(`story.treediagram_role_${i}`),avatar:a?_.jsx(f,{size:`sm`,initials:u.split(` `).map(a=>a[0]).join(``)}):void 0,children:e});return[r(`mariana`,`Mariana Costa`,`ceo`,[r(`kenji`,`Kenji Watanabe`,`cto`,[r(`amara`,`Amara Okafor`,`backend`),r(`liam`,`Liam O'Connor`,`frontend`),r(`priya`,`Priya Raman`,`backend`)]),r(`sofia`,`Sofia Lindqvist`,`design`),r(`tomas`,`Tomás Herrera`,`operations`,[r(`nadia`,`Nadia Haddad`,`support`),r(`yuki`,`Yuki Sato`,`finance`)])])]},b={render:function(a){let n=y();return _.jsx(m,{...a,nodes:n})}},x={render:function(a){let n=y();return _.jsx(m,{...a,nodes:n})},args:{orientation:`horizontal`}},S={render:function(a){let n=y();return _.jsx(m,{...a,nodes:n,defaultExpandedValues:[`mariana`,`tomas`]})}},C={render:function(a){let{t:n}=o(c),r=y(),[u,i]=g.useState(`kenji`),e=a=>a.reduce((a,n)=>a??(n.value===u?n:e(n.children??[])),void 0),s=e(r);return _.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--wim-spacing-md)`},children:[_.jsx(m,{...a,nodes:r,selectedValue:u,onSelect:i}),_.jsx(t,{size:`sm`,color:`text-tertiary`,"aria-live":`polite`,children:n(`story.treediagram_selected`,{name:s?.label??``,role:s?.description??``})})]})}},w={render:function(a){let n=y(!0);return _.jsx(m,{...a,nodes:n,nodeWidth:220})}},T=[`Default`,`Horizontal`,`Collapsed`,`Selectable`,`WithAvatars`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const nodes = useOrg();
    return <TreeDiagram {...args} nodes={nodes} />;
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const nodes = useOrg();
    return <TreeDiagram {...args} nodes={nodes} />;
  },
  args: {
    orientation: "horizontal",
  },
}`,...x.parameters?.docs?.source},description:{story:`左から右へ。深い木や、横幅の狭い置き場に向く。`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const nodes = useOrg();
    return <TreeDiagram {...args} nodes={nodes} defaultExpandedValues={["mariana", "tomas"]} />;
  },
}`,...S.parameters?.docs?.source},description:{story:`開いておく部分木を選ぶ。畳んだノードは、隠れている人数をボタンに出す。`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const nodes = useOrg();
    const [selected, setSelected] = useState<string | null>("kenji");
    const find = (list: TreeDiagramNode[]): TreeDiagramNode | undefined =>
      list.reduce<TreeDiagramNode | undefined>((hit, n) => hit ?? (n.value === selected ? n : find(n.children ?? [])), undefined);
    const chosen = find(nodes);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--wim-spacing-md)" }}>
        <TreeDiagram {...args} nodes={nodes} selectedValue={selected} onSelect={setSelected} />
        <Text size="sm" color="text-tertiary" aria-live="polite">
          {t("story.treediagram_selected", { name: chosen?.label ?? "", role: chosen?.description ?? "" })}
        </Text>
      </div>
    );
  },
}`,...C.parameters?.docs?.source},description:{story:"`onSelect` を渡すと選べる（渡さなければ読み取り専用）。",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const nodes = useOrg(true);
    return <TreeDiagram {...args} nodes={nodes} nodeWidth={220} />;
  },
}`,...w.parameters?.docs?.source}}}})))()}export{h as a,C as i,b as n,w as o,x as r,E as s,S as t};