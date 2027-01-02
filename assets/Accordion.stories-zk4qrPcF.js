"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Accordion-D4oVRtoT.js";var u=r({Disabled:()=>h,Multiple:()=>m,Single:()=>p,__namedExportsOrder:()=>g,default:()=>f}),d,f,p,m,h,g;function _(){return(_=n((()=>{i(),o(),l(),c(),d=e(),f={title:`Components/Data Containers/Accordion`,component:t,tags:[],argTypes:{type:{control:`select`,options:[`single`,`multiple`]},collapsible:{control:`boolean`}}},p={render:function(n){let{t:r}=a(s);return d.jsxs(t,{...n,defaultValue:`item-1`,children:[d.jsxs(t.Item,{value:`item-1`,children:[d.jsx(t.Trigger,{children:r(`story.accordion_trigger_1`)}),d.jsx(t.Content,{children:r(`story.accordion_content_1`)})]}),d.jsxs(t.Item,{value:`item-2`,children:[d.jsx(t.Trigger,{children:r(`story.accordion_trigger_2`)}),d.jsx(t.Content,{children:r(`story.accordion_content_2`)})]}),d.jsxs(t.Item,{value:`item-3`,children:[d.jsx(t.Trigger,{children:r(`story.accordion_trigger_3`)}),d.jsx(t.Content,{children:r(`story.accordion_content_3`)})]})]})},args:{type:`single`,collapsible:!0}},m={render:function(n){let{t:r}=a(s);return d.jsxs(t,{...n,children:[d.jsxs(t.Item,{value:`item-1`,children:[d.jsx(t.Trigger,{children:r(`story.accordion_trigger_1`)}),d.jsx(t.Content,{children:r(`story.accordion_content_multiple_1`)})]}),d.jsxs(t.Item,{value:`item-2`,children:[d.jsx(t.Trigger,{children:r(`story.accordion_trigger_2`)}),d.jsx(t.Content,{children:r(`story.accordion_content_multiple_2`)})]}),d.jsxs(t.Item,{value:`item-3`,children:[d.jsx(t.Trigger,{children:r(`story.accordion_trigger_3`)}),d.jsx(t.Content,{children:r(`story.accordion_content_multiple_3`)})]})]})},args:{type:`multiple`}},h={render:function(n){let{t:r}=a(s);return d.jsxs(t,{...n,children:[d.jsxs(t.Item,{value:`item-1`,children:[d.jsx(t.Trigger,{children:r(`story.accordion_trigger_enabled`)}),d.jsx(t.Content,{children:r(`story.accordion_content_enabled`)})]}),d.jsxs(t.Item,{value:`item-2`,disabled:!0,children:[d.jsx(t.Trigger,{children:r(`story.accordion_trigger_disabled`)}),d.jsx(t.Content,{children:r(`story.accordion_content_disabled`)})]})]})}},g=[`Single`,`Multiple`,`Disabled`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Accordion {...args} defaultValue="item-1">
        <Accordion.Item value="item-1">
          <Accordion.Trigger>{t("story.accordion_trigger_1")}</Accordion.Trigger>
          <Accordion.Content>
            {t("story.accordion_content_1")}
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>{t("story.accordion_trigger_2")}</Accordion.Trigger>
          <Accordion.Content>
            {t("story.accordion_content_2")}
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-3">
          <Accordion.Trigger>{t("story.accordion_trigger_3")}</Accordion.Trigger>
          <Accordion.Content>
            {t("story.accordion_content_3")}
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    );
  },
  args: {
    type: "single",
    collapsible: true,
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Accordion {...args}>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>{t("story.accordion_trigger_1")}</Accordion.Trigger>
          <Accordion.Content>
            {t("story.accordion_content_multiple_1")}
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>{t("story.accordion_trigger_2")}</Accordion.Trigger>
          <Accordion.Content>{t("story.accordion_content_multiple_2")}</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-3">
          <Accordion.Trigger>{t("story.accordion_trigger_3")}</Accordion.Trigger>
          <Accordion.Content>{t("story.accordion_content_multiple_3")}</Accordion.Content>
        </Accordion.Item>
      </Accordion>
    );
  },
  args: {
    type: "multiple",
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Accordion {...args}>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>{t("story.accordion_trigger_enabled")}</Accordion.Trigger>
          <Accordion.Content>{t("story.accordion_content_enabled")}</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2" disabled>
          <Accordion.Trigger>{t("story.accordion_trigger_disabled")}</Accordion.Trigger>
          <Accordion.Content>{t("story.accordion_content_disabled")}</Accordion.Content>
        </Accordion.Item>
      </Accordion>
    );
  },
}`,...h.parameters?.docs?.source}}}})))()}export{_ as a,p as i,h as n,m as r,u as t};