"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-CvmJBRe3.js";import{L as n,R as r,d as i,h as a,i as o,m as s,n as c,u as l}from"./blocks-DFWf2lBb.js";import{n as u,t as d}from"./T-C7G-Yh5N.js";import{n as f,t as p}from"./Docgen-p3t3bncE.js";import{a as m,i as h,n as g,r as _,t as v}from"./OverflowList.stories-C_sNyMDJ.js";function y(e){let t={code:`code`,h2:`h2`,pre:`pre`,...r(),...e.components};return x.jsxs(x.Fragment,{children:[x.jsx(l,{of:h}),`
`,x.jsx(s,{}),`
`,x.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:x.jsx(d,{k:`doc.overflowList_title`})}),`
`,x.jsx(`p`,{children:x.jsx(d,{k:`doc.overflowList_long_desc`})}),`
`,x.jsx(t.h2,{id:``,children:x.jsx(d,{k:`doc.design_intent_title`})}),`
`,x.jsx(`p`,{children:x.jsx(d,{k:`doc.overflowList_design_intent`})}),`
`,x.jsx(t.h2,{id:`-1`,children:x.jsx(d,{k:`doc.choice_matrix_title`})}),`
`,x.jsx(`p`,{children:x.jsx(d,{k:`doc.overflowList_choice_matrix_desc`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(d,{k:`doc.component`})}),x.jsx(`th`,{children:x.jsx(d,{k:`doc.usage_scenario`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`OverflowList`})}),x.jsx(`td`,{children:x.jsx(d,{k:`doc.overflowList_choice_self_when`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Group`})}),x.jsx(`td`,{children:x.jsx(d,{k:`doc.overflowList_choice_wrap_when`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Tabs`})}),x.jsx(`td`,{children:x.jsx(d,{k:`doc.overflowList_choice_scroll_when`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`AvatarGroup`})}),x.jsx(`td`,{children:x.jsx(d,{k:`doc.overflowList_choice_count_when`})})]})]})]}),`
`,x.jsx(p,{componentName:`OverflowList`,section:`anatomy`}),`
`,x.jsx(t.h2,{id:`-2`,children:x.jsx(d,{k:`doc.a11y_spec_title`})}),`
`,x.jsx(`p`,{children:x.jsx(d,{k:`doc.overflowList_a11y_desc`})}),`
`,x.jsx(t.h2,{id:`-3`,children:x.jsx(d,{k:`doc.real_world_scenarios_title`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(d,{k:`doc.usage_scenario`})}),x.jsx(`th`,{children:x.jsx(d,{k:`doc.table_header_description`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(d,{k:`doc.overflowList_scenario_1_title`})})}),x.jsx(`td`,{children:x.jsx(d,{k:`doc.overflowList_scenario_1`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(d,{k:`doc.overflowList_scenario_2_title`})})}),x.jsx(`td`,{children:x.jsx(d,{k:`doc.overflowList_scenario_2`})})]})]})]}),`
`,x.jsx(c,{of:v}),`
`,x.jsx(t.h2,{id:`-4`,children:x.jsx(d,{k:`doc.best_practices_title`})}),`
`,x.jsxs(`ul`,{children:[x.jsx(`li`,{children:x.jsx(d,{k:`doc.overflowList_best_practice_1`})}),x.jsx(`li`,{children:x.jsx(d,{k:`doc.overflowList_best_practice_2`})}),x.jsx(`li`,{children:x.jsx(d,{k:`doc.overflowList_best_practice_3`})})]}),`
`,x.jsx(c,{of:g}),`
`,x.jsx(i,{}),`
`,x.jsx(t.h2,{id:`-5`,children:x.jsx(d,{k:`doc.usage`})}),`
`,x.jsx(t.pre,{children:x.jsx(t.code,{className:`language-tsx`,children:`import { OverflowList, Tag, Button, Popover, PopoverTrigger, PopoverContent, Stack, VisuallyHidden } from "wimui";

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
`,x.jsx(c,{of:_}),`
`,x.jsx(o,{of:_}),`
`,x.jsx(p,{componentName:`OverflowList`,section:`props`}),`
`,x.jsx(p,{componentName:`OverflowList`,section:`tokens`}),`
`,x.jsx(t.h2,{id:`-6`,children:x.jsx(d,{k:`doc.keyboard_nav_title`})}),`
`,x.jsx(`p`,{children:x.jsx(d,{k:`doc.overflowList_keyboard_desc`})}),`
`,x.jsx(t.h2,{id:`-7`,children:x.jsx(d,{k:`doc.i18n_title`})}),`
`,x.jsx(`p`,{children:x.jsx(d,{k:`doc.overflowList_i18n_desc`})}),`
`,x.jsx(p,{componentName:`OverflowList`,section:`test`})]})}function b(e={}){let{wrapper:t}={...r(),...e.components};return t?x.jsx(t,{...e,children:x.jsx(y,{...e})}):y(e)}var x;function S(){return(S=e((()=>{x=t(),n(),a(),m(),u(),f()})))()}S();export{b as default};