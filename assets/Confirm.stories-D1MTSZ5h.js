"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./Button-DQ0ARmtm.js";import{n as d,r as f,t as p}from"./Confirm-CxIXkh3c.js";var m=r({Default:()=>y,Open:()=>b,Publish:()=>x,__namedExportsOrder:()=>S,default:()=>_}),h,g,_,v,y,b,x,S;function C(){return(C=n((()=>{h=a(e(),1),s(),i(),l(),d(),g=u(),_={title:`Components/Overlays/Confirm`,component:p,parameters:{layout:`padded`},decorators:[a=>g.jsx(p,{children:g.jsx(a,{})})]},v=({askOnMount:a=!1})=>{let{t:n}=o(c),r=f(),[u,i]=h.useState(null),e=()=>({title:n(`story.confirm_delete_title`),description:n(`story.confirm_delete_desc`),confirmLabel:n(`story.confirm_delete`),intent:`danger`});return h.useEffect(()=>{a&&r(e()).then(i)},[]),g.jsxs(`section`,{"aria-labelledby":`confirm-files-label`,style:{display:`flex`,flexDirection:`column`,gap:`var(--wim-spacing-sm)`,maxWidth:`32rem`},children:[g.jsx(`h3`,{id:`confirm-files-label`,style:{margin:0,fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:n(`story.confirm_files_label`)}),g.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--wim-spacing-md)`,padding:`var(--wim-spacing-sm) 0`,borderBlock:`var(--wim-border-width-thin) solid var(--wim-color-border-secondary)`},children:[g.jsxs(`div`,{style:{minWidth:0},children:[g.jsx(`div`,{style:{fontWeight:`var(--wim-font-weight-semibold)`},children:`Q3-report.pdf`}),g.jsx(`div`,{style:{fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:n(`story.confirm_file_meta`)})]}),g.jsx(t,{variant:`ghost`,intent:`danger`,onClick:()=>r(e()).then(i),children:n(`story.confirm_delete`)})]}),g.jsx(`p`,{role:`status`,style:{margin:0,fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:u===null?``:n(u?`story.confirm_deleted`:`story.confirm_kept`)})]})},y={render:()=>g.jsx(v,{})},b={tags:[`!autodocs`],parameters:{docs:{disable:!0}},render:()=>g.jsx(v,{askOnMount:!0})},x={render:function(){let{t:a}=o(c),n=f(),[r,u]=h.useState(null);return g.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--wim-spacing-md)`,flexWrap:`wrap`},children:[g.jsx(t,{variant:`solid`,onClick:async()=>u(await n({title:a(`story.confirm_publish_title`),description:a(`story.confirm_publish_desc`),confirmLabel:a(`story.confirm_publish`)})),children:a(`story.confirm_publish`)}),g.jsx(`span`,{role:`status`,style:{fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:r===null?``:a(r?`story.confirm_published`:`story.confirm_not_published`)})]})}},S=[`Default`,`Open`,`Publish`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <FileRow />,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  parameters: { docs: { disable: true } },
  render: () => <FileRow askOnMount />,
}`,...b.parameters?.docs?.source},description:{story:`開いた姿（VRT・a11y 用）。描画のあとすぐ confirm() を呼ぶ。
docs ページは <Stories /> で全ストーリーを並べるので、載せるとページを開いた瞬間に開く ── docs.disable で外す。`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const confirm = useConfirm();
    const [result, setResult] = useState<boolean | null>(null);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: "var(--wim-spacing-md)", flexWrap: "wrap" }}>
        <Button
          variant="solid"
          onClick={async () =>
            setResult(
              await confirm({
                title: t("story.confirm_publish_title"),
                description: t("story.confirm_publish_desc"),
                confirmLabel: t("story.confirm_publish"),
              }),
            )
          }
        >
          {t("story.confirm_publish")}
        </Button>
        <span role="status" style={{ fontSize: "var(--wim-font-size-sm)", color: "var(--wim-color-text-secondary)" }}>
          {result === null ? "" : t(result ? "story.confirm_published" : "story.confirm_not_published")}
        </span>
      </div>
    );
  },
}`,...x.parameters?.docs?.source},description:{story:`破壊的でない操作。intent を付けないと、確認のボタンに最初のフォーカスが置かれる`,...x.parameters?.docs?.description}}}})))()}export{C as i,y as n,x as r,m as t};