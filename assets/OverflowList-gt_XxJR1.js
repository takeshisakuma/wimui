"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as p}from"./iframe-D8bTw1uu.js";import{L as e,R as _,d,h,i,m,n as c,u}from"./blocks-DauLqfvo.js";import{n as l,t as o}from"./T-BXLsDS-i.js";import{n as f,t}from"./Docgen-BTjC-PyZ.js";import{a,i as s,n as g,r,t as v}from"./OverflowList.stories-DAgeInQg.js";function y(n){let p={code:`code`,h2:`h2`,pre:`pre`,..._(),...n.components};return x.jsxs(x.Fragment,{children:[x.jsx(u,{of:s}),`
`,x.jsx(m,{}),`
`,x.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:x.jsx(o,{k:`doc.overflowList_title`})}),`
`,x.jsx(`p`,{children:x.jsx(o,{k:`doc.overflowList_long_desc`})}),`
`,x.jsx(p.h2,{id:``,children:x.jsx(o,{k:`doc.design_intent_title`})}),`
`,x.jsx(`p`,{children:x.jsx(o,{k:`doc.overflowList_design_intent`})}),`
`,x.jsx(p.h2,{id:`-1`,children:x.jsx(o,{k:`doc.choice_matrix_title`})}),`
`,x.jsx(`p`,{children:x.jsx(o,{k:`doc.overflowList_choice_matrix_desc`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(o,{k:`doc.component`})}),x.jsx(`th`,{children:x.jsx(o,{k:`doc.usage_scenario`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`OverflowList`})}),x.jsx(`td`,{children:x.jsx(o,{k:`doc.overflowList_choice_self_when`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Group`})}),x.jsx(`td`,{children:x.jsx(o,{k:`doc.overflowList_choice_wrap_when`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Tabs`})}),x.jsx(`td`,{children:x.jsx(o,{k:`doc.overflowList_choice_scroll_when`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`AvatarGroup`})}),x.jsx(`td`,{children:x.jsx(o,{k:`doc.overflowList_choice_count_when`})})]})]})]}),`
`,x.jsx(t,{componentName:`OverflowList`,section:`anatomy`}),`
`,x.jsx(p.h2,{id:`-2`,children:x.jsx(o,{k:`doc.a11y_spec_title`})}),`
`,x.jsx(`p`,{children:x.jsx(o,{k:`doc.overflowList_a11y_desc`})}),`
`,x.jsx(p.h2,{id:`-3`,children:x.jsx(o,{k:`doc.real_world_scenarios_title`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(o,{k:`doc.usage_scenario`})}),x.jsx(`th`,{children:x.jsx(o,{k:`doc.table_header_description`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(o,{k:`doc.overflowList_scenario_1_title`})})}),x.jsx(`td`,{children:x.jsx(o,{k:`doc.overflowList_scenario_1`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(o,{k:`doc.overflowList_scenario_2_title`})})}),x.jsx(`td`,{children:x.jsx(o,{k:`doc.overflowList_scenario_2`})})]})]})]}),`
`,x.jsx(c,{of:v}),`
`,x.jsx(p.h2,{id:`-4`,children:x.jsx(o,{k:`doc.best_practices_title`})}),`
`,x.jsxs(`ul`,{children:[x.jsx(`li`,{children:x.jsx(o,{k:`doc.overflowList_best_practice_1`})}),x.jsx(`li`,{children:x.jsx(o,{k:`doc.overflowList_best_practice_2`})}),x.jsx(`li`,{children:x.jsx(o,{k:`doc.overflowList_best_practice_3`})})]}),`
`,x.jsx(c,{of:g}),`
`,x.jsx(d,{}),`
`,x.jsx(p.h2,{id:`-5`,children:x.jsx(o,{k:`doc.usage`})}),`
`,x.jsx(p.pre,{children:x.jsx(p.code,{className:`language-tsx`,children:`import { OverflowList, Tag, Button, Popover, PopoverTrigger, PopoverContent, Stack, VisuallyHidden } from "wimui";

const Amenities = ({ amenities }: { amenities: string[] }) => (
  <OverflowList
    role="group"
    aria-label="Amenities"
    items={amenities}
    renderItem={(amenity) => (
      <Tag intent="neutral" variant="subtle" size="sm">
        {amenity}
      </Tag>
    )}
    renderOverflow={(hidden) => (
      <Popover placement="bottom-start">
        <PopoverTrigger asChild>
          <Button size="sm" variant="ghost">
            +{hidden.length}
            <VisuallyHidden> Show all amenities</VisuallyHidden>
          </Button>
        </PopoverTrigger>
        <PopoverContent>
          <Stack gap="xs" align="start">
            {hidden.map((amenity) => (
              <Tag key={amenity} intent="neutral" variant="subtle" size="sm">
                {amenity}
              </Tag>
            ))}
          </Stack>
        </PopoverContent>
      </Popover>
    )}
  />
);
`})}),`
`,x.jsx(c,{of:r}),`
`,x.jsx(i,{of:r}),`
`,x.jsx(t,{componentName:`OverflowList`,section:`props`}),`
`,x.jsx(t,{componentName:`OverflowList`,section:`tokens`}),`
`,x.jsx(p.h2,{id:`-6`,children:x.jsx(o,{k:`doc.keyboard_nav_title`})}),`
`,x.jsx(`p`,{children:x.jsx(o,{k:`doc.overflowList_keyboard_desc`})}),`
`,x.jsx(p.h2,{id:`-7`,children:x.jsx(o,{k:`doc.i18n_title`})}),`
`,x.jsx(`p`,{children:x.jsx(o,{k:`doc.overflowList_i18n_desc`})}),`
`,x.jsx(t,{componentName:`OverflowList`,section:`test`})]})}function b(n={}){let{wrapper:p}={..._(),...n.components};return p?x.jsx(p,{...n,children:x.jsx(y,{...n})}):y(n)}var x;function S(){return(S=n((()=>{x=p(),e(),h(),a(),l(),f()})))()}S();export{b as default};