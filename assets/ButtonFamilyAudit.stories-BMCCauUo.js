"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as t,On as n,Pr as r,Rn as i,Vn as a,zn as o}from"./iframe-CvmJBRe3.js";import{n as s,t as c}from"./Box-CavVxTkV.js";import{n as l,t as u}from"./Stack-CClPRfWx.js";import{n as d,t as f}from"./Button-D-xQ7ihI.js";import{n as p,t as m}from"./IconButton-BQRXXwpH.js";import{n as h,t as g}from"./ButtonGroup-BVyr2_3p.js";import{n as _,t as v}from"./CopyButton-thshBN5S.js";import{n as y,t as b}from"./LinkButton-Bgpffzdr.js";import{n as x,t as S}from"./FloatButton-C_QsG1Pi.js";import{n as C,t as w}from"./SplitButton-DxkSLA9C.js";import{i as T,n as E,r as D,t as O}from"./AuditUtils-ShzDF1sM.js";var k,A,j,M;function N(){return(N=e((()=>{r(),o(),i(),d(),p(),y(),_(),x(),C(),h(),l(),s(),k=n(),T(),A={title:`Audit/ButtonFamily`,parameters:{layout:`fullscreen`}},j={render:()=>{let{t:e}=a([...t,`audit`]);return k.jsxs(O,{title:e(`audit:button_family_title`),children:[k.jsx(E,{title:e(`audit:size_comparison`),children:[`sm`,`md`,`lg`].map(t=>k.jsxs(D,{label:e(`audit:label_size_n`,{size:t}),direction:`row`,align:`center`,wrap:!0,children:[k.jsx(f,{size:t,variant:`solid`,children:e(`audit:label_button`)}),k.jsx(m,{size:t,variant:`solid`,iconName:`CircleIcon`,"aria-label":e(`audit:demo_circle`)}),k.jsx(b,{size:t,variant:`solid`,children:e(`audit:label_link`)})]},t))}),k.jsx(E,{title:e(`audit:intent_comparison`),children:[`default`,`danger`,`success`].map(t=>k.jsxs(D,{label:e(`audit:label_intent`,{intent:t}),direction:`row`,align:`center`,wrap:!0,children:[k.jsx(f,{size:`md`,variant:`solid`,intent:t,children:e(`audit:label_button`)}),k.jsx(m,{size:`md`,variant:`solid`,intent:t,iconName:`CircleIcon`,"aria-label":e(`audit:demo_circle`)}),k.jsx(S,{intent:t,iconName:`CircleIcon`,position:`inline`,"aria-label":e(`audit:label_float_button`)}),k.jsx(w,{intent:t,toggleLabel:e(`audit:sample_split_toggle`),actions:[{label:e(`action.copy`)},{label:e(`action.delete`)}],children:e(`action.save`)})]},t))}),k.jsx(E,{title:e(`audit:variant_comparison`),children:[`solid`,`outline`,`ghost`].map(t=>k.jsxs(D,{label:e(`audit:label_variant`,{variant:t}),direction:`row`,align:`center`,wrap:!0,children:[k.jsx(f,{size:`md`,variant:t,children:e(`audit:label_button`)}),k.jsx(m,{size:`md`,variant:t,iconName:`CircleIcon`,"aria-label":e(`audit:demo_circle`)}),k.jsx(b,{size:`md`,variant:t,children:e(`audit:label_link`)}),k.jsxs(g,{variant:t,"aria-label":e(`audit:label_button_group`),children:[k.jsx(f,{size:`md`,children:e(`action.back`)}),k.jsx(f,{size:`md`,children:e(`action.next`)})]})]},t))}),k.jsxs(E,{title:e(`audit:specialized_buttons`),children:[k.jsxs(D,{label:e(`audit:label_copy_button`),direction:`row`,align:`center`,wrap:!0,children:[k.jsx(v,{value:`Copied Text`}),k.jsx(v,{value:`Copied Text`})]}),k.jsxs(D,{label:e(`audit:label_float_button`),direction:`row`,align:`center`,wrap:!0,children:[k.jsx(S,{iconName:`PlusIcon`,position:`inline`,"aria-label":e(`audit:label_float_button`)}),k.jsx(S,{iconName:`ChevronUpIcon`,variant:`outline`,position:`inline`,"aria-label":e(`audit:label_float_button`)}),k.jsx(S,{iconName:`StarIcon`,variant:`glass`,position:`inline`,"aria-label":e(`audit:label_float_button`)})]}),k.jsxs(D,{label:e(`audit:label_split_button`),direction:`row`,align:`center`,wrap:!0,children:[k.jsx(w,{toggleLabel:e(`audit:sample_split_toggle`),actions:[{label:e(`action.copy`)},{label:e(`action.delete`)}],children:e(`action.save`)}),k.jsx(w,{variant:`outline`,toggleLabel:e(`audit:sample_split_toggle`),actions:[{label:e(`action.copy`)},{label:e(`action.delete`)}],children:e(`action.save`)})]})]}),k.jsx(E,{title:e(`audit:mixed_composition`),children:k.jsxs(D,{label:e(`audit:label_mix`),direction:`row`,align:`center`,wrap:!0,children:[k.jsx(f,{size:`md`,children:e(`audit:label_button`)}),k.jsx(m,{size:`md`,iconName:`SearchIcon`,"aria-label":e(`action.search`)}),k.jsx(v,{size:`md`,value:`test`}),k.jsx(b,{size:`md`,children:e(`audit:label_link`)})]})}),k.jsx(E,{title:e(`audit:fluid_width_check`),children:k.jsx(c,{style:{gridColumn:`1 / -1`},w:`100%`,children:k.jsxs(u,{gap:`lg`,children:[k.jsx(f,{fullWidth:!0,variant:`solid`,children:e(`audit:label_full_width_solid`)}),k.jsx(f,{fullWidth:!0,variant:`outline`,children:e(`audit:label_full_width_outline`)}),k.jsx(b,{fullWidth:!0,variant:`solid`,children:e(`audit:label_full_width_link`)})]})})})]})}},M=[`Overview`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation([...ALL_NAMESPACES, "audit"]);

    const sizes = ["sm", "md", "lg"] as const;
    const variants = ["solid", "outline", "ghost"] as const;
    const intents = ["default", "danger", "success"] as const;

    return (
      <AuditPage title={t("audit:button_family_title")}>
        {/* Size Comparison */}
        <ComparisonGrid title={t("audit:size_comparison")}>
          {sizes.map((size) => (
            <ComponentGroup key={size} label={t("audit:label_size_n", { size })} direction="row" align="center" wrap>
              <Button size={size} variant="solid">
                {t("audit:label_button")}
              </Button>
              <IconButton size={size} variant="solid" iconName="CircleIcon" aria-label={t("audit:demo_circle")} />
              <LinkButton size={size} variant="solid">
                {t("audit:label_link")}
              </LinkButton>
            </ComponentGroup>
          ))}
        </ComparisonGrid>

        {/* Intent Comparison */}
        <ComparisonGrid title={t("audit:intent_comparison")}>
          {intents.map((intent) => (
            <ComponentGroup key={intent} label={t("audit:label_intent", { intent })} direction="row" align="center" wrap>
              <Button size="md" variant="solid" intent={intent as "default" | "danger" | "success"}>
                {t("audit:label_button")}
              </Button>
              <IconButton size="md" variant="solid" intent={intent as "default" | "danger" | "success"} iconName="CircleIcon" aria-label={t("audit:demo_circle")} />
              <FloatButton intent={intent as "default" | "danger" | "success"} iconName="CircleIcon" position="inline" aria-label={t("audit:label_float_button")} />
              {/* T280: SplitButton の danger / success はどのストーリーにも描かれていなかった */}
              <SplitButton
                intent={intent as "default" | "danger" | "success"}
                toggleLabel={t("audit:sample_split_toggle")}
                actions={[{ label: t("action.copy") }, { label: t("action.delete") }]}
              >
                {t("action.save")}
              </SplitButton>
            </ComponentGroup>
          ))}
        </ComparisonGrid>

        {/* Variant Comparison */}
        <ComparisonGrid title={t("audit:variant_comparison")}>
          {variants.map((variant) => (
            <ComponentGroup key={variant} label={t("audit:label_variant", { variant })} direction="row" align="center" wrap>
              <Button size="md" variant={variant}>
                {t("audit:label_button")}
              </Button>
              <IconButton size="md" variant={variant} iconName="CircleIcon" aria-label={t("audit:demo_circle")} />
              <LinkButton size="md" variant={variant}>
                {t("audit:label_link")}
              </LinkButton>
              {/* T280: ButtonGroup の variant は outline がどのストーリーにも描かれていなかった */}
              <ButtonGroup variant={variant} aria-label={t("audit:label_button_group")}>
                <Button size="md">{t("action.back")}</Button>
                <Button size="md">{t("action.next")}</Button>
              </ButtonGroup>
            </ComponentGroup>
          ))}
        </ComparisonGrid>

        {/* Specialized Buttons */}
        <ComparisonGrid title={t("audit:specialized_buttons")}>
          <ComponentGroup label={t("audit:label_copy_button")} direction="row" align="center" wrap>
            <CopyButton value="Copied Text" />
            <CopyButton value="Copied Text" />
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_float_button")} direction="row" align="center" wrap>
            <FloatButton iconName="PlusIcon" position="inline" aria-label={t("audit:label_float_button")} />
            <FloatButton iconName="ChevronUpIcon" variant="outline" position="inline" aria-label={t("audit:label_float_button")} />
            {/* T280: glass はどのストーリーにも描かれていなかった */}
            <FloatButton iconName="StarIcon" variant="glass" position="inline" aria-label={t("audit:label_float_button")} />
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_split_button")} direction="row" align="center" wrap>
            <SplitButton
              toggleLabel={t("audit:sample_split_toggle")}
              actions={[{ label: t("action.copy") }, { label: t("action.delete") }]}
            >
              {t("action.save")}
            </SplitButton>
            <SplitButton
              variant="outline"
              toggleLabel={t("audit:sample_split_toggle")}
              actions={[{ label: t("action.copy") }, { label: t("action.delete") }]}
            >
              {t("action.save")}
            </SplitButton>
          </ComponentGroup>
        </ComparisonGrid>

        {/* Mixed Composition */}
        <ComparisonGrid title={t("audit:mixed_composition")}>
          <ComponentGroup label={t("audit:label_mix")} direction="row" align="center" wrap>
            <Button size="md">{t("audit:label_button")}</Button>
            <IconButton size="md" iconName="SearchIcon" aria-label={t("action.search")} />
            <CopyButton size="md" value="test" />
            <LinkButton size="md">{t("audit:label_link")}</LinkButton>
          </ComponentGroup>
        </ComparisonGrid>

        {/* Fluid Width Check */}
        <ComparisonGrid title={t("audit:fluid_width_check")}>
          <Box style={{ gridColumn: "1 / -1" }} w="100%">
            <Stack gap="lg">
              <Button fullWidth variant="solid">{t("audit:label_full_width_solid")}</Button>
              <Button fullWidth variant="outline">{t("audit:label_full_width_outline")}</Button>
              <LinkButton fullWidth variant="solid">{t("audit:label_full_width_link")}</LinkButton>
            </Stack>
          </Box>
        </ComparisonGrid>
      </AuditPage>
    );
  },
}`,...j.parameters?.docs?.source}}}})))()}N();export{j as Overview,M as __namedExportsOrder,A as default};