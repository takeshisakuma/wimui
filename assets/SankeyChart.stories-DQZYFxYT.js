"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./SankeyChart-C5Iw1W_U.js";var l=r({Default:()=>f,MultipleStages:()=>p,WithoutTitle:()=>m,__namedExportsOrder:()=>h,default:()=>d}),u,d,f,p,m,h;function g(){return(g=n((()=>{a(),c(),s(),u=e(),d={title:`Components/Visualization/SankeyChart`,component:t},f={render:function(n){let{t:r}=i(o),e=[r(`story.sankey_node_search`),r(`story.sankey_node_direct`),r(`story.sankey_node_newsletter`),r(`story.sankey_node_pricing`),r(`story.sankey_node_left`),r(`story.sankey_node_signup`)],[c,a,s,l,d,f]=e;return u.jsx(t,{...n,title:r(`story.sankey_title_traffic`),nodes:e,links:[{source:c,target:l,value:2840},{source:c,target:d,value:1160},{source:a,target:l,value:910},{source:a,target:d,value:430},{source:s,target:l,value:260},{source:l,target:f,value:1490},{source:l,target:d,value:2520}]})}},p={render:function(n){let{t:r}=i(o),e=[r(`story.sankey_node_ordered`),r(`story.sankey_node_picked`),r(`story.sankey_node_backorder`),r(`story.sankey_node_shipped`),r(`story.sankey_node_returned`),r(`story.sankey_node_kept`)],[c,a,s,l,d,f]=e;return u.jsx(t,{...n,title:r(`story.sankey_title_fulfilment`),height:340,nodes:e,links:[{source:c,target:a,value:1284},{source:c,target:s,value:147},{source:s,target:a,value:118},{source:a,target:l,value:1402},{source:l,target:d,value:96},{source:l,target:f,value:1306}]})}},m={render:function(n){let{t:r}=i(o),e=[r(`story.sankey_node_search`),r(`story.sankey_node_direct`),r(`story.sankey_node_pricing`),r(`story.sankey_node_signup`)],[c,a,s,l]=e;return u.jsx(t,{...n,"aria-label":r(`story.sankey_title_traffic`),height:220,nodes:e,links:[{source:c,target:s,value:2840},{source:a,target:s,value:910},{source:s,target:l,value:1490}]})}},h=[`Default`,`MultipleStages`,`WithoutTitle`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    // \`nodes\` の並び順が色の並び順なので、5 番目は CHART_COLORS の danger に当たる。
    // 「登録」をそこに置くと成功の出口が赤くなるため、離脱のほうを先に置く。
    const nodes = [
      t("story.sankey_node_search"),
      t("story.sankey_node_direct"),
      t("story.sankey_node_newsletter"),
      t("story.sankey_node_pricing"),
      t("story.sankey_node_left"),
      t("story.sankey_node_signup"),
    ];
    const [search, direct, newsletter, pricing, left, signedUp] = nodes;
    return (
      <SankeyChart
        {...args}
        title={t("story.sankey_title_traffic")}
        nodes={nodes}
        links={[
          { source: search, target: pricing, value: 2840 },
          { source: search, target: left, value: 1160 },
          { source: direct, target: pricing, value: 910 },
          { source: direct, target: left, value: 430 },
          { source: newsletter, target: pricing, value: 260 },
          { source: pricing, target: signedUp, value: 1490 },
          { source: pricing, target: left, value: 2520 },
        ]}
      />
    );
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const nodes = [
      t("story.sankey_node_ordered"),
      t("story.sankey_node_picked"),
      t("story.sankey_node_backorder"),
      t("story.sankey_node_shipped"),
      t("story.sankey_node_returned"),
      t("story.sankey_node_kept"),
    ];
    const [ordered, picked, backordered, shipped, returned, kept] = nodes;
    return (
      <SankeyChart
        {...args}
        title={t("story.sankey_title_fulfilment")}
        height={340}
        nodes={nodes}
        links={[
          { source: ordered, target: picked, value: 1284 },
          { source: ordered, target: backordered, value: 147 },
          { source: backordered, target: picked, value: 118 },
          { source: picked, target: shipped, value: 1402 },
          { source: shipped, target: returned, value: 96 },
          { source: shipped, target: kept, value: 1306 },
        ]}
      />
    );
  },
}`,...p.parameters?.docs?.source},description:{story:`段が 3 つ以上あっても読めるか。**帯の太さがそのまま量**なので、
細い経路（返品）が太い経路（配送済み）と同じ声量にならない。`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const nodes = [
      t("story.sankey_node_search"),
      t("story.sankey_node_direct"),
      t("story.sankey_node_pricing"),
      t("story.sankey_node_signup"),
    ];
    const [search, direct, pricing, signedUp] = nodes;
    return (
      <SankeyChart
        {...args}
        aria-label={t("story.sankey_title_traffic")}
        height={220}
        nodes={nodes}
        links={[
          { source: search, target: pricing, value: 2840 },
          { source: direct, target: pricing, value: 910 },
          { source: pricing, target: signedUp, value: 1490 },
        ]}
      />
    );
  },
}`,...m.parameters?.docs?.source},description:{story:"名前だけのとき（`title` を渡さない）。図には名前が要るので、\n見出しを別に持っている画面では `aria-label` で渡す。",...m.parameters?.docs?.description}}}})))()}export{g as n,l as t};