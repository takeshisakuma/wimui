"use client";
import{a as e,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as a,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./Fieldset-C2adthlP.js";import{n as d,t as f}from"./Rating-08pzpXzh.js";import{n as p,t as m}from"./Legend-BZE0I8OK.js";var h=r({AllowHalf:()=>b,Controlled:()=>T,CustomCount:()=>x,Default:()=>y,Disabled:()=>C,InWideField:()=>E,ReadOnly:()=>w,Sizes:()=>S,__namedExportsOrder:()=>D,default:()=>v}),g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=n((()=>{g=e(a(),1),s(),i(),l(),p(),d(),_=u(),v={title:`Components/Advanced Inputs/Rating`,component:f,parameters:{layout:`centered`},argTypes:{value:{control:`number`},count:{control:`number`},size:{control:`radio`,options:[`sm`,`md`,`lg`]}}},y={render:function(e){let{t:n}=o(c),r={star:e=>n(`components:rating.stars`,{count:e}),readonly:(e,r)=>n(`components:rating.readonly_label`,{count:e,max:r})};return _.jsx(f,{...e,label:n(`story.rating_default`),labels:r})},args:{defaultValue:3}},b={render:function(e){let{t:n}=o(c);return _.jsx(f,{...e,label:n(`story.rating_half`)})},args:{defaultValue:2.5,allowHalf:!0}},x={render:function(e){let{t:n}=o(c);return _.jsx(f,{...e,label:n(`story.rating_custom`)})},args:{defaultValue:7,count:10}},S={render:function(e){let{t:n}=o(c);return _.jsxs(t,{variant:`plain`,children:[_.jsx(m,{label:n(`story.rating_sizes`)}),_.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[_.jsx(f,{...e,size:`sm`,defaultValue:3}),_.jsx(f,{...e,size:`md`,defaultValue:3}),_.jsx(f,{...e,size:`lg`,defaultValue:3})]})]})}},C={render:function(e){let{t:n}=o(c);return _.jsx(f,{...e,label:n(`story.rating_disabled`),disabled:!0})},args:{defaultValue:4}},w={render:function(e){let{t:n}=o(c);return _.jsxs(t,{variant:`plain`,children:[_.jsx(m,{label:n(`story.rating_readonly`)}),_.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[_.jsx(f,{...e,value:5,readOnly:!0}),_.jsx(f,{...e,value:4,readOnly:!0}),_.jsx(f,{...e,value:3,readOnly:!0}),_.jsx(f,{...e,value:2,readOnly:!0}),_.jsx(f,{...e,value:1,readOnly:!0})]})]})}},T={render:function(e){let{t:n}=o(c),[r,u]=g.useState(e.value??3),[i,a]=g.useState(e.value);i!==e.value&&(a(e.value),u(e.value??3));let s=n=>{u(n),e.onChange?.(n)};return _.jsx(f,{...e,label:n(`story.rating_controlled`),value:r,onChange:s})}},E={parameters:{layout:`fullscreen`},render:function(e){let{t:n}=o(c);return _.jsx(`div`,{style:{padding:`var(--wim-spacing-lg)`,width:`100%`},children:_.jsx(f,{...e,label:n(`story.rating_wide_field`)})})}},D=[`Default`,`AllowHalf`,`CustomCount`,`Sizes`,`Disabled`,`ReadOnly`,`Controlled`,`InWideField`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const labels = {
      star: (count: number) => t("components:rating.stars", { count }),
      readonly: (count: number, max: number) => t("components:rating.readonly_label", { count, max }),
    };
    return (
      <Rating {...args} label={t("story.rating_default")} labels={labels} />
    );
  },
  args: {
    defaultValue: 3,
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Rating {...args} label={t("story.rating_half")} />
    );
  },
  args: {
    defaultValue: 2.5,
    allowHalf: true,
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Rating {...args} label={t("story.rating_custom")} />
    );
  },
  args: {
    defaultValue: 7,
    count: 10,
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Fieldset variant="plain">
        <Legend label={t("story.rating_sizes")} />
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <Rating {...args} size="sm" defaultValue={3} />
          <Rating {...args} size="md" defaultValue={3} />
          <Rating {...args} size="lg" defaultValue={3} />
        </div>
      </Fieldset>
    );
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Rating {...args} label={t("story.rating_disabled")} disabled />
    );
  },
  args: {
    defaultValue: 4,
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Fieldset variant="plain">
        <Legend label={t("story.rating_readonly")} />
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <Rating {...args} value={5} readOnly />
          <Rating {...args} value={4} readOnly />
          <Rating {...args} value={3} readOnly />
          <Rating {...args} value={2} readOnly />
          <Rating {...args} value={1} readOnly />
        </div>
      </Fieldset>
    );
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [value, setValue] = useState(args.value ?? 3);

    // Controls で \`value\` を変えたときだけ合わせる（\`useEffect\` だと、最初の描画の直後の操作を打ち消す）
    const [prevValue, setPrevValue] = useState(args.value);
    if (prevValue !== args.value) {
      setPrevValue(args.value);
      setValue(args.value ?? 3);
    }

    const handleChange = (newVal: number) => {
      setValue(newVal);
      args.onChange?.(newVal);
    };

    return (
      <Rating {...args} label={t("story.rating_controlled")} value={value} onChange={handleChange} />
    );
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: { layout: "fullscreen" },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ padding: "var(--wim-spacing-lg)", width: "100%" }}>
        <Rating {...args} label={t("story.rating_wide_field")} />
      </div>
    );
  },
}`,...E.parameters?.docs?.source},description:{story:'T125 と同じ機構（同族は `Rating` のこの 1 件だけ）。`FieldTemplate` の\n`.content` に stretch されて根が親いっぱいに伸びるため、星の右側に\n押せる空白が広がる。他のストーリーは `layout: "centered"` なので出ない。',...E.parameters?.docs?.description}}}})))()}export{w as a,h as i,y as n,S as o,C as r,O as s,b as t};