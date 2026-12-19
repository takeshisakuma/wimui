"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-BH5xGdKt.js";import{n as l,t as u}from"./SmartSearchInput-DQ5pkRTR.js";var d=n({Default:()=>h,Interactive:()=>g,Variants:()=>_,WithMaxLength:()=>v,__namedExportsOrder:()=>y,default:()=>m}),f,p,m,h,g,_,v,y;function b(){return(b=t((()=>{f=e(a(),1),c(),o(),l(),p=i(),m={title:`Components/Basic Inputs/SmartSearchInput`,component:u,parameters:{layout:`padded`}},h={render:e=>{let{t}=s(r);return p.jsx(u,{...e,placeholder:t(`story.smartsearchinput_placeholder`)})},args:{width:`md`}},g={render:()=>{let{t:e}=s(r),[t,n]=f.useState(``),[i,a]=f.useState([]);return p.jsxs(`div`,{style:{width:`100%`,maxWidth:`800px`,margin:`0 auto`,display:`flex`,flexDirection:`column`,gap:`24px`},children:[p.jsxs(`div`,{children:[p.jsx(`p`,{style:{marginBottom:`8px`,fontSize:`14px`,color:`var(--wim-color-text-secondary)`},children:e(`story.smartsearchinput_interactive_hint`)}),p.jsx(u,{value:t,onChange:n,onSubmit:e=>{a(t=>[e,...t]),n(``)},placeholder:e(`story.smartsearchinput_ai_placeholder`),allowClear:!0,fullWidth:!0})]}),i.length>0&&p.jsxs(`div`,{children:[p.jsx(`p`,{style:{marginBottom:`8px`,fontSize:`13px`,fontWeight:600,color:`var(--wim-color-text-secondary)`},children:e(`story.smartsearchinput_submitted_label`)}),p.jsx(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:i.map((e,t)=>p.jsx(`div`,{style:{padding:`8px 12px`,background:`var(--wim-color-ghost-bg)`,borderRadius:`var(--wim-radius-md)`,fontSize:`14px`,border:`1px solid var(--wim-color-border)`,overflowWrap:`break-word`,minWidth:0},children:e},t))})]})]})}},_={render:()=>{let{t:e}=s(r);return p.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`,width:`100%`,maxWidth:`800px`,margin:`0 auto`},children:[p.jsx(u,{variant:`outline`,placeholder:e(`story.smartsearchinput_placeholder`),fullWidth:!0}),p.jsx(u,{variant:`ghost`,placeholder:e(`story.smartsearchinput_placeholder`),fullWidth:!0}),p.jsx(u,{intent:`danger`,error:e(`story.smartsearch_error_invalid`),defaultValue:`error example`,fullWidth:!0})]})}},v={render:()=>{let{t:e}=s(r);return p.jsx(u,{placeholder:e(`story.smartsearchinput_placeholder`),maxLength:200,fullWidth:!0})}},y=[`Default`,`Interactive`,`Variants`,`WithMaxLength`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <SmartSearchInput {...args} placeholder={t("story.smartsearchinput_placeholder")} />;
  },
  args: {
    width: "md",
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [value, setValue] = useState("");
    const [submitted, setSubmitted] = useState<string[]>([]);

    const handleSubmit = (val: string) => {
      setSubmitted((prev) => [val, ...prev]);
      setValue("");
    };

    return (
      <div style={{ width: "100%", maxWidth: "800px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
        <div>
          <p style={{ marginBottom: "8px", fontSize: "14px", color: "var(--wim-color-text-secondary)" }}>
            {t("story.smartsearchinput_interactive_hint")}
          </p>
          <SmartSearchInput
            value={value}
            onChange={setValue}
            onSubmit={handleSubmit}
            placeholder={t("story.smartsearchinput_ai_placeholder")}
            allowClear
            fullWidth
          />
        </div>
        {submitted.length > 0 && (
          <div>
            <p style={{ marginBottom: "8px", fontSize: "13px", fontWeight: 600, color: "var(--wim-color-text-secondary)" }}>
              {t("story.smartsearchinput_submitted_label")}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {submitted.map((s, i) => (
                <div
                  key={i}
                  style={{
                    padding: "8px 12px",
                    background: "var(--wim-color-ghost-bg)",
                    borderRadius: "var(--wim-radius-md)",
                    fontSize: "14px",
                    border: "1px solid var(--wim-color-border)",
                    overflowWrap: "break-word",
                    minWidth: 0,
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "24px", width: "100%", maxWidth: "800px", margin: "0 auto" }}>
        <SmartSearchInput variant="outline" placeholder={t("story.smartsearchinput_placeholder")} fullWidth />
        <SmartSearchInput variant="ghost" placeholder={t("story.smartsearchinput_placeholder")} fullWidth />
        <SmartSearchInput intent="danger" error={t("story.smartsearch_error_invalid")} defaultValue="error example" fullWidth />
      </div>
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <SmartSearchInput
        placeholder={t("story.smartsearchinput_placeholder")}
        maxLength={200}
        fullWidth
      />
    );
  },
}`,...v.parameters?.docs?.source}}}})))()}export{d as n,b as r,h as t};