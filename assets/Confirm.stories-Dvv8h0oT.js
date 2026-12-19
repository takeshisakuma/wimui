"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-BH5xGdKt.js";import{n as l,t as u}from"./Button-BuF4krjw.js";import{n as d,r as f,t as p}from"./Confirm-DBg4P2_D.js";var m=n({Default:()=>y,Open:()=>b,Publish:()=>x,__namedExportsOrder:()=>S,default:()=>_}),h,g,_,v,y,b,x,S;function C(){return(C=t((()=>{h=e(a(),1),c(),o(),l(),d(),g=i(),_={title:`Components/Overlays/Confirm`,component:p,parameters:{layout:`padded`},decorators:[e=>g.jsx(p,{children:g.jsx(e,{})})]},v=({askOnMount:e=!1})=>{let{t}=s(r),n=f(),[i,a]=h.useState(null),o=()=>({title:t(`story.confirm_delete_title`),description:t(`story.confirm_delete_desc`),confirmLabel:t(`story.confirm_delete`),intent:`danger`});return h.useEffect(()=>{e&&n(o()).then(a)},[]),g.jsxs(`section`,{"aria-labelledby":`confirm-files-label`,style:{display:`flex`,flexDirection:`column`,gap:`var(--wim-spacing-sm)`,maxWidth:`32rem`},children:[g.jsx(`h3`,{id:`confirm-files-label`,style:{margin:0,fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:t(`story.confirm_files_label`)}),g.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--wim-spacing-md)`,padding:`var(--wim-spacing-sm) 0`,borderBlock:`var(--wim-border-width-thin) solid var(--wim-color-border-secondary)`},children:[g.jsxs(`div`,{style:{minWidth:0},children:[g.jsx(`div`,{style:{fontWeight:`var(--wim-font-weight-semibold)`},children:`Q3-report.pdf`}),g.jsx(`div`,{style:{fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:t(`story.confirm_file_meta`)})]}),g.jsx(u,{variant:`ghost`,intent:`danger`,onClick:()=>n(o()).then(a),children:t(`story.confirm_delete`)})]}),g.jsx(`p`,{role:`status`,style:{margin:0,fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:i===null?``:t(i?`story.confirm_deleted`:`story.confirm_kept`)})]})},y={render:()=>g.jsx(v,{})},b={tags:[`!autodocs`],parameters:{docs:{disable:!0}},render:()=>g.jsx(v,{askOnMount:!0})},x={render:function(){let{t:e}=s(r),t=f(),[n,i]=h.useState(null);return g.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--wim-spacing-md)`,flexWrap:`wrap`},children:[g.jsx(u,{variant:`solid`,onClick:async()=>i(await t({title:e(`story.confirm_publish_title`),description:e(`story.confirm_publish_desc`),confirmLabel:e(`story.confirm_publish`)})),children:e(`story.confirm_publish`)}),g.jsx(`span`,{role:`status`,style:{fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:n===null?``:e(n?`story.confirm_published`:`story.confirm_not_published`)})]})}},S=[`Default`,`Open`,`Publish`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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