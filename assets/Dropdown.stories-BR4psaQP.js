"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as p,Un as f,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Icon-DxgMlC1v.js";import{n as u,t as d}from"./Button-DQ0ARmtm.js";import{a,i,n as m,r as h,t as g}from"./Dropdown-C1SDgMph.js";var _=r({AlignmentRight:()=>S,Basic:()=>b,WithIcons:()=>x,__namedExportsOrder:()=>C,default:()=>y}),v,y,b,x,S,C;function w(){return(w=n((()=>{p(),o(),l(),u(),a(),c(),v=e(),y={title:`Components/Overlays/Dropdown`,component:g,parameters:{layout:`centered`}},b={render:function(n){let{t:r}=f(s);return v.jsxs(g,{...n,children:[v.jsx(i,{asChild:!0,children:v.jsx(d,{children:r(`story.dropdown_open`)})}),v.jsxs(h,{children:[v.jsx(m,{onClick:()=>console.log(`Profile clicked`),children:r(`story.dropdown_profile`)}),v.jsx(m,{onClick:()=>console.log(`Settings clicked`),children:r(`story.dropdown_settings`)}),v.jsx(m,{onClick:()=>console.log(`Logout clicked`),children:r(`story.dropdown_logout`)})]})]})}},x={render:function(n){let{t:r}=f(s);return v.jsxs(g,{...n,children:[v.jsx(i,{asChild:!0,children:v.jsx(d,{variant:`outline`,children:r(`story.dropdown_options`)})}),v.jsxs(h,{children:[v.jsxs(m,{children:[v.jsx(t,{name:`CheckIcon`,size:`sm`}),` `,r(`story.dropdown_edit`)]}),v.jsxs(m,{children:[v.jsx(t,{name:`CopyIcon`,size:`sm`}),` `,r(`story.dropdown_duplicate`)]}),v.jsxs(m,{disabled:!0,children:[v.jsx(t,{name:`CloseIcon`,size:`sm`}),` `,r(`story.dropdown_delete`)]})]})]})}},S={render:function(n){let{t:r}=f(s);return v.jsx(`div`,{style:{paddingLeft:`min(200px, max(0px, 100vw - 14rem))`},children:v.jsxs(g,{...n,defaultOpen:!0,children:[v.jsx(i,{asChild:!0,children:v.jsx(d,{children:r(`story.dropdown_right_aligned`)})}),v.jsxs(h,{align:`right`,children:[v.jsx(m,{children:r(`story.dropdown_rename`)}),v.jsx(m,{children:r(`story.dropdown_copy_link`)}),v.jsx(m,{children:r(`story.dropdown_archive`)})]})]})})}},C=[`Basic`,`WithIcons`,`AlignmentRight`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Dropdown {...args}>
        <DropdownTrigger asChild>
          <Button >{t("story.dropdown_open")}</Button>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem onClick={() => console.log("Profile clicked")}>
            {t("story.dropdown_profile")}
          </DropdownItem>
          <DropdownItem onClick={() => console.log("Settings clicked")}>
            {t("story.dropdown_settings")}
          </DropdownItem>
          <DropdownItem onClick={() => console.log("Logout clicked")}>
            {t("story.dropdown_logout")}
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    );
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Dropdown {...args}>
        <DropdownTrigger asChild>
          <Button variant="outline">{t("story.dropdown_options")}</Button>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>
            <Icon name="CheckIcon" size="sm" /> {t("story.dropdown_edit")}
          </DropdownItem>
          <DropdownItem>
            <Icon name="CopyIcon" size="sm" /> {t("story.dropdown_duplicate")}
          </DropdownItem>
          <DropdownItem disabled>
            <Icon name="CloseIcon" size="sm" /> {t("story.dropdown_delete")}
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    );
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      // 左の余白は、右端そろえの面が左へ伸びる場所。狭い画面では、引き金とページの余白の分（14rem）を残して縮める（T439）。
      // 中央寄せの配置では入れ物の幅が中身で決まるので、% ではなく画面の幅で測る（% だと 1280px でも縮んだ）
      <div style={{ paddingLeft: "min(200px, max(0px, 100vw - 14rem))" }}>
        {/* 見せ場は右端そろえなので、開いた状態で置く。閉じたままだと VRT も
            ドキュメントの読み手も、この配置を一度も見ないことになる（T264）。 */}
        <Dropdown {...args} defaultOpen>
          <DropdownTrigger asChild>
            <Button >{t("story.dropdown_right_aligned")}</Button>
          </DropdownTrigger>
          <DropdownMenu align="right">
            <DropdownItem>{t("story.dropdown_rename")}</DropdownItem>
            <DropdownItem>{t("story.dropdown_copy_link")}</DropdownItem>
            <DropdownItem>{t("story.dropdown_archive")}</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>
    );
  },
}`,...S.parameters?.docs?.source}}}})))()}export{w as i,_ as n,x as r,S as t};