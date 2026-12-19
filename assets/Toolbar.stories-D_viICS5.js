"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-BH5xGdKt.js";import{n as c,t as l}from"./Button-BuF4krjw.js";import{n as u,t as d}from"./IconButton-CdI2DKmB.js";import{n as f,t as p}from"./Toolbar-BdVvnEc6.js";import{n as m,t as h}from"./ToggleGroup-DDlPXtIS.js";var g=t({Collapsed:()=>C,Default:()=>b,Sizes:()=>x,Vertical:()=>S,__namedExportsOrder:()=>w,default:()=>y}),_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{_=i(),s(),f(),u(),c(),m(),a(),v=r(),y={title:`Components/Layout/Toolbar`,component:p,parameters:{layout:`centered`},argTypes:{asChild:{control:`boolean`},size:{control:`radio`,options:[`sm`,`md`,`lg`]},orientation:{control:`radio`,options:[`horizontal`,`vertical`]},overflow:{control:`radio`,options:[`wrap`,`collapse`]}},args:{size:`md`,orientation:`horizontal`}},b={render:e=>{let{t}=o(n);return v.jsxs(p,{...e,"aria-label":t(`story.toolbar_formatting`),children:[v.jsxs(p.Group,{"aria-label":t(`story.toolbar_text_style`),children:[v.jsx(d,{iconName:`EditIcon`,"aria-label":t(`story.dropdown_edit`),variant:`ghost`,size:`sm`}),v.jsx(d,{iconName:`CopyIcon`,"aria-label":t(`story.toolbar_copy`),variant:`ghost`,size:`sm`}),v.jsx(d,{iconName:`TrashIcon`,"aria-label":t(`story.dropdown_delete`),variant:`ghost`,size:`sm`})]}),v.jsx(p.Separator,{}),v.jsx(p.Group,{"aria-label":t(`story.toolbar_view`),children:v.jsx(h,{size:`sm`,selectionMode:`single`,"aria-label":t(`story.toolbar_view_mode`),options:[{value:`list`,iconName:`AlignJustifyIcon`,label:t(`story.toolbar_list`)},{value:`grid`,iconName:`ColumnsIcon`,label:t(`story.toolbar_columns`)},{value:`focus`,iconName:`MaximizeIcon`,label:t(`story.toolbar_focus`)}],defaultValue:`list`})}),v.jsx(p.Separator,{}),v.jsx(p.Group,{children:v.jsx(l,{size:`sm`,variant:`ghost`,children:t(`story.toolbar_clear`)})})]})}},x={render:()=>{let{t:e}=o(n);return v.jsx(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--wim-spacing-md)`},children:[`sm`,`md`,`lg`].map(t=>v.jsxs(p,{size:t,"aria-label":e(`story.toolbar_size`,{size:t}),children:[v.jsx(d,{iconName:`EditIcon`,"aria-label":e(`story.dropdown_edit`),variant:`ghost`,size:`sm`}),v.jsx(d,{iconName:`CopyIcon`,"aria-label":e(`story.toolbar_copy`),variant:`ghost`,size:`sm`}),v.jsx(p.Separator,{}),v.jsx(l,{size:`sm`,variant:`ghost`,children:t})]},t))})}},S={args:{orientation:`vertical`},render:e=>{let{t}=o(n);return v.jsxs(p,{...e,"aria-label":t(`story.toolbar_sidebar_actions`),children:[v.jsx(d,{iconName:`EditIcon`,"aria-label":t(`story.dropdown_edit`),variant:`ghost`,size:`sm`}),v.jsx(d,{iconName:`CopyIcon`,"aria-label":t(`story.toolbar_copy`),variant:`ghost`,size:`sm`}),v.jsx(p.Separator,{}),v.jsx(d,{iconName:`ExternalLinkIcon`,"aria-label":t(`story.toolbar_open`),variant:`ghost`,size:`sm`})]})}},C={args:{overflow:`collapse`},render:e=>{let{t}=o(n),[r,i]=_.useState(`list`);return v.jsx(`div`,{style:{width:`min(var(--wim-width-md), 100vw - 2rem)`},children:v.jsxs(p,{...e,"aria-label":t(`story.toolbar_formatting`),children:[v.jsxs(p.Group,{"aria-label":t(`story.toolbar_text_style`),children:[v.jsx(d,{iconName:`EditIcon`,"aria-label":t(`story.dropdown_edit`),variant:`ghost`,size:`sm`}),v.jsx(d,{iconName:`CopyIcon`,"aria-label":t(`story.toolbar_copy`),variant:`ghost`,size:`sm`}),v.jsx(d,{iconName:`TrashIcon`,"aria-label":t(`story.dropdown_delete`),variant:`ghost`,size:`sm`})]}),v.jsx(p.Separator,{}),v.jsx(p.Group,{"aria-label":t(`story.toolbar_view`),children:v.jsx(h,{size:`sm`,selectionMode:`single`,"aria-label":t(`story.toolbar_view_mode`),options:[{value:`list`,iconName:`AlignJustifyIcon`,label:t(`story.toolbar_list`)},{value:`grid`,iconName:`ColumnsIcon`,label:t(`story.toolbar_columns`)},{value:`focus`,iconName:`MaximizeIcon`,label:t(`story.toolbar_focus`)}],value:r,onChange:i})}),v.jsx(p.Separator,{}),v.jsx(d,{iconName:`ExternalLinkIcon`,"aria-label":t(`story.toolbar_open`),variant:`ghost`,size:`sm`}),v.jsx(l,{size:`sm`,variant:`ghost`,children:t(`story.toolbar_clear`)})]})})}},w=[`Default`,`Sizes`,`Vertical`,`Collapsed`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Toolbar {...args} aria-label={t("story.toolbar_formatting")}>
        <Toolbar.Group aria-label={t("story.toolbar_text_style")}>
          <IconButton
            iconName="EditIcon"
            aria-label={t("story.dropdown_edit")}
            variant="ghost"
            size="sm"
          />
          <IconButton
            iconName="CopyIcon"
            aria-label={t("story.toolbar_copy")}
            variant="ghost"
            size="sm"
          />
          <IconButton
            iconName="TrashIcon"
            aria-label={t("story.dropdown_delete")}
            variant="ghost"
            size="sm"
          />
        </Toolbar.Group>
        <Toolbar.Separator />
        <Toolbar.Group aria-label={t("story.toolbar_view")}>
          <ToggleGroup
            size="sm"
            selectionMode="single"
            aria-label={t("story.toolbar_view_mode")}
            options={[
              { value: "list", iconName: "AlignJustifyIcon", label: t("story.toolbar_list") },
              { value: "grid", iconName: "ColumnsIcon", label: t("story.toolbar_columns") },
              { value: "focus", iconName: "MaximizeIcon", label: t("story.toolbar_focus") },
            ]}
            defaultValue="list"
          />
        </Toolbar.Group>
        <Toolbar.Separator />
        <Toolbar.Group>
          <Button size="sm" variant="ghost">
            {t("story.toolbar_clear")}
          </Button>
        </Toolbar.Group>
      </Toolbar>
    );
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--wim-spacing-md)" }}>
        {(["sm", "md", "lg"] as const).map((size) => (
          <Toolbar key={size} size={size} aria-label={t("story.toolbar_size", { size })}>
            <IconButton
              iconName="EditIcon"
              aria-label={t("story.dropdown_edit")}
              variant="ghost"
              size="sm"
            />
            <IconButton
              iconName="CopyIcon"
              aria-label={t("story.toolbar_copy")}
              variant="ghost"
              size="sm"
            />
            <Toolbar.Separator />
            <Button size="sm" variant="ghost">
              {size}
            </Button>
          </Toolbar>
        ))}
      </div>
    );
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: "vertical",
  },
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Toolbar {...args} aria-label={t("story.toolbar_sidebar_actions")}>
        <IconButton
          iconName="EditIcon"
          aria-label={t("story.dropdown_edit")}
          variant="ghost"
          size="sm"
        />
        <IconButton
          iconName="CopyIcon"
          aria-label={t("story.toolbar_copy")}
          variant="ghost"
          size="sm"
        />
        <Toolbar.Separator />
        <IconButton
          iconName="ExternalLinkIcon"
          aria-label={t("story.toolbar_open")}
          variant="ghost"
          size="sm"
        />
      </Toolbar>
    );
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { overflow: "collapse" },
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [view, setView] = useState<string | string[]>("list");
    return (
      <div style={{ width: "min(var(--wim-width-md), 100vw - 2rem)" }}>
        <Toolbar {...args} aria-label={t("story.toolbar_formatting")}>
          <Toolbar.Group aria-label={t("story.toolbar_text_style")}>
            <IconButton
              iconName="EditIcon"
              aria-label={t("story.dropdown_edit")}
              variant="ghost"
              size="sm"
            />
            <IconButton
              iconName="CopyIcon"
              aria-label={t("story.toolbar_copy")}
              variant="ghost"
              size="sm"
            />
            <IconButton
              iconName="TrashIcon"
              aria-label={t("story.dropdown_delete")}
              variant="ghost"
              size="sm"
            />
          </Toolbar.Group>
          <Toolbar.Separator />
          <Toolbar.Group aria-label={t("story.toolbar_view")}>
            <ToggleGroup
              size="sm"
              selectionMode="single"
              aria-label={t("story.toolbar_view_mode")}
              options={[
                { value: "list", iconName: "AlignJustifyIcon", label: t("story.toolbar_list") },
                { value: "grid", iconName: "ColumnsIcon", label: t("story.toolbar_columns") },
                { value: "focus", iconName: "MaximizeIcon", label: t("story.toolbar_focus") },
              ]}
              value={view}
              onChange={setView}
            />
          </Toolbar.Group>
          <Toolbar.Separator />
          <IconButton
            iconName="ExternalLinkIcon"
            aria-label={t("story.toolbar_open")}
            variant="ghost"
            size="sm"
          />
          <Button size="sm" variant="ghost">
            {t("story.toolbar_clear")}
          </Button>
        </Toolbar>
      </div>
    );
  },
}`,...C.parameters?.docs?.source},description:{story:`器（320px の狭いエディタのペイン）に入るだけを並べ、残りは「…」から同じコントロールを開く。
ToggleGroup は面へ移るときに作り直されるので、値は制御で持つ`,...C.parameters?.docs?.description}}}})))()}export{T as i,b as n,g as r,C as t};