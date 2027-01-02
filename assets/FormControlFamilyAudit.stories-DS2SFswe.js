"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{An as c,Bn as s,Ir as L,Un as F,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n,t}from"./Box-BVsmZbhA.js";import{n as l,t as u}from"./Stack-DvKwdXtM.js";import{n as d,t as f}from"./Checkbox-Cf45IPi4.js";import{n as p,t as m}from"./CheckboxGroup-9C9KlIum.js";import{n as h,t as g}from"./Input-DIneHezY.js";import{n as _,t as v}from"./Combobox-D8jFMKNp.js";import{n as y,t as b}from"./DatePicker-ZOSwgn3M.js";import{n as x,t as S}from"./MultiSelect-D98_tze3.js";import{n as C,t as w}from"./NumberInput-B-hfAP-q.js";import{n as T,t as E}from"./RadioGroup-BP4A_sDV.js";import{n as D,t as O}from"./Select-C1nubYbf.js";import{n as k,t as A}from"./Slider-C23y1A9i.js";import{n as j,t as M}from"./SwitchGroup-0n84ZL3Y.js";import{n as N,t as P}from"./ErrorSummary-BC82Q0oz.js";import{i,n as I,r,t as R}from"./AuditUtils-Ce0J9cEA.js";var z,B,V,H;function U(){return(U=e((()=>{L(),a(),s(),N(),h(),D(),_(),x(),d(),p(),T(),j(),k(),C(),y(),l(),n(),i(),z=c(),B={title:`Audit/FormControlFamily`,parameters:{layout:`fullscreen`}},V={render:()=>{let{t:e}=F([...o,`audit`]);return z.jsxs(R,{title:e(`audit:form_controls_audit_title`),description:e(`audit:form_controls_audit_desc`),children:[z.jsxs(I,{title:e(`audit:form_label_consistency`),children:[z.jsx(r,{label:e(`audit:label_standard_input`),maxWidth:`var(--wim-width-md)`,align:`stretch`,children:z.jsx(g,{label:e(`audit:label_username`),placeholder:e(`audit:placeholder_username`),fullWidth:!0})}),z.jsx(r,{label:e(`audit:label_select`),maxWidth:`var(--wim-width-md)`,align:`stretch`,children:z.jsx(O,{label:e(`audit:label_country`),options:[{label:e(`audit:option_us`),value:`us`},{label:e(`audit:option_japan`),value:`jp`}],placeholder:e(`audit:placeholder_country`),fullWidth:!0})}),z.jsx(r,{label:e(`audit:label_checkbox_group`),maxWidth:`var(--wim-width-md)`,align:`stretch`,children:z.jsx(m,{label:e(`audit:label_interests`),options:[{label:`Design`,value:`d`},{label:`Development`,value:`dev`}]})}),z.jsx(r,{label:e(`audit:label_switch_group`),maxWidth:`var(--wim-width-md)`,align:`stretch`,children:z.jsx(M,{label:e(`audit:label_notifications`),options:[{label:`Email`,value:`e`},{label:`Push`,value:`p`}]})})]}),z.jsxs(I,{title:e(`audit:form_validation_consistency`),children:[z.jsx(r,{label:e(`audit:label_error_summary`),maxWidth:`var(--wim-width-md)`,align:`stretch`,children:z.jsx(P,{errors:[{targetId:`audit-error-email`,message:e(`audit:error_email_invalid`)},{targetId:`audit-error-age`,message:e(`audit:error_age_range`)},{targetId:`audit-error-tags`,message:e(`audit:error_tag_required`)},{targetId:`audit-error-gender`,message:e(`audit:error_gender_required`)}]})}),z.jsx(r,{label:`${e(`audit:label_input`)} (${e(`audit:label_intent_error`)})`,maxWidth:`var(--wim-width-md)`,align:`stretch`,children:z.jsx(g,{id:`audit-error-email`,label:e(`audit:label_email_address`),defaultValue:`invalid-email`,intent:`danger`,error:e(`audit:error_email_invalid`),fullWidth:!0})}),z.jsx(r,{label:`${e(`audit:label_number_input`)} (${e(`audit:label_intent_error`)})`,maxWidth:`var(--wim-width-md)`,align:`stretch`,children:z.jsx(w,{id:`audit-error-age`,label:e(`audit:label_age`),defaultValue:150,error:e(`audit:error_age_range`),fullWidth:!0})}),z.jsx(r,{label:`${e(`audit:label_multi_select_selection`)} (${e(`audit:label_intent_error`)})`,maxWidth:`var(--wim-width-md)`,align:`stretch`,children:z.jsx(S,{id:`audit-error-tags`,label:e(`audit:label_tags`),options:[{label:`React`,value:`r`}],defaultValue:[],error:e(`audit:error_tag_required`),fullWidth:!0})}),z.jsx(r,{label:`${e(`audit:label_radio_group`)} (${e(`audit:label_intent_error`)})`,maxWidth:`var(--wim-width-md)`,align:`stretch`,children:z.jsx(E,{id:`audit-error-gender`,label:e(`audit:label_gender`),options:[{label:`Male`,value:`m`},{label:`Female`,value:`f`}],error:e(`audit:error_gender_required`)})})]}),z.jsxs(I,{title:e(`audit:form_layout_patterns`),children:[z.jsx(r,{label:e(`audit:label_form_layout_vertical`),align:`stretch`,maxWidth:`var(--wim-width-md)`,children:z.jsxs(u,{gap:`md`,children:[z.jsx(g,{label:e(`audit:label_first_name`),fullWidth:!0}),z.jsx(g,{label:e(`audit:label_last_name`),fullWidth:!0}),z.jsx(O,{label:e(`audit:label_role`),fullWidth:!0,options:[]})]})}),z.jsx(r,{label:e(`audit:label_promo_code`),align:`stretch`,maxWidth:`var(--wim-width-md)`,children:z.jsxs(u,{gap:`sm`,children:[z.jsx(g,{label:e(`audit:label_promo_code`),fullWidth:!0}),z.jsx(f,{children:e(`audit:label_apply`)})]})})]}),z.jsxs(I,{title:e(`audit:complex_form_consistency`),children:[z.jsx(r,{label:e(`audit:label_date_picker`),maxWidth:`var(--wim-width-md)`,align:`stretch`,children:z.jsx(b,{label:e(`audit:label_start_date`),fullWidth:!0})}),z.jsx(r,{label:e(`audit:label_slider`),maxWidth:`var(--wim-width-md)`,align:`stretch`,children:z.jsx(t,{pt:`md`,children:z.jsx(A,{label:e(`audit:label_volume_level`),defaultValue:70})})}),z.jsx(r,{label:e(`audit:label_combobox`),maxWidth:`var(--wim-width-md)`,align:`stretch`,children:z.jsx(v,{label:e(`audit:label_fruit`),options:[{label:`Apple`,value:`a`},{label:`Banana`,value:`b`}],fullWidth:!0})})]})]})}},H=[`Overview`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation([...ALL_NAMESPACES, "audit"]);

    return (
      <AuditPage 
        title={t("audit:form_controls_audit_title")}
        description={t("audit:form_controls_audit_desc")}
      >
        {/* Label & Help Text Consistency */}
        <ComparisonGrid title={t("audit:form_label_consistency")}>
          <ComponentGroup label={t("audit:label_standard_input")} maxWidth="var(--wim-width-md)" align="stretch">
            <Input 
              label={t("audit:label_username")} 
              placeholder={t("audit:placeholder_username")} 
              fullWidth
            />
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_select")} maxWidth="var(--wim-width-md)" align="stretch">
            <Select
              label={t("audit:label_country")}
              options={[{ label: t("audit:option_us"), value: "us" }, { label: t("audit:option_japan"), value: "jp" }]} 
              placeholder={t("audit:placeholder_country")}
              fullWidth
            />
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_checkbox_group")} maxWidth="var(--wim-width-md)" align="stretch">
            <CheckboxGroup 
              label={t("audit:label_interests")} 
              options={[{ label: "Design", value: "d" }, { label: "Development", value: "dev" }]} 
            />
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_switch_group")} maxWidth="var(--wim-width-md)" align="stretch">
            <SwitchGroup 
              label={t("audit:label_notifications")} 
              options={[{ label: "Email", value: "e" }, { label: "Push", value: "p" }]} 
            />
          </ComponentGroup>
        </ComparisonGrid>

        {/* Validation State Consistency */}
        <ComparisonGrid title={t("audit:form_validation_consistency")}>
          <ComponentGroup label={t("audit:label_error_summary")} maxWidth="var(--wim-width-md)" align="stretch">
            <ErrorSummary
              errors={[
                { targetId: "audit-error-email", message: t("audit:error_email_invalid") },
                { targetId: "audit-error-age", message: t("audit:error_age_range") },
                { targetId: "audit-error-tags", message: t("audit:error_tag_required") },
                { targetId: "audit-error-gender", message: t("audit:error_gender_required") },
              ]}
            />
          </ComponentGroup>
          <ComponentGroup label={\`\${t("audit:label_input")} (\${t("audit:label_intent_error")})\`} maxWidth="var(--wim-width-md)" align="stretch">
            <Input 
              id="audit-error-email"
              label={t("audit:label_email_address")} 
              defaultValue="invalid-email"
              intent="danger"
              error={t("audit:error_email_invalid")}
              fullWidth
            />
          </ComponentGroup>
          <ComponentGroup label={\`\${t("audit:label_number_input")} (\${t("audit:label_intent_error")})\`} maxWidth="var(--wim-width-md)" align="stretch">
            <NumberInput 
              id="audit-error-age"
              label={t("audit:label_age")} 
              defaultValue={150}
              error={t("audit:error_age_range")}
              fullWidth
            />
          </ComponentGroup>
          <ComponentGroup label={\`\${t("audit:label_multi_select_selection")} (\${t("audit:label_intent_error")})\`} maxWidth="var(--wim-width-md)" align="stretch">
            <MultiSelect 
              id="audit-error-tags"
              label={t("audit:label_tags")} 
              options={[{ label: "React", value: "r" }]}
              defaultValue={[]}
              error={t("audit:error_tag_required")}
              fullWidth
            />
          </ComponentGroup>
          <ComponentGroup label={\`\${t("audit:label_radio_group")} (\${t("audit:label_intent_error")})\`} maxWidth="var(--wim-width-md)" align="stretch">
            <RadioGroup 
              id="audit-error-gender"
              label={t("audit:label_gender")} 
              options={[{ label: "Male", value: "m" }, { label: "Female", value: "f" }]}
              error={t("audit:error_gender_required")}
            />
          </ComponentGroup>
        </ComparisonGrid>

        {/* Layout: Horizontal vs Vertical */}
        <ComparisonGrid title={t("audit:form_layout_patterns")}>
          <ComponentGroup label={t("audit:label_form_layout_vertical")} align="stretch" maxWidth="var(--wim-width-md)">
            <Stack gap="md">
              <Input label={t("audit:label_first_name")} fullWidth />
              <Input label={t("audit:label_last_name")} fullWidth />
              <Select label={t("audit:label_role")} fullWidth options={[]} />
            </Stack>
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_promo_code")} align="stretch" maxWidth="var(--wim-width-md)">
            <Stack gap="sm">
              <Input label={t("audit:label_promo_code")} fullWidth />
              <Checkbox>{t("audit:label_apply")}</Checkbox>
            </Stack>
          </ComponentGroup>
        </ComparisonGrid>

        {/* Complex Components Consistency */}
        <ComparisonGrid title={t("audit:complex_form_consistency")}>
          <ComponentGroup label={t("audit:label_date_picker")} maxWidth="var(--wim-width-md)" align="stretch">
             <DatePicker label={t("audit:label_start_date")} fullWidth />
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_slider")} maxWidth="var(--wim-width-md)" align="stretch">
             <Box pt="md">
               <Slider label={t("audit:label_volume_level")} defaultValue={70} />
             </Box>
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_combobox")} maxWidth="var(--wim-width-md)" align="stretch">
             <Combobox label={t("audit:label_fruit")} options={[{ label: "Apple", value: "a" }, { label: "Banana", value: "b" }]} fullWidth />
          </ComponentGroup>
        </ComparisonGrid>
      </AuditPage>
    );
  },
}`,...V.parameters?.docs?.source}}}})))()}U();export{V as Overview,H as __namedExportsOrder,B as default};